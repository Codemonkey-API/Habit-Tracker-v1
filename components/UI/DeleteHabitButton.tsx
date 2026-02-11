 import { Feather } from "@expo/vector-icons";
import { Pressable } from "react-native";

export default function DeleteHabitButton({ onDelete, isDarkMode }: any) {
  return (
    <Pressable 
      onPress={onDelete} // This now triggers animateDelete in the Card
      className={`p-2 rounded-xl ml-2 ${isDarkMode ? 'bg-slate-800' : 'bg-gray-100'}`}
    >
      <Feather name="trash-2" size={18} color="#ef4444" />
    </Pressable>
  );
}