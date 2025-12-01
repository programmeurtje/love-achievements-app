export const MILESTONES = [
  { points: 1000, name: "Legendary Husband", icon: "👑" },
  { points: 500, name: "Master of Love", icon: "⭐" },
  { points: 250, name: "Love Champion", icon: "🏆" },
  { points: 100, name: "Devoted Partner", icon: "💪" },
  { points: 50, name: "Caring Husband", icon: "💝" },
  { points: 0, name: "Getting Started", icon: "🌱" },
];

export const getMilestone = (points) => {
  const milestone = MILESTONES.find((m) => points >= m.points);
  const nextMilestone = MILESTONES.find((m) => m.points > points);

  return {
    ...milestone,
    next: nextMilestone?.points || null,
  };
};

export const calculateProgress = (currentPoints, nextMilestone) => {
  if (!nextMilestone) return 100;
  return (currentPoints / nextMilestone) * 100;
};

export const ACHIEVEMENT_MILESTONES = [
  { threshold: 10, name: "First 10 Achievements", icon: "🌟", type: "count" },
  { threshold: 50, name: "50 Acts of Love", icon: "💫", type: "count" },
  { threshold: 100, name: "Century of Love", icon: "💯", type: "count" },
  { threshold: 7, name: "7 Day Streak", icon: "🔥", type: "streak" },
  { threshold: 30, name: "30 Day Streak", icon: "🏆", type: "streak" },
  { threshold: 100, name: "100 Points", icon: "⭐", type: "points" },
  { threshold: 500, name: "500 Points", icon: "👑", type: "points" },
  { threshold: 1000, name: "1000 Points", icon: "💎", type: "points" },
];

export const getAchievedMilestones = (
  completedCount,
  longestStreak,
  totalPoints
) => {
  return ACHIEVEMENT_MILESTONES.map((milestone) => {
    let achieved = false;

    switch (milestone.type) {
      case "count":
        achieved = completedCount >= milestone.threshold;
        break;
      case "streak":
        achieved = longestStreak >= milestone.threshold;
        break;
      case "points":
        achieved = totalPoints >= milestone.threshold;
        break;
    }

    return { ...milestone, achieved };
  });
};
