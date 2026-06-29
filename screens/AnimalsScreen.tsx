import React, { useState } from "react";
import { Alert, ScrollView, StyleSheet, View } from "react-native";
import { useGameStore } from "../store/gameStore";
import { KhmerText } from "../components/KhmerText";
import { AnimalPenCard } from "../components/AnimalPenCard";
import { BuyAnimalModal } from "../components/BuyAnimalModal";
import { PrimaryButton } from "../components/PrimaryButton";
import { colors } from "../theme/colors";
import { useTicker } from "../hooks/useTicker";
import {
  animalsForLevel,
  penUnlockCost,
  xpProgress,
  getBuilding,
  getAnimal,
} from "../data";

export function AnimalsScreen() {
  useTicker(1000);
  const now = Date.now();

  const pens = useGameStore((s) => s.pens);
  const unlockedPens = useGameStore((s) => s.unlockedPens);
  const riel = useGameStore((s) => s.riel);
  const xp = useGameStore((s) => s.xp);
  const inventory = useGameStore((s) => s.inventory);
  const buildings = useGameStore((s) => s.buildings);
  const buyAnimal = useGameStore((s) => s.buyAnimal);
  const feedAnimal = useGameStore((s) => s.feedAnimal);
  const collectProduce = useGameStore((s) => s.collectProduce);
  const unlockNextPen = useGameStore((s) => s.unlockNextPen);
  const unlockBuilding = useGameStore((s) => s.unlockBuilding);

  const { level } = xpProgress(xp);
  const [buyTargetIndex, setBuyTargetIndex] = useState<number | null>(null);

  const well = getBuilding("well");

  if (!buildings.well) {
    return (
      <View style={[styles.container, styles.centered]}>
        <KhmerText size={48}>{well.emoji}</KhmerText>
        <KhmerText variant="display" size={18} color={colors.clayDark}>
          ត្រូវការអណ្ដូងទឹក
        </KhmerText>
        <KhmerText size={12} color={colors.locked} style={{ textAlign: "center", marginBottom: 12 }}>
          Build a Water Well before you can raise animals.
        </KhmerText>
        <PrimaryButton
          labelKm="សង់អណ្ដូងទឹក"
          labelEn={`Build Well ៛${well.unlockCostRiel}`}
          onPress={() => {
            const result = unlockBuilding("well");
            if (!result.ok) Alert.alert("មិនបាន", result.reason);
          }}
          disabled={riel < well.unlockCostRiel}
        />
      </View>
    );
  }

  function handleFeed(index: number) {
    const result = feedAnimal(index);
    if (!result.ok) Alert.alert("មិនអាចចំណីបាន", result.reason);
  }

  function handleCollect(index: number) {
    const result = collectProduce(index);
    if (!result.ok) {
      Alert.alert("មិនទាន់រួច", result.reason);
    } else if (result.message) {
      Alert.alert("ប្រមូលបាន", result.message);
    }
  }

  function handleUnlock(index: number) {
    const cost = penUnlockCost(index);
    Alert.alert(
      "ស្តាប់រនាំងថ្មី",
      `ចំណាយ ៛${cost} ដើម្បីបន្ថែមរនាំង?\nSpend ៛${cost} to add a new pen?`,
      [
        { text: "បោះបង់ / Cancel", style: "cancel" },
        {
          text: "យល់ព្រម / Confirm",
          onPress: () => {
            const result = unlockNextPen(index);
            if (!result.ok) Alert.alert("មិនបាន", result.reason);
          },
        },
      ]
    );
  }

  function handleBuyAnimal(animalId: string) {
    if (buyTargetIndex === null) return;
    const result = buyAnimal(buyTargetIndex, animalId);
    if (!result.ok) Alert.alert("មិនអាចទិញបាន", result.reason);
    setBuyTargetIndex(null);
  }

  const availableAnimals = animalsForLevel(level);
  const visibleCount = Math.min(unlockedPens + 1, pens.length);
  const tileIndices = Array.from({ length: visibleCount }, (_, i) => i);
  const nextPenCost = penUnlockCost(unlockedPens);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <KhmerText variant="display" size={20} color={colors.clayDark}>
          ចំការសត្វ
        </KhmerText>
        <KhmerText size={12} color={colors.locked}>
          Animal Yard — feed animals, then collect their produce
        </KhmerText>
      </View>
      <ScrollView contentContainerStyle={styles.grid}>
        {tileIndices.map((index) => {
          if (index === unlockedPens) {
            return (
              <View key={index} style={styles.lockedTile}>
                <PrimaryButton
                  labelKm="🔒 ស្តាប់"
                  labelEn={`Unlock ៛${nextPenCost}`}
                  onPress={() => handleUnlock(index)}
                  disabled={riel < nextPenCost}
                  variant="gold"
                />
              </View>
            );
          }
          const pen = pens[index];
          const feedGoodCount =
            pen.animalId !== null
              ? inventory[getAnimal(pen.animalId).feedGoodId] ?? 0
              : 0;
          return (
            <AnimalPenCard
              key={index}
              pen={pen}
              now={now}
              feedGoodCount={feedGoodCount}
              onPressEmpty={() => setBuyTargetIndex(index)}
              onFeed={() => handleFeed(index)}
              onCollect={() => handleCollect(index)}
            />
          );
        })}
      </ScrollView>
      <BuyAnimalModal
        visible={buyTargetIndex !== null}
        animals={availableAnimals}
        riel={riel}
        level={level}
        onSelect={handleBuyAnimal}
        onClose={() => setBuyTargetIndex(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.woodBrownLight,
  },
  centered: {
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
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
    minHeight: 130,
    margin: 6,
    alignItems: "center",
    justifyContent: "center",
  },
});
