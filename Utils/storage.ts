 import AsyncStorage from "@react-native-async-storage/async-storage";

const HABITS_KEY = "@habits";

export const saveHabits = async (habits: string[]) => {
  try {
    await AsyncStorage.setItem(HABITS_KEY, JSON.stringify(habits));
  } catch (e) {
    console.error("Error saving habits", e);
  }
};

export const getHabits = async (): Promise<string[]> => {
  try {
    const data = await AsyncStorage.getItem(HABITS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error("Error loading habits", e);
    return [];
  }
};
