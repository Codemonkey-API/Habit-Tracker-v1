 import React from 'react';
import { ActivityIndicator, Pressable, Text } from 'react-native';

interface SaveButtonProps {
  onPress: () => void;
  loading: boolean;
  isDarkMode: boolean;
}

export default function SaveButton({ onPress, loading, isDarkMode }: SaveButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={loading}
      style={({ pressed }) => ({
        transform: [{ scale: pressed ? 0.98 : 1 }],
      })}
      className={`w-full h-16 rounded-3xl items-center justify-center shadow-lg mt-4 ${
        isDarkMode ? 'bg-blue-600 shadow-blue-900/20' : 'bg-blue-500 shadow-blue-500/30'
      }`}
    >
      {loading ? (
        <ActivityIndicator color="white" />
      ) : (
        <Text className="text-white font-bold text-lg">Save Changes</Text>
      )}
    </Pressable>
  );
}