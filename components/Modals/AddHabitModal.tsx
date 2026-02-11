 import { Modal, Pressable, Text, View } from "react-native";

export type HabitType = "yesno" | "measurable";

type Props = {
  visible: boolean;
  onClose: () => void;
  onSelect: (type: HabitType) => void;
  isDarkMode: boolean; // Added prop for theme awareness
};

export default function AddHabitModal({ visible, onClose, onSelect, isDarkMode }: Props) {
  if (!visible) return null;

  // Theme Helpers
  const modalBg = isDarkMode ? "bg-slate-900 border border-slate-800" : "bg-white";
  const textColor = isDarkMode ? "text-white" : "text-slate-900";
  const subTextColor = isDarkMode ? "text-slate-400" : "text-gray-500";

  return (
    <Modal transparent visible={visible} animationType="fade">
      {/* Background Overlay */}
      <View className="flex-1 bg-black/60 justify-center items-center px-6">
        
        {/* Modal Container */}
        <View className={`${modalBg} w-full max-w-sm rounded-[32px] p-6 shadow-2xl`}>
          
          <Text className={`text-xl font-black mb-1 text-center ${textColor}`}>
            New Habit
          </Text>
          <Text className={`text-xs mb-6 text-center font-medium uppercase tracking-widest ${subTextColor}`}>
            Select Tracking Type
          </Text>

          {/* Yes / No Habit */}
          <Pressable
            onPress={() => onSelect("yesno")}
            className="bg-blue-500 active:bg-blue-600 rounded-2xl py-4 mb-3 flex-row justify-center items-center space-x-2"
          >
            <Text className="text-white text-center font-bold text-base">
              Check-off Habit
            </Text>
          </Pressable>

          {/* Measurable Habit */}
          <Pressable
            onPress={() => onSelect("measurable")}
            className="bg-emerald-500 active:bg-emerald-600 rounded-2xl py-4 mb-6"
          >
            <Text className="text-white text-center font-bold text-base">
              Measurable Goal
            </Text>
          </Pressable>

          {/* Cancel Button - Styled as a subtle link/button */}
          <Pressable
            onPress={onClose}
            className={`py-2 rounded-xl active:opacity-50`}
          >
            <Text className={`text-center font-bold uppercase text-xs tracking-widest ${subTextColor}`}>
              Maybe Later
            </Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}