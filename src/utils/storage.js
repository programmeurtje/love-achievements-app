import AsyncStorage from "@react-native-async-storage/async-storage";

export const STORAGE_KEYS = {
  ACHIEVEMENTS: "achievements",
  COMPLETED_ACHIEVEMENTS: "completedAchievements",
  TOTAL_POINTS: "totalPoints",
  STREAKS: "streaks",
};

export const saveToStorage = async (key, value) => {
  try {
    const stringValue =
      typeof value === "string" ? value : JSON.stringify(value);
    await AsyncStorage.setItem(key, stringValue);
  } catch (error) {
    console.error(`Error saving ${key}:`, error);
    throw error;
  }
};

export const loadFromStorage = async (key) => {
  try {
    const value = await AsyncStorage.getItem(key);
    if (!value) return null;

    // Return the raw string value, let the caller parse it
    return value;
  } catch (error) {
    console.error(`Error loading ${key}:`, error);
    return null;
  }
};

export const clearStorage = async () => {
  try {
    await AsyncStorage.clear();
    console.log("Storage cleared successfully");
  } catch (error) {
    console.error("Error clearing storage:", error);
    throw error;
  }
};
