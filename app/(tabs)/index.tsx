import HabitEditForm from "@/components/Habit/HabitEditionForm";
import HabitList from "@/components/Home/HabitList";
import HomeHeader from "@/components/Home/HomeHeader";
import Streak from "@/components/Home/Streak";
import AddHabitModal, { HabitType } from "@/components/Modals/AddHabitModal";
import MeasurableHabitView from "@/components/Modals/MeasurableHabitView";
import { SettingsModal } from "@/components/Modals/SettingsModal";
import YesNoHabitView from "@/components/Modals/YesNoHabitView";
import { useHabits } from "@/hooks/useHabits";
import { useNotifications } from "@/hooks/useNotifications";
import { useState } from "react";
import {
  ActivityIndicator,
  Modal,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import ConfettiCannon from "react-native-confetti-cannon";

export default function HomeScreen() {
  const [showAddHabit, setShowAddHabit] = useState(false);
  const [habitType, setHabitType] = useState<HabitType | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [editingHabit, setEditingHabit] = useState<any | null>(null);
  const [confetti, setConfetti] = useState({
    active: false,
    color: "#3b82f6",
  });

  const {
    habits,
    addHabit,
    updateHabit,
    deleteHabit,
    toggleHabitCompletion,
    loading,
    isDarkMode,
    toggleTheme,
  } = useHabits();

  const { scheduleHabitReminder } = useNotifications();

  const handleToggleWithCelebration = (id: string) => {
    const habit = habits.find((h) => h.id === id);
    const today = new Date().toISOString().split("T")[0];
    const isNowCompleting =
      !habit?.completedDates?.includes(today);

    if (isNowCompleting) {
      setTimeout(() => {
        setConfetti({
          active: true,
          color: habit?.priorityColor || "#3b82f6",
        });
      }, 100);

      setTimeout(() => {
        setConfetti({
          active: false,
          color: "#3b82f6",
        });
      }, 5000);

      // Optional:
      // scheduleHabitReminder(habit?.name || "Habit", new Date());
    }

    toggleHabitCompletion(id);
  };

  const handleUpdateExistingHabit = async (updatedData: any) => {
    await updateHabit(updatedData.id, updatedData);
    setEditingHabit(null);
  };

  return (
    <View
      className={`flex-1 items-center ${
        isDarkMode ? "bg-slate-950" : "bg-gray-50"
      }`}
    >
      <View className="flex-1 w-full max-w-md">
        <HomeHeader
          isDarkMode={isDarkMode}
          onAddHabitPress={() => setShowAddHabit(true)}
          onMenuPress={() => setShowSettings(true)}
        />

        {loading ? (
          <View className="flex-1 justify-center items-center">
            <ActivityIndicator size="large" color="#3b82f6" />
          </View>
        ) : (
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 40 }}
          >
            <View className="px-4">
              <Streak
                habits={habits}
                isDarkMode={isDarkMode}
              />

              <HabitList
                habits={habits}
                isDarkMode={isDarkMode}
                onDeleteHabit={deleteHabit}
                onToggleComplete={handleToggleWithCelebration}
                onEditHabit={(habit: any) =>
                  setEditingHabit(habit)
                }
              />
            </View>
          </ScrollView>
        )}
      </View>

      <AddHabitModal
        visible={showAddHabit}
        onClose={() => setShowAddHabit(false)}
        isDarkMode={isDarkMode}
        onSelect={(type) => {
          setHabitType(type);
          setShowAddHabit(false);
        }}
      />

      {habitType === "yesno" && (
        <YesNoHabitView
          visible={true}
          isDarkMode={isDarkMode}
          onClose={() => setHabitType(null)}
          onSave={addHabit}
        />
      )}

      {habitType === "measurable" && (
        <MeasurableHabitView
          visible={true}
          isDarkMode={isDarkMode}
          onClose={() => setHabitType(null)}
          onSave={addHabit}
        />
      )}

      <Modal visible={!!editingHabit} animationType="slide">
        {editingHabit && (
          <HabitEditForm
            habit={editingHabit}
            isDarkMode={isDarkMode}
            onSave={handleUpdateExistingHabit}
            onCancel={() => setEditingHabit(null)}
          />
        )}
      </Modal>

      <SettingsModal
        visible={showSettings}
        onClose={() => setShowSettings(false)}
        isDarkMode={isDarkMode}
        onToggleDarkMode={toggleTheme}
        habitCount={habits.length}
      />

      {confetti.active && (
        <View
          style={styles.confettiContainer}
          pointerEvents="none"
        >
          <ConfettiCannon
            count={50}
            origin={{ x: 200, y: -20 }}
            fadeOut={true}
            fallSpeed={4500}
            explosionSpeed={800}
            colors={[
              confetti.color,
              isDarkMode ? "#1e293b" : "#ffffff",
              "#FFD700",
            ]}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  confettiContainer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 9999,
    elevation: 10,
  },
});
