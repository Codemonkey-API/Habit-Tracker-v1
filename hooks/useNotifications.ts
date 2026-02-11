 import * as Notifications from 'expo-notifications';
import { Platform, Vibration } from 'react-native';

// This handler is now fully compliant with SDK 54 types
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true, 
    shouldShowList: true,   
  }),
});

export const useNotifications = () => {
  const scheduleHabitReminder = async (habitName: string, date: Date) => {
    // Double vibrate handshake
    if (Platform.OS !== 'web') {
      Vibration.vibrate([0, 250, 250, 250]);
    }

    try {
      // ✅ THE TS FIX: Explicitly adding the SchedulableTriggerInputTypes.DAILY
      // This satisfies the "type property is missing" error from your screenshot
      await Notifications.scheduleNotificationAsync({
        content: {
          title: "Habit Reminder! ⚡️",
          body: `Time to grind on: ${habitName}`,
          sound: 'default',
          data: { habitName },
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DAILY, // 🔥 Added this line
          hour: date.getHours(),
          minute: date.getMinutes(),
        },
      });
      console.log("DevOps: Notification Handshake Success");
    } catch (error) {
      console.error("DevOps: Notification Handshake Failed", error);
    }
  };

  return { scheduleHabitReminder };
};