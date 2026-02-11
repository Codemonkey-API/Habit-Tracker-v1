 import { Feather } from "@expo/vector-icons";
import React from "react";
import { Text, View } from "react-native";

export default function StreakStats({ habit, isDarkMode, textColor }: any) {
  const cardBg = isDarkMode ? 'bg-slate-800/50' : 'bg-white shadow-sm border border-gray-100';
  
  return (
    <View className={`flex-row justify-between p-5 rounded-3xl mb-8 ${cardBg}`}>
      <View className="items-center flex-1">
        <Feather name="zap" size={18} color="#ef4444" />
        <Text className="text-gray-400 text-[9px] font-bold uppercase mt-1">Current</Text>
        <Text className={`text-xl font-black ${textColor}`}>{habit.currentStreak || 0}</Text>
      </View>
      
      <View className="w-[1px] bg-gray-700/20 h-8 self-center mx-2" />
      
      <View className="items-center flex-1">
        <Feather name="award" size={18} color="#f59e0b" />
        <Text className="text-gray-400 text-[9px] font-bold uppercase mt-1">Best</Text>
        <Text className={`text-xl font-black ${textColor}`}>{habit.bestStreak || 0}</Text>
      </View>
      
      <View className="w-[1px] bg-gray-700/20 h-8 self-center mx-2" />
      
      <View className="items-center flex-1">
        <Feather name="calendar" size={18} color="#3b82f6" />
        <Text className="text-gray-400 text-[9px] font-bold uppercase mt-1">Total</Text>
        <Text className={`text-xl font-black ${textColor}`}>{habit.completedDates?.length || 0}</Text>
      </View>
    </View>
  );
}