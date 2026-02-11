import { Cpu, Database, HardDrive, Moon, Sun, Terminal, X } from 'lucide-react-native';
import React from 'react';
import { Modal, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import Toggle from '../UI/Toggle';

interface SettingsModalProps {
  visible: boolean;
  onClose: () => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  habitCount: number;
}

export const SettingsModal = ({ visible, onClose, isDarkMode, onToggleDarkMode, habitCount }: SettingsModalProps) => {
  const systemStats = [
    { label: 'Environment', value: 'Production (EAS)', icon: <Cpu size={16} color="#3b82f6" /> },
    { label: 'Version', value: 'v1.0.0-build.26', icon: <Terminal size={16} color="#3b82f6" /> },
    { label: 'Local Storage', value: `${habitCount} Objects`, icon: <Database size={16} color="#3b82f6" /> },
    { label: 'Build Target', value: 'Android APK', icon: <HardDrive size={16} color="#3b82f6" /> },
  ];

  return (
    <Modal visible={visible} animationType="slide" transparent={true}>
      <View className="flex-1 justify-end bg-black/50">
        <View className={`h-[70%] w-full rounded-t-3xl p-6 ${isDarkMode ? 'bg-slate-900' : 'bg-white'}`}>
          
          {/* Header - FIXED: Changed <div> to <View> */}
          <View className="flex-row items-center justify-between mb-8">
            <Text className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              System Settings
            </Text>
            <TouchableOpacity onPress={onClose} className="p-2 bg-gray-100 rounded-full dark:bg-slate-800">
              <X size={24} color={isDarkMode ? '#fff' : '#000'} />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            {/* Theme Section - This should now be visible */}
            <View className={`p-4 rounded-2xl mb-6 ${isDarkMode ? 'bg-slate-800' : 'bg-gray-50'}`}>
              <Text className="text-xs font-bold text-blue-500 uppercase mb-4 tracking-widest">Interface</Text>
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center gap-3">
                  {isDarkMode ? <Moon size={20} color="#60a5fa" /> : <Sun size={20} color="#f59e0b" />}
                  <Text className={`text-base font-medium ${isDarkMode ? 'text-white' : 'text-slate-700'}`}>
                    Dark Mode
                  </Text>
                </View>
                {/* Ensure your Toggle component is receiving the props correctly */}
                <Toggle value={isDarkMode} onChange={onToggleDarkMode} />
              </View>
            </View>

            {/* DevOps Metrics Section */}
            <View className={`p-4 rounded-2xl ${isDarkMode ? 'bg-slate-800' : 'bg-gray-50'}`}>
              <Text className="text-xs font-bold text-blue-500 uppercase mb-4 tracking-widest">System Metrics</Text>
              {systemStats.map((stat, index) => (
                <View key={index} className="flex-row items-center justify-between py-3 border-b border-gray-200 dark:border-slate-700 last:border-0">
                  <View className="flex-row items-center gap-3">
                    {stat.icon}
                    <Text className={`${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>{stat.label}</Text>
                  </View>
                  <Text className={`font-mono text-sm ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                    {stat.value}
                  </Text>
                </View>
              ))}
            </View>

            <Text className="text-center text-gray-400 text-xs mt-8 font-mono">
              Build ID: 894974fc-654a-4d47-9d93-ba19bb9f12d8
            </Text>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};