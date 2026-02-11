 import { Feather } from "@expo/vector-icons";
import { LinearGradient } from 'expo-linear-gradient';
import React from "react";
import { StyleSheet, Text, View } from "react-native";

type Habit = {
  id: string;
  completedDates?: string[];
};

type StreakProps = {
  habits: Habit[]; 
  isDarkMode: boolean;
};

export default function Streak({ habits, isDarkMode }: StreakProps) {
  const last7Days = getLast7Days();
  
  // Logic: Count days where at least one habit was completed
  const completedCount = last7Days.filter(day => 
    habits.some((habit) => habit.completedDates?.includes(day))
  ).length;

  const progressPercent = (completedCount / 7) * 100;

  const isDayComplete = (dateString: string) => {
    return habits.some((habit) => habit.completedDates?.includes(dateString));
  };

  return (
    <View 
      className={`p-6 mb-4 rounded-[35px] mx-4 mt-2 ${
        isDarkMode ? "bg-slate-900" : "bg-white"
      }`}
      style={!isDarkMode ? styles.lightShadow : styles.darkBorder}
    >
      {/* 🏆 TOP SECTION: Stats */}
      <View className="flex-row justify-between items-center mb-5">
        <View>
          <Text className={`text-2xl font-black tracking-tight ${isDarkMode ? "text-white" : "text-slate-900"}`}>
            Weekly Stats
          </Text>
          <Text className="text-blue-500 text-[10px] font-black uppercase tracking-[2px]">
            {completedCount} OF 7 DAYS ACTIVE
          </Text>
        </View>
        
        <View className={`w-12 h-12 items-center justify-center rounded-2xl ${isDarkMode ? 'bg-slate-800' : 'bg-blue-50'}`}>
           <Feather name="zap" size={22} color="#3b82f6" />
        </View>
      </View>

      {/* 📊 THE BRAVISSIMO PROGRESS BAR */}
      <View className={`h-2.5 w-full rounded-full mb-8 overflow-hidden ${isDarkMode ? 'bg-slate-800' : 'bg-gray-100'}`}>
        <LinearGradient
          colors={['#3b82f6', '#2dd4bf']} // Blue to Teal gradient
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{ width: `${progressPercent}%`, height: '100%' }}
        />
      </View>

      {/* 🗓️ DAYS ROW */}
      <View className="flex-row justify-between">
        {last7Days.map((day) => {
          const dateObj = new Date(day + "T00:00:00");
          const dayName = dateObj.toLocaleDateString("en-US", { weekday: "short" }).charAt(0); // Just "M", "T", "W"
          const completed = isDayComplete(day);
          const isToday = day === new Date().toISOString().split("T")[0];

          return (
            <View key={day} className="items-center ">
              <Text className={`text-[10px] mb-3 font-bold ${
                isToday ? "text-blue-500" : "text-gray-400"
              }`}>
                {dayName}
              </Text>
              
              <View
                style={[
                  styles.dayCircle,
                  completed ? { backgroundColor: '#3b82f6' } : { backgroundColor: isDarkMode ? "#1e293b" : "#f1f5f9" },
                  completed && styles.glow,
                  isToday && !completed && { borderColor: '#3b82f6', borderWidth: 1.5 }
                ]}
              >
                {completed ? (
                   <Feather name="check" size={14} color="white" />
                ) : (
                  <Text style={{ fontSize: 10, color: isDarkMode ? '#475569' : '#cbd5e1', fontWeight: '800' }}>
                    {new Date(day + "T00:00:00").getDate()}
                  </Text>
                )}
              </View>

              {/* Indicator for Current Day */}
              {isToday && (
                <View className="h-1.5 w-1.5 bg-blue-500 rounded-full mt-2" />
              )}
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  dayCircle: {
    width: 36,
    height: 36,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  glow: {
    shadowColor: "#3b82f6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 6,
  },
  lightShadow: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 15 },
    shadowOpacity: 0.06,
    shadowRadius: 25,
  },
  darkBorder: {
    borderWidth: 1,
    borderColor: '#1e293b',
  },
});

function getLast7Days(): string[] {
  const days: string[] = [];
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    days.push(date.toISOString().split("T")[0]);
  }
  return days;
}