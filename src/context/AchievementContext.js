import React, { createContext, useState, useEffect, useContext } from "react";
import { INITIAL_ACHIEVEMENT } from "../constants/loveLanguages";
import { STORAGE_KEYS, saveToStorage, loadFromStorage } from "../utils/storage";
import { getDateAtMidnight } from "../utils/dateHelpers";

const AchievementContext = createContext();

export const useAchievements = () => {
  const context = useContext(AchievementContext);
  if (!context) {
    throw new Error("useAchievements must be used within AchievementProvider");
  }
  return context;
};

export const AchievementProvider = ({ children }) => {
  const [achievements, setAchievements] = useState([]);
  const [completedAchievements, setCompletedAchievements] = useState([]);
  const [totalPoints, setTotalPoints] = useState(0);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [longestStreak, setLongestStreak] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [achievementsData, completedData, pointsData, streakData] =
        await Promise.all([
          loadFromStorage(STORAGE_KEYS.ACHIEVEMENTS),
          loadFromStorage(STORAGE_KEYS.COMPLETED_ACHIEVEMENTS),
          loadFromStorage(STORAGE_KEYS.TOTAL_POINTS),
          loadFromStorage(STORAGE_KEYS.STREAKS),
        ]);

      // Validate and parse achievements array
      let parsedAchievements = achievementsData;
      if (typeof achievementsData === "string") {
        try {
          parsedAchievements = JSON.parse(achievementsData);
        } catch (e) {
          console.error("Error parsing achievements:", e);
          parsedAchievements = null;
        }
      }
      if (Array.isArray(parsedAchievements) && parsedAchievements.length > 0) {
        setAchievements(parsedAchievements);
      } else {
        setAchievements([INITIAL_ACHIEVEMENT]);
      }

      // Validate and parse completed achievements array
      let parsedCompleted = completedData;
      if (typeof completedData === "string") {
        try {
          parsedCompleted = JSON.parse(completedData);
        } catch (e) {
          console.error("Error parsing completed achievements:", e);
          parsedCompleted = null;
        }
      }
      if (Array.isArray(parsedCompleted)) {
        setCompletedAchievements(parsedCompleted);
      } else {
        setCompletedAchievements([]);
      }

      // Parse points
      let parsedPoints = pointsData;
      if (typeof pointsData === "string") {
        try {
          parsedPoints = JSON.parse(pointsData);
        } catch (e) {
          parsedPoints = pointsData;
        }
      }
      const finalPoints = Number(parsedPoints);
      setTotalPoints(isNaN(finalPoints) ? 0 : finalPoints);

      // Parse streaks
      let parsedStreakData = streakData;
      if (typeof streakData === "string") {
        try {
          parsedStreakData = JSON.parse(streakData);
        } catch (e) {
          console.error("Error parsing streaks:", e);
          parsedStreakData = null;
        }
      }
      if (parsedStreakData && typeof parsedStreakData === "object") {
        const parsedCurrent = Number(parsedStreakData.current);
        const parsedLongest = Number(parsedStreakData.longest);
        setCurrentStreak(isNaN(parsedCurrent) ? 0 : parsedCurrent);
        setLongestStreak(isNaN(parsedLongest) ? 0 : parsedLongest);
      } else {
        setCurrentStreak(0);
        setLongestStreak(0);
      }
    } catch (error) {
      console.error("Error loading data:", error);
      // Reset to safe defaults on any error
      setAchievements([INITIAL_ACHIEVEMENT]);
      setCompletedAchievements([]);
      setTotalPoints(0);
      setCurrentStreak(0);
      setLongestStreak(0);
    } finally {
      setIsLoading(false);
    }
  };

  const addAchievement = async (achievement) => {
    const newAchievement = {
      ...achievement,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    const updated = [...achievements, newAchievement];
    setAchievements(updated);
    await saveToStorage(STORAGE_KEYS.ACHIEVEMENTS, updated);
  };

  const completeAchievement = async (
    achievementId,
    notes = "",
    rating = null
  ) => {
    const achievement = achievements.find((a) => a.id === achievementId);
    if (!achievement) return;

    const completed = {
      ...achievement,
      completedAt: new Date().toISOString(),
      notes,
      partnerRating: rating,
    };

    const updatedCompleted = [...completedAchievements, completed];
    setCompletedAchievements(updatedCompleted);
    await saveToStorage(STORAGE_KEYS.COMPLETED_ACHIEVEMENTS, updatedCompleted);

    const newPoints = Number(totalPoints) + Number(achievement.points);
    setTotalPoints(newPoints);
    await saveToStorage(STORAGE_KEYS.TOTAL_POINTS, newPoints);

    await updateStreak(updatedCompleted);
  };

  const updateStreak = async (completed) => {
    const today = getDateAtMidnight(new Date());
    const yesterday = getDateAtMidnight(new Date(Date.now() - 86400000));

    const completedToday = completed.some(
      (a) => getDateAtMidnight(new Date(a.completedAt)) === today
    );

    const completedYesterday = completed.some(
      (a) => getDateAtMidnight(new Date(a.completedAt)) === yesterday
    );

    let newStreak = Number(currentStreak) || 0;

    if (completedToday && completedYesterday) {
      newStreak = Number(currentStreak) + 1;
    } else if (completedToday && !completedYesterday) {
      newStreak = 1;
    } else if (!completedToday) {
      newStreak = 0;
    }

    const newLongest = Math.max(newStreak, Number(longestStreak) || 0);
    setCurrentStreak(newStreak);
    setLongestStreak(newLongest);
    await saveToStorage(STORAGE_KEYS.STREAKS, {
      current: newStreak,
      longest: newLongest,
    });
  };

  const deleteAchievement = async (achievementId) => {
    const updated = achievements.filter((a) => a.id !== achievementId);
    setAchievements(updated);
    await saveToStorage(STORAGE_KEYS.ACHIEVEMENTS, updated);
  };

  return (
    <AchievementContext.Provider
      value={{
        achievements,
        completedAchievements,
        totalPoints,
        currentStreak,
        longestStreak,
        isLoading,
        addAchievement,
        completeAchievement,
        deleteAchievement,
      }}
    >
      {children}
    </AchievementContext.Provider>
  );
};
