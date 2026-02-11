 import { useState } from "react";
import { Pressable, ScrollView, Switch, Text, TextInput, View } from "react-native";
import BaseModal from "../UI/BaseModal";
import Button from "../UI/CreateHabitButton";

type ModalStep = "SELECTION" | "CONFIG";
const COLORS = ["#3b82f6", "#ef4444", "#10b981", "#f59e0b", "#8b5cf6"];

type Props = {
  visible: boolean;
  onClose: () => void;
  onSave: (habit: any) => void;
  isDarkMode: boolean; // Added for theme support
};

export default function YesNoHabitView({ visible, onClose, onSave, isDarkMode }: Props) {
  const [step, setStep] = useState<ModalStep>("SELECTION");
  const [habitName, setHabitName] = useState("");
  const [priorityColor, setPriorityColor] = useState(COLORS[0]);
  const [reminder, setReminder] = useState(false);
  const [notes, setNotes] = useState("");

  // Theme Constants
  const inputBg = isDarkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-gray-50 border-gray-200 text-slate-900";
  const labelColor = isDarkMode ? "text-slate-400" : "text-gray-500";
  const subCardBg = isDarkMode ? "bg-slate-800/50" : "bg-gray-50";

  const handleConfirmName = () => {
    if (habitName.trim()) setStep("CONFIG");
  };

  const handleFinalSave = () => {
    const finalData = {
      id: Date.now().toString(),
      habitName,
      priorityColor,
      reminder,
      notes,
      type: "yesno",
      createdAt: Date.now()
    };
    
    onSave(finalData);
    onClose();
    setStep("SELECTION");
    setHabitName("");
    setNotes("");
  };

  return (
    <BaseModal 
      visible={visible} 
      onClose={onClose} 
      title={step === "CONFIG" ? "Configure Habit" : "Yes/No Habit"}
      isDarkMode={isDarkMode}
    >
      <ScrollView showsVerticalScrollIndicator={false} className="mt-2">
        {step === "SELECTION" && (
          <View className="space-y-4">
             <Text className={`${labelColor} text-[10px] font-bold uppercase tracking-widest mb-1`}>
               Habit Name
             </Text>
             <TextInput
               placeholder="e.g. Exercise Daily?"
               placeholderTextColor={isDarkMode ? "#64748b" : "#94a3b8"}
               value={habitName}
               onChangeText={setHabitName}
               className={`border p-4 rounded-2xl text-lg font-medium ${inputBg}`}
             />
             <View className="mt-2">
              <Button 
                title="Next" 
                onPress={handleConfirmName} 
                disabled={!habitName.trim()} 
              />
             </View>
          </View>
        )}

        {step === "CONFIG" && (
          <View className="space-y-6">
            {/* Priority Selection */}
            <View>
              <Text className={`${labelColor} mb-3 text-[10px] font-bold uppercase tracking-widest`}>
                Habit Color (Priority)
              </Text>
              <View className="flex-row justify-between px-1">
                {COLORS.map((c) => (
                  <Pressable 
                    key={c} 
                    onPress={() => setPriorityColor(c)}
                    style={{ backgroundColor: c }}
                    className={`w-11 h-11 rounded-2xl items-center justify-center ${
                      priorityColor === c ? 'scale-110 shadow-lg' : 'opacity-40'
                    }`}
                  >
                    {priorityColor === c && <View className="w-2 h-2 rounded-full bg-white" />}
                  </Pressable>
                ))}
              </View>
            </View>

            {/* Reminder Toggle */}
            <View className={`flex-row justify-between items-center p-4 rounded-2xl ${subCardBg}`}>
              <Text className={`font-bold ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>
                Set Daily Reminder
              </Text>
              <Switch 
                value={reminder} 
                onValueChange={setReminder}
                trackColor={{ false: "#334155", true: "#3b82f6" }}
              />
            </View>

            {/* Notes Section */}
            <View>
              <Text className={`${labelColor} mb-2 text-[10px] font-bold uppercase tracking-widest`}>
                Notes (Optional)
              </Text>
              <TextInput
                multiline
                numberOfLines={3}
                value={notes}
                onChangeText={setNotes}
                placeholder="Why is this habit important?"
                placeholderTextColor={isDarkMode ? "#64748b" : "#94a3b8"}
                className={`border p-4 rounded-2xl min-h-[100px] ${inputBg}`}
                style={{ textAlignVertical: 'top' }}
              />
            </View>

            <View className="pt-2">
              <Button 
                title="Save Habit" 
                onPress={handleFinalSave} 
              />
              <Pressable onPress={() => setStep("SELECTION")} className="mt-4">
                <Text className="text-center text-gray-400 font-bold uppercase text-[10px] tracking-widest">
                  Go Back
                </Text>
              </Pressable>
            </View>
          </View>
        )}
      </ScrollView>
    </BaseModal>
  );
}