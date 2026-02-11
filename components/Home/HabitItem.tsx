// HabitItem.tsx
import React from "react";
import { Text, View } from "react-native";

export default function HabitItem({
  habit,
}: {
  habit: { id: number; name: string };
}) {
  return (
    <View>
      <Text className="text-white font-semibold text-lg">
        {habit.name}
      </Text>
    </View>
  );
}
