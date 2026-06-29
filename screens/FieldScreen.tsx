import React, { useState } from "react";
import { Alert, ScrollView, StyleSheet, View } from "react-native";
import { useGameStore } from "../store/gameStore";
import { KhmerText } from "../components/KhmerText";
import { PlotTile } from "../components/PlotTile";
import { PlantMenuModal } from "../components/PlantMenuModal";
import { PrimaryButton } from "../components/PrimaryButton";
import { colors } from "../theme/colors";
import { useTicker } from "../hooks/useTicker";
import { cropsForLevel, plotUnlockCost, instantFinishGemCost, xpProgress } from "../data";

export function FieldScreen() {
  useTicker(1000);
  const now = Date.now();

  const plots = useGameStore((s) => s.plots);
  const unlockedPlots = useGameStore((s) => s.unlockedPlots);
  const riel = useGameStore((s) => s.riel);
  const xp = useGameStore((s) => s.xp);
  const plantCrop = useGameStore((s) => s.plantCrop);
  const harvestPlot = useGameStore((s) => s.harvestPlot);
  const unlockNextPlot = useGameStore((s) => s.unlockNextPlot);
  const instantFinishPlot = useGameStore((s) => s.instantFinishPlot);

  const { level } = xpProgress(xp);
  const [plantTargetIndex, setPlantTargetIndex] = useState<number | null>(null);

  const visibleCount = Math.min(unlockedPlots + 1, plots.length);
  const tileIndices = Array.from({ length: visibleCount }, (_, i) => i);

  function handleHarvest(index: number) {
    const result = harvestPlot(index);
    if (!result.ok) {
      Alert.alert("មិនអាចច្រូតកាត់", result.reason);
    } else if (result.message) {
      Alert.alert("ច្រូតកាត់ហើយ", result.message);
    }
  }

  function handleGrowingPress(index: number) {
    const plot = plots[index];
    if (!plot.readyAt) return;
    const remainingSeconds = Math.max(0, Math.ceil((plot.readyAt - now) / 1000));
    const cost = instantFinishGemCost(remainingSeconds);
    Alert.alert(
      "បង្កើនល្បឿន",
      `ចំណាយ 💎${cost} ដើម្បីឱ្យទុំភ្លាមៗ?\nSpend ${cost} gems to finish instantly?`,
      [
        { text: "បោះបង់ / Cancel", style: "cancel" },
        {
          text: `យល់ព្រម / Confirm`,
          onPress: () => {
            const result = instantFinishPlot(index);
            if (!result.ok) Alert.alert("មិនបាន", result.reason);
          },
        },
      ]
    );
  }

  function handleUnlock(index: number) {
    const cost = plotUnlockCost(index);
    Alert.alert(
      "ស្តាប់ដីថ្មី",
      `ចំណាយ ៛${cost} ដើម្បីបើកដីបន្ថែម?\nSpend ៛${cost} to unlock new land?`,
      [
        { text: "បោះបង់ / Cancel", style: "cancel" },
        {
          text: "យល់ព្រម / Confirm",
          onPress: () => {
            const result = unlockNextPlot(index);
            if (!result.ok) Alert.alert("មិនបាន", result.reason);
          },
        },
      ]
    );
  }

  function handleSelectCrop(cropId: string) {
    if (plantTargetIndex === null) return;
    const result = plantCrop(plantTargetIndex, cropId);
    if (!result.ok) {
      Alert.alert("មិនអាចដាំបាន", result.reason);
    }
    setPlantTargetIndex(null);
  }

  const availableCrops = cropsForLevel(level);
  const nextPlotCost = plotUnlockCost(unlockedPlots);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <KhmerText variant="display" size={20} color={colors.paddyGreenDark}>
          ស្រែ
        </KhmerText>
        <KhmerText size={12} color={colors.locked}>
          Rice Field — tap a plot to plant, tap a ripe crop to harvest
        </KhmerText>
      </View>
      <ScrollView contentContainerStyle={styles.grid}>
        {tileIndices.map((index) => {
          if (index === unlockedPlots) {
            return (
              <View key={index} style={styles.lockedTile}>
                <PrimaryButton
                  labelKm="🔒 ស្តាប់"
                  labelEn={`Unlock ៛${nextPlotCost}`}
                  onPress={() => handleUnlock(index)}
                  disabled={riel < nextPlotCost}
                  variant="gold"
                />
              </View>
            );
          }
          return (
            <PlotTile
              key={index}
              plot={plots[index]}
              now={now}
              onPressEmpty={() => setPlantTargetIndex(index)}
              onPressGrowing={() => handleGrowingPress(index)}
              onPressReady={() => handleHarvest(index)}
            />
          );
        })}
      </ScrollView>
      <PlantMenuModal
        visible={plantTargetIndex !== null}
        crops={availableCrops}
        riel={riel}
        level={level}
        onSelect={handleSelectCrop}
        onClose={() => setPlantTargetIndex(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.riceField,
  },
  header: {
    padding: 14,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 8,
    paddingBottom: 20,
  },
  lockedTile: {
    minHeight: 76,
    margin: 4,
    alignItems: "center",
    justifyContent: "center",
  },
});
