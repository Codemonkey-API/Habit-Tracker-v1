 import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { View } from "react-native";
import { useHabits } from "../../hooks/useHabits";
import '../global.css'; // Adjust path (e.g., './global.css' if in app/)
// ... rest of layout

export default function Layout() {
  const { isDarkMode, loading } = useHabits();

  // Match these exactly to your constants/theme.ts
  const DARK_BG = "#151718"; 
  const LIGHT_BG = "#f9fafb";

  if (loading) {
    // Default to Dark Mode during boot to protect eyes (DevOps Best Practice)
    return <View style={{ flex: 1, backgroundColor: DARK_BG }} />;
  }

  const themeBg = isDarkMode ? DARK_BG : LIGHT_BG;

  return (
    <View style={{ flex: 1, backgroundColor: themeBg }}>
      <StatusBar style={isDarkMode ? "light" : "dark"} animated />
      <Stack
        screenOptions={{
          headerShown: false,
          animation: "fade", 
          animationDuration: 200,
          contentStyle: {
            backgroundColor: themeBg,
          },
        }}
      />
    </View>
  );
}