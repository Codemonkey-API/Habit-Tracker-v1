 import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { Pressable } from "react-native";

interface IconButtonProps {
  icon: keyof typeof Feather.glyphMap; // This ensures only valid Feather icons are used
  size?: number;
  color?: string;
  onPress?: () => void;
}

export default function IconButton({
  icon,
  size = 24,
  color = "#64748b", // Defaulting to a nice slate-500 gray
  onPress,
}: IconButtonProps) {
  
  const handlePress = () => {
    // Provide a subtle feedback tap
    Haptics.selectionAsync(); 
    if (onPress) onPress();
  };

  return (
    <Pressable
      onPress={handlePress}
      // Added active:scale-90 for better visual feedback
      className="p-2 rounded-xl active:bg-gray-100 active:scale-90 transition-all"
      hitSlop={12} // Increases the "tap zone" without changing the button size
    >
      <Feather name={icon} size={size} color={color} />
    </Pressable>
  );
}