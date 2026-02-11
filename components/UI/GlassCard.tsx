import { View } from "react-native";

export default function GlassCard({ children }: { children: React.ReactNode }) {
  return (
    <View className="rounded-2xl p-4 mb-3 bg-white/10 border border-white/20">
      {children}
    </View>
  );
}
