 import React from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import { LineChart } from 'react-native-chart-kit';

export default function HabitProgressChart({ data, color, isDarkMode }: any) {
  const screenWidth = Dimensions.get("window").width;

  return (
    <View style={styles.container}>
      <LineChart
        data={{
          labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
          datasets: [{ data }]
        }}
        width={screenWidth - 40}
        height={180}
        fromZero={true}
        segments={1} // 🔥 Fixes the 1, 1, 1 glitch
        chartConfig={{
          backgroundGradientFrom: isDarkMode ? "#0f172a" : "#ffffff",
          backgroundGradientTo: isDarkMode ? "#1e293b" : "#f8fafc",
          decimalPlaces: 0,
          color: (opacity = 1) => color,
          labelColor: (opacity = 1) => isDarkMode ? `rgba(255, 255, 255, 0.5)` : `rgba(15, 23, 42, 0.5)`,
          propsForDots: { r: "5", strokeWidth: "2", stroke: color },
          fillShadowGradient: color,
          fillShadowGradientOpacity: 0.3,
        }}
        bezier
        withInnerLines={false}
        withOuterLines={false}
        style={{ borderRadius: 24, paddingRight: 45 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
    borderRadius: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 5,
  }
});