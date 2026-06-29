import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import { useGameFonts } from "./hooks/useGameFonts";
import { useGameStore } from "./store/gameStore";
import { LoadingScreen } from "./screens/LoadingScreen";
import { FieldScreen } from "./screens/FieldScreen";
import { AnimalsScreen } from "./screens/AnimalsScreen";
import { MarketScreen } from "./screens/MarketScreen";
import { VillageScreen } from "./screens/VillageScreen";
import { TopBar } from "./components/TopBar";
import { TabBar, ScreenName } from "./components/TabBar";
import { OnboardingOverlay } from "./components/OnboardingOverlay";
import { colors } from "./theme/colors";

export default function App() {
  const fontsLoaded = useGameFonts();
  const hydrated = useGameStore((s) => s._hydrated);
  const [screen, setScreen] = useState<ScreenName>("field");

  if (!fontsLoaded || !hydrated) {
    return <LoadingScreen />;
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
        <StatusBar style="dark" />
        <TopBar />
        <View style={styles.screenArea}>
          {screen === "field" && <FieldScreen />}
          {screen === "animals" && <AnimalsScreen />}
          {screen === "market" && <MarketScreen />}
          {screen === "village" && <VillageScreen />}
        </View>
        <TabBar active={screen} onChange={setScreen} />
        <OnboardingOverlay onNavigate={setScreen} />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.cream,
  },
  screenArea: {
    flex: 1,
  },
});
