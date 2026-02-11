 import React from 'react';
import { Pressable, Text } from 'react-native';

interface DiscardButtonProps {
  onPress: () => void;
  isDarkMode: boolean;
}

export default function DiscardButton({ onPress, isDarkMode }: DiscardButtonProps) {
  return (
    <Pressable 
      onPress={onPress}
      hitSlop={20} // Increases the touchable area without changing the UI size
      style={({ pressed }) => ({
        opacity: pressed ? 0.5 : 1,
      })}
    >
      <Text className={`font-bold uppercase text-[11px] tracking-[2px] ${
        isDarkMode ? 'text-slate-500' : 'text-gray-400'
      }`}>
        Discard Changes
      </Text>
    </Pressable>
  );
}