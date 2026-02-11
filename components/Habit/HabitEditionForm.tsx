 import { Feather } from "@expo/vector-icons";
import DateTimePicker from '@react-native-community/datetimepicker';
import * as Haptics from 'expo-haptics';
import * as Notifications from 'expo-notifications';
import React, { useState } from "react";
import {
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { LineChart } from "react-native-chart-kit";
import { useNotifications } from "../../hooks/useNotifications";
import SaveButton from "../UI/SaveButton";
import ReminderToggle from "./ReminderToggle";
import StreakStats from "./StreakStats";

const screenWidth = Dimensions.get("window").width;
const COLORS = ["#3b82f6", "#ef4444", "#10b981", "#f59e0b", "#8b5cf6"];

export default function HabitEditForm({ habit, onSave, onCancel, isDarkMode }: any) {
  const { scheduleHabitReminder } = useNotifications();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [name, setName] = useState(habit.habitName);
  const [priorityColor, setPriorityColor] = useState(habit.priorityColor);
  const [notes, setNotes] = useState(habit.notes || "");
  const [reminder, setReminder] = useState(habit.reminder || false);
  const [reminderTime, setReminderTime] = useState(
    habit.reminderTime ? new Date(habit.reminderTime) : new Date()
  );
  const [showPicker, setShowPicker] = useState(false);

  // Simple Momentum Data
  const chartData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    datasets: [{
      data: [Math.random() * 5, Math.random() * 8, Math.random() * 4, 10, 7],
      color: (opacity = 1) => priorityColor,
      strokeWidth: 3
    }]
  };

  const handleUpdate = async () => {
    setIsSubmitting(true);
    if (Platform.OS !== 'web') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    
    try {
      if (reminder) {
        await scheduleHabitReminder(name, reminderTime);
      } else {
        await Notifications.cancelAllScheduledNotificationsAsync();
      }

      await onSave({ 
        ...habit, 
        habitName: name, 
        priorityColor, 
        notes, 
        reminder,
        reminderTime: reminderTime.toISOString()
      });
    } catch (error) {
      console.error("Save Handshake failed", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const bgColor = isDarkMode ? "#0f172a" : "#f9fafb";
  const inputBg = isDarkMode ? "bg-slate-800/40" : "bg-gray-100";
  const textColor = isDarkMode ? "text-white" : "text-slate-900";

  return (
    <View style={{ flex: 1, backgroundColor: bgColor }}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={{ flex: 1 }}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 60 }}>
          <View className="p-6">
            <StreakStats habit={habit} isDarkMode={isDarkMode} textColor={textColor} />

            {/* CHART */}
            <View className="mb-8 items-center">
              <LineChart
                data={chartData}
                width={screenWidth - 48}
                height={160}
                chartConfig={{
                  backgroundColor: bgColor,
                  backgroundGradientFrom: isDarkMode ? "#1e293b" : "#ffffff",
                  backgroundGradientTo: isDarkMode ? "#0f172a" : "#f3f4f6",
                  decimalPlaces: 0,
                  color: (opacity = 1) => priorityColor,
                  labelColor: () => isDarkMode ? "#94a3b8" : "#64748b",
                  propsForDots: { r: "5", strokeWidth: "2", stroke: priorityColor }
                }}
                bezier
                style={{ borderRadius: 24 }}
              />
            </View>

            {/* NAME */}
            <View className="mb-8">
              <Text className="text-gray-500 text-[10px] font-black uppercase tracking-[2px] mb-2">Habit Name</Text>
              <TextInput
                value={name}
                onChangeText={setName}
                className={`text-3xl font-black pb-4 border-b ${isDarkMode ? 'text-white border-slate-800' : 'text-slate-900 border-gray-100'}`}
              />
            </View>

            {/* THEME */}
            <View className="mb-8">
              <Text className="text-gray-500 text-[10px] font-black uppercase tracking-[2px] mb-4">Theme Color</Text>
              <View className="flex-row justify-between">
                {COLORS.map((color) => (
                  <Pressable
                    key={color}
                    onPress={() => { setPriorityColor(color); if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); }}
                    className="h-12 w-12 rounded-2xl items-center justify-center"
                    style={[{ backgroundColor: color }, priorityColor === color && { borderWidth: 3, borderColor: 'white' }]}
                  >
                    {priorityColor === color && <Feather name="check-circle" size={20} color="white" />}
                  </Pressable>
                ))}
              </View>
            </View>

            {/* REMINDER */}
            <View className="mb-6">
              <ReminderToggle reminder={reminder} setReminder={setReminder} isDarkMode={isDarkMode} textColor={textColor} inputBg={inputBg} />
              {reminder && (
                <Pressable 
                  onPress={() => setShowPicker(true)}
                  className={`mt-2 p-4 rounded-2xl flex-row items-center justify-between ${inputBg}`}
                  style={{ borderLeftWidth: 4, borderLeftColor: priorityColor }}
                >
                  <Text className={`font-bold ${textColor}`}>Remind me at:</Text>
                  <Text className="text-xl font-black" style={{ color: priorityColor }}>
                    {reminderTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </Text>
                </Pressable>
              )}
              {showPicker && (
                <DateTimePicker 
                  value={reminderTime} 
                  mode="time" 
                  onChange={(e, d) => { setShowPicker(false); if(d) setReminderTime(d); }} 
                />
              )}
            </View>

            {/* NOTES */}
            <View className="mb-10">
              <Text className="text-gray-500 text-[10px] font-black uppercase tracking-[2px] mb-3">Notes</Text>
              <TextInput
                value={notes}
                onChangeText={setNotes}
                multiline
                className={`${inputBg} ${textColor} p-5 rounded-3xl min-h-[100px] text-lg`}
              />
            </View>

            {/* 🛑 ACTIONS: Restored Discard Button */}
            <View className="items-center">
              <SaveButton onPress={handleUpdate} loading={isSubmitting} isDarkMode={isDarkMode} />
              
              <Pressable 
                onPress={onCancel} 
                className="mt-8 p-2"
                style={({ pressed }) => ({ opacity: pressed ? 0.5 : 1 })}
              >
                <Text className="text-gray-500 font-bold uppercase text-[11px] tracking-[3px]">
                  Discard Changes
                </Text>
              </Pressable>
            </View>

          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}