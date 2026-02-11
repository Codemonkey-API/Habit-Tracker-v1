 import { Feather } from "@expo/vector-icons";
import * as Haptics from 'expo-haptics';
import React, { useMemo, useRef } from "react";
import {
  Animated,
  Easing,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View
} from "react-native";
import CheckButton from "../UI/CheckButton";
import DeleteHabitButton from "../UI/DeleteHabitButton";

export default function HabitCard({ habit, isDarkMode, onDelete, onToggleComplete, onPress }: any) {
  const fadeAnim = useRef(new Animated.Value(1)).current; 
  const slideAnim = useRef(new Animated.Value(1)).current; 

  const today = new Date().toISOString().split("T")[0];
  const isDoneToday = habit.completedDates?.includes(today);

  const formattedDate = useMemo(() => {
    if (!habit.createdAt) return "Recently";
    const date = new Date(habit.createdAt);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }, [habit.createdAt]);

  const animateDelete = () => {
    // 🔥 FIX: impactAsync uses ImpactFeedbackStyle, notificationAsync uses NotificationFeedbackType
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); 
    }
    
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 0, duration: 250, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0.8, duration: 250, easing: Easing.out(Easing.quad), useNativeDriver: true })
    ]).start(() => {
      onDelete(habit.id);
    });
  };

  return (
    <Animated.View style={{ opacity: fadeAnim, transform: [{ scale: slideAnim }], marginBottom: 16, height: 95 }}>
      <Pressable
        onPress={onPress} 
        style={({ pressed }) => [
          {
            flex: 1,
            backgroundColor: habit.priorityColor,
            paddingLeft: 6,
            borderRadius: 24,
            transform: [{ scale: pressed ? 0.98 : 1 }],
          },
          !isDoneToday && {
            shadowColor: habit.priorityColor,
            shadowOffset: { width: 0, height: 8 },
            shadowOpacity: isDarkMode ? 0.4 : 0.2,
            shadowRadius: 12,
            elevation: 8, 
          }
        ]}
      >
        <View 
          className="flex-1 p-5 flex-row justify-between items-center"
          style={{ 
            borderRadius: 24,
            borderTopLeftRadius: 18, 
            borderBottomLeftRadius: 18,
            backgroundColor: isDarkMode ? "#0f172a" : "#ffffff",
            borderWidth: 1,
            borderColor: isDarkMode ? `${habit.priorityColor}20` : 'transparent',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          <View className="flex-1 mr-3 justify-center">
            <View className="flex-row items-center">
              <Text 
                numberOfLines={1} 
                className={`text-xl font-black tracking-tight flex-shrink ${isDoneToday ? 'line-through text-gray-400 opacity-40' : isDarkMode ? 'text-white' : 'text-slate-900'}`}
              >
                {habit.habitName}
              </Text>
              
              {/* 🔔 THE PREMIUM BELL ICON */}
              {habit.reminder && !isDoneToday && (
                <View className="ml-2 mt-0.5">
                  <Feather 
                    name="bell" 
                    size={14} 
                    color={habit.priorityColor} 
                    style={{ 
                        opacity: 0.9,
                        textShadowColor: habit.priorityColor,
                        textShadowRadius: 4,
                    }} 
                  />
                </View>
              )}
            </View>

            <Text className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">
              {habit.type === "measurable" ? `${habit.goal} ${habit.unit}` : "Daily Ritual"}
            </Text>
          </View>

          <View className="flex-row items-center gap-x-3">
            <CheckButton isDone={isDoneToday} onPress={() => onToggleComplete(habit.id)} color={habit.priorityColor} />
            <DeleteHabitButton isDarkMode={isDarkMode} onDelete={animateDelete} />
          </View>

          {!isDoneToday && (
            <View style={styles.dateBadge}>
              <Text style={styles.dateText}>Est. {formattedDate}</Text>
            </View>
          )}
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  dateBadge: { position: 'absolute', bottom: 8, left: 20 },
  dateText: { fontSize: 8, color: '#94a3b8', opacity: 0.5, fontWeight: '600', fontStyle: 'italic', textTransform: 'uppercase' }
});