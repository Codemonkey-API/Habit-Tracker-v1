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

export default function MeasurableHabitView({ visible, onClose, onSave, isDarkMode }: Props) {
  const [step, setStep] = useState<ModalStep>("SELECTION");
  
  const [habitName, setHabitName] = useState("");
  const [priorityColor, setPriorityColor] = useState(COLORS[0]);
  const [reminder, setReminder] = useState(false);
  const [notes, setNotes] = useState("");
  const [goal, setGoal] = useState("");
  const [unit, setUnit] = useState("");

  // Theme Helpers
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
      type: "measurable",
      goal: Number(goal) || 0,
      unit: unit.trim() || "times",
      currentProgress: 0,
      createdAt: Date.now()
    };
    
    onSave(finalData);
    onClose();
    setStep("SELECTION");
    setHabitName("");
    setGoal("");
    setUnit("");
    setNotes("");
  };

  return (
    <BaseModal 
      visible={visible} 
      onClose={onClose} 
      title={step === "CONFIG" ? "Set Your Goal" : "Measurable Habit"}
      isDarkMode={isDarkMode} // Pass down to BaseModal if it supports it
    >
      <ScrollView showsVerticalScrollIndicator={false} className="mt-2">
        {step === "SELECTION" && (
          <View className="space-y-4">
             <Text className={`${labelColor} text-sm font-medium uppercase tracking-widest`}>What do you want to measure?</Text>
             <TextInput
               placeholder="e.g. Drink Water, Running"
               placeholderTextColor={isDarkMode ? "#64748b" : "#94a3b8"}
               value={habitName}
               onChangeText={setHabitName}
               className={`border p-4 rounded-2xl ${inputBg}`}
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
            {/* Goal and Unit Row */}
            <View className="flex-row space-x-3">
              <View className="flex-1">
                <Text className={`${labelColor} mb-2 text-[10px] font-bold uppercase tracking-widest`}>Daily Goal</Text>
                <TextInput
                  placeholder="500"
                  placeholderTextColor={isDarkMode ? "#64748b" : "#94a3b8"}
                  keyboardType="numeric"
                  value={goal}
                  onChangeText={setGoal}
                  className={`border p-4 rounded-2xl font-bold text-center text-lg ${inputBg}`}
                />
              </View>
              <View className="flex-1">
                <Text className={`${labelColor} mb-2 text-[10px] font-bold uppercase tracking-widest`}>Unit</Text>
                <TextInput
                  placeholder="ml / km"
                  placeholderTextColor={isDarkMode ? "#64748b" : "#94a3b8"}
                  value={unit}
                  onChangeText={setUnit}
                  className={`border p-4 rounded-2xl text-center text-lg ${inputBg}`}
                />
              </View>
            </View>

            {/* Color/Priority Picker */}
            <View>
              <Text className={`${labelColor} mb-3 text-[10px] font-bold uppercase tracking-widest`}>Habit Color</Text>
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
              <Text className={`font-bold ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>Daily Reminder</Text>
              <Switch 
                value={reminder} 
                onValueChange={setReminder}
                trackColor={{ false: "#334155", true: "#3b82f6" }}
              />
            </View>

            {/* Notes Section */}
            <View>
              <Text className={`${labelColor} mb-2 text-[10px] font-bold uppercase tracking-widest`}>Notes (Optional)</Text>
              <TextInput
                multiline
                value={notes}
                onChangeText={setNotes}
                placeholder="Track your progress..."
                placeholderTextColor={isDarkMode ? "#64748b" : "#94a3b8"}
                className={`border p-4 rounded-2xl min-h-[100px] ${inputBg}`}
                style={{ textAlignVertical: 'top' }}
              />
            </View>

            <View className="pt-2">
              <Button 
                title="Create Habit" 
                onPress={handleFinalSave} 
                disabled={!goal}
              />
              
              <Pressable onPress={() => setStep("SELECTION")} className="mt-4">
                <Text className="text-center text-gray-400 font-bold uppercase text-[10px] tracking-widest">Go Back</Text>
              </Pressable>
            </View>
          </View>
        )}
      </ScrollView>
    </BaseModal>
  );
}