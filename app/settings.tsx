import { Text, View } from "react-native";
import Toggle from "../components/UI/Toggle";

export default function SettingsScreen() {
  const isDarkMode = false;

  const handleToggle = (value: boolean) => {
    console.log("Dark mode:", value);
  };

  return (
    <View className="flex-1 p-4">
      <Text className="text-xl font-bold mb-4">Settings</Text>

      <View className="flex-row items-center justify-between">
        <Text className="text-base">Dark Mode</Text>
        <Toggle value={isDarkMode} onChange={handleToggle} />
      </View>
    </View>
  );
}
