import AsyncStorage from "@react-native-async-storage/async-storage";

export const clearAllData = async () => {
  try {
    await AsyncStorage.clear();
    console.log("All data cleared successfully");
  } catch (error) {
    console.error("Error clearing data:", error);
  }
};

export const logAllData = async () => {
  try {
    const keys = await AsyncStorage.getAllKeys();
    const items = await AsyncStorage.multiGet(keys);

    console.log("=== AsyncStorage Contents ===");
    items.forEach(([key, value]) => {
      console.log(`${key}:`, value);
    });
    console.log("=== End Storage Contents ===");
  } catch (error) {
    console.error("Error logging data:", error);
  }
};
