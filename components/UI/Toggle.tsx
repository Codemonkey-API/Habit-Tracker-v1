import { MotiView } from "moti"; // You have moti installed!
import { Pressable } from "react-native";

export default function Toggle({
  value,
  onChange,
}: {
  value: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <Pressable
      onPress={() => onChange(!value)}
      className={`w-12 h-6 rounded-full p-1 ${
        value ? "bg-emerald-500" : "bg-gray-400"
      }`}
    >
      <MotiView
        animate={{
          translateX: value ? 24 : 0,
        }}
        transition={{
          type: 'spring',
          damping: 15,
        }}
        className="w-4 h-4 rounded-full bg-white"
      />
    </Pressable>
  );
}