 import { Feather } from "@expo/vector-icons";
import React from "react";
import { Platform, Switch, Text, View } from "react-native";

export default function ReminderToggle({ reminder, setReminder, isDarkMode, textColor, inputBg }: any) {
  return (
    <View className={`flex-row justify-between items-center p-4 rounded-2xl mb-8 ${inputBg}`}>
      <View className="flex-row items-center">
        <Feather name="bell" size={20} color={isDarkMode ? "#94a3b8" : "#64748b"} />
        <Text className={`ml-3 font-bold ${textColor}`}>Daily Reminder</Text>
      </View>
      <Switch
        value={reminder}
        onValueChange={setReminder}
        trackColor={{ false: "#767577", true: "#3b82f6" }}
        thumbColor={Platform.OS === "ios" ? "#fff" : reminder ? "#fff" : "#f4f3f4"}
      />
    </View>
  );
}