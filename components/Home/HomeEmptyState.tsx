import React, { useEffect, useRef } from "react";
import { Animated, Text, View } from "react-native";

type HomeEmptyStateProps = {
  isDarkMode: boolean;
};

export default function HomeEmptyState({ isDarkMode }: HomeEmptyStateProps) {
  const fadeAnim = useRef(new Animated.Value(0.6)).current;
  const scaleAnim = useRef(new Animated.Value(0.98)).current;

  useEffect(() => {
    Animated.loop(
      Animated.parallel([
        Animated.sequence([
          Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 2500,
            useNativeDriver: true,
          }),
          Animated.timing(fadeAnim, {
            toValue: 0.6,
            duration: 2500,
            useNativeDriver: true,
          }),
        ]),
        Animated.sequence([
          Animated.timing(scaleAnim, {
            toValue: 1.02,
            duration: 2500,
            useNativeDriver: true,
          }),
          Animated.timing(scaleAnim, {
            toValue: 0.98,
            duration: 2500,
            useNativeDriver: true,
          }),
        ]),
      ])
    ).start();
  }, []);

  return (
    <View className="flex-1 justify-center items-center px-10 mt-10">
      <Animated.View
        style={{
          opacity: fadeAnim,
          transform: [{ scale: scaleAnim }],
          alignItems: "center",
        }}
      >
        {/* Icon */}
        <View
          className={`mb-6 p-6 rounded-full ${
            isDarkMode ? "bg-slate-900" : "bg-blue-50"
          }`}
        >
          <Text style={{ fontSize: 40 }}>✨</Text>
        </View>

        <Text
          className={`text-center text-2xl font-bold mb-2 ${
            isDarkMode ? "text-white" : "text-slate-900"
          }`}
        >
          Clean Slate
        </Text>

        <Text
          className={`text-center text-base leading-6 ${
            isDarkMode ? "text-green-900" : "text-zinc-400"
          }`}
        >
          No habits tracked for today. Ready to start something new?
        </Text>
      </Animated.View>
    </View>
  );
}
