import { Feather } from "@expo/vector-icons";
import * as Haptics from 'expo-haptics';
import React, { useEffect, useRef } from "react";
import { Animated, Pressable, StyleSheet } from "react-native";

interface CheckButtonProps {
  isDone: boolean;
  onPress: () => void;
  color?: string;
}

export default function CheckButton({ isDone, onPress, color = "#3b82f6" }: CheckButtonProps) {
  // 1. Animation State
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const opacityAnim = useRef(new Animated.Value(isDone ? 1 : 0)).current;

  // 2. React to 'isDone' changes (e.g. when toggled)
  useEffect(() => {
    Animated.spring(opacityAnim, {
      toValue: isDone ? 1 : 0,
      useNativeDriver: true,
      friction: 8,
    }).start();
  }, [isDone]);

  const handlePressIn = () => {
    // Shrink slightly on touch
    Animated.spring(scaleAnim, {
      toValue: 0.9,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    // Pop back to size
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 3,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  const handleToggle = () => {
    // Haptic feedback based on state
    if (!isDone) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } else {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    onPress();
  };

  return (
    <Pressable
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={handleToggle}
      hitSlop={12} // Makes it easier to tap
    >
      <Animated.View 
        style={[
          styles.container,
          { 
            transform: [{ scale: scaleAnim }],
            borderColor: isDone ? color : '#94a3b8',
            backgroundColor: isDone ? `${color}15` : 'transparent'
          }
        ]}
      >
        {/* The Colored Background that fades in */}
        <Animated.View 
          style={[
            StyleSheet.absoluteFill,
            { 
              backgroundColor: color, 
              opacity: opacityAnim,
              borderRadius: 14,
            }
          ]} 
        />
        
        {/* The Icon */}
        <Feather 
          name={isDone ? "check" : "circle"} 
          size={20} 
          color={isDone ? "white" : "#94a3b8"} 
        />
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 32,
    height: 32,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  }
});