 import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Modal, Pressable, Text, View } from "react-native";

interface BaseModalProps {
  children: React.ReactNode;
  visible: boolean;
  onClose: () => void;
  title: string;
  isDarkMode: boolean; // This fixes the TS2322 error in your screenshot
}

export default function BaseModal({ 
  children, 
  visible, 
  onClose, 
  title, 
  isDarkMode 
}: BaseModalProps) {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View className="flex-1 justify-end bg-black/50">
        <View 
          className={`w-full h-[90%] rounded-t-[40px] p-6 ${
            isDarkMode ? "bg-slate-950" : "bg-gray-50"
          }`}
        >
          {/* Header */}
          <View className="flex-row justify-between items-center mb-8">
            <Text className={`text-xl font-bold ${isDarkMode ? "text-white" : "text-slate-900"}`}>
              {title}
            </Text>
            <Pressable onPress={onClose} className="p-2">
              <Ionicons 
                name="close" 
                size={24} 
                color={isDarkMode ? "#94a3b8" : "#64748b"} 
              />
            </Pressable>
          </View>

          {children}
        </View>
      </View>
    </Modal>
  );
}