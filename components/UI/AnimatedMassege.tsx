import React, { useEffect, useRef } from "react";
import { Animated, Text } from "react-native";

export default function AnimatedMessage() {
  const opacity = useRef(new Animated.Value(0.6)).current;
  const scale = useRef(new Animated.Value(0.95)).current;

  useEffect(() => {
    Animated.loop(
      Animated.parallel([
        Animated.sequence([
          Animated.timing(opacity, {
            toValue: 1,
            duration: 1200,
            useNativeDriver: true,
          }),
          Animated.timing(opacity, {
            toValue: 0.6,
            duration: 1200,
            useNativeDriver: true,
          }),
        ]),
        Animated.sequence([
          Animated.timing(scale, {
            toValue: 1.05,
            duration: 1200,
            useNativeDriver: true,
          }),
          Animated.timing(scale, {
            toValue: 0.95,
            duration: 1200,
            useNativeDriver: true,
          }),
        ]),
      ])
    ).start();
  }, []);

  return (
    <Animated.View
      style={{
        opacity,
        transform: [{ scale }],
        backgroundColor: "#bfdbfe", // Tailwind bg-blue-100
        padding: 24, // Tailwind p-6
        borderRadius: 24, // Tailwind rounded-2xl
        maxWidth: 400, // Tailwind max-w-md
        justifyContent: "center",
        alignItems: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
      }}
    >
      <Text
        style={{
          color: "#4b5563", // Tailwind text-zinc-700
          fontSize: 18, // Tailwind text-lg
          fontWeight: "600", // Tailwind font-semibold
          textAlign: "center",
        }}
      >
        No habits yet, you’re fine! 🎉
      </Text>
    </Animated.View>
  );
}
