import { StatusBar } from "expo-status-bar";
import React from "react";
import HomeScreen from "./app/(tabs)/index";

export default function App() {
  return (
    <>
      <HomeScreen />
      <StatusBar style="auto" />
    </>
  );
}
