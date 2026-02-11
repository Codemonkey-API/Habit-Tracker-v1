import { useLocalSearchParams, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import HabitEditForm from "../../components/Habit/HabitEditionForm";
import { useHabits } from "../../hooks/useHabits";

export default function HabitDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { habits, updateHabit, isDarkMode, loading } = useHabits();
  const [isReady, setIsReady] = useState(false);

  // 1. Find the habit
  const habit = habits.find((h) => h.id === id);

  useEffect(() => {
    const timer = setTimeout(() => setIsReady(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // 2. THE FIX: Guard Clause. 
  // If we don't have a habit yet, STOP here and show a loader.
  if (loading || !habit || !isReady) {
    return (
      <View className={`flex-1 justify-center items-center ${isDarkMode ? 'bg-slate-950' : 'bg-gray-50'}`}>
        <StatusBar style={isDarkMode ? "light" : "dark"} />
        <ActivityIndicator size="large" color="#3b82f6" />
      </View>
    );
  }

  const handleSave = (updatedData: any) => {
    // Because of the Guard Clause above, we KNOW habit exists here
    updateHabit(habit.id, updatedData);
    router.back();
  };

  return (
    <View className={`flex-1 ${isDarkMode ? "bg-slate-950" : "bg-gray-50"}`}>
      <StatusBar style={isDarkMode ? "light" : "dark"} />
      <HabitEditForm
        habit={habit}
        isDarkMode={isDarkMode}
        onSave={handleSave}
        onCancel={() => router.back()}
      />
    </View>
  );
}