 // components/UI/AddHabitButton.tsx
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { Pressable } from "react-native";

type Props = {
  onPress: () => void;
};

export default function AddHabitButton({ onPress }: Props) {
  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onPress();
  };

  return (
    <Pressable
      onPress={handlePress}
      className="bg-blue-500 w-12 h-8 rounded-2xl items-center justify-center shadow-lg shadow-blue-300 active:bg-blue-600 active:scale-95"
    >
      <Ionicons name="add" size={20} color="white" />
    </Pressable>
  );
}