 import React from "react";
import { Text, View } from "react-native";
import HabitCard from "../Habit/HabitCard";
import HomeEmptyState from "./HomeEmptyState";

type HabitListProps = {
  habits: any[];
  isDarkMode: boolean;
  onDeleteHabit: (id: string) => void;
  onToggleComplete: (id: string) => void; 
  onEditHabit: (habit: any) => void; 
};

export default function HabitList({ habits, isDarkMode, onDeleteHabit, onToggleComplete, onEditHabit }: HabitListProps) {
  if (!habits || habits.length === 0) {
    return <HomeEmptyState isDarkMode={isDarkMode} />;
  }

  return (
    <View className="px-4 mt-6 pb-20">
      <View className="flex-row items-baseline justify-between mb-4">
        <Text className={`text-2xl font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Your Habits</Text>
        <Text className="text-blue-500 font-bold text-xs uppercase tracking-tighter">{habits.length} Active</Text>
      </View>

      {habits.map((habit) => (
        <HabitCard 
          key={habit.id} 
          habit={habit} 
          isDarkMode={isDarkMode}
          onDelete={() => onDeleteHabit(habit.id)} 
          onToggleComplete={() => onToggleComplete(habit.id)}
          onPress={() => onEditHabit(habit)}
        />
      ))}
    </View>
  );
}