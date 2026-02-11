 import React from "react";
import { Text, View } from "react-native";
import AddHabitButton from "../UI/AddHabitButton";
import IconButton from "../UI/IconButton";

type Props = {
  onAddHabitPress: () => void;
  onMenuPress: () => void;
  isDarkMode: boolean;
};

export default function HomeHeader({ onAddHabitPress, onMenuPress, isDarkMode }: Props) {
  return (
    <View className={`pt-12 pb-4 px-6 border-b ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'}`}>
      <View className="flex-row justify-between items-center">
        <View>
          <Text className={`text-3xl font-extrabold tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
            Habits
          </Text>
          <Text className="text-slate-400 text-[10px] font-bold uppercase tracking-[2px]">
            Leveling Up
          </Text>
        </View>

        <View className="flex-row items-center gap-x-3">
          <AddHabitButton onPress={onAddHabitPress} />
          <IconButton 
            icon="settings" 
            onPress={onMenuPress} 
            color={isDarkMode ? "#94a3b8" : "#64748b"} 
          />
        </View>
      </View>
    </View>
  );
}