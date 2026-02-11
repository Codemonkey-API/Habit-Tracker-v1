 import React from "react";
import { ActivityIndicator, Pressable, Text, View } from "react-native";

interface CreateHabitButtonProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
}

export default function CreateHabitButton({ 
  title, 
  onPress, 
  disabled, 
  loading 
}: CreateHabitButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      // FIX: Standardizing the touch feedback to 'Scale' instead of 'Opacity'
      // This prevents the background from peeking through (the flash)
      style={({ pressed }) => ({
        transform: [{ scale: (pressed && !disabled) ? 0.97 : 1 }],
        opacity: disabled ? 0.6 : 1,
      })}
      // h-16 and rounded-[24px] matches your high-end design
      className="w-full bg-blue-600 h-16 rounded-[24px] items-center justify-center shadow-lg shadow-blue-500/20"
    >
      {loading ? (
        <ActivityIndicator color="#ffffff" />
      ) : (
        <View className="flex-row items-center justify-center">
          <Text className="text-white font-black text-lg tracking-tight">
            {title}
          </Text>
        </View>
      )}
    </Pressable>
  );
}