import React, { useState } from "react";
import { Alert, ScrollView, StyleSheet, View } from "react-native";
import { useGameStore } from "../store/gameStore";
import { KhmerText } from "../components/KhmerText";
import { BuildingCard } from "../components/BuildingCard";
import { StationCard } from "../components/StationCard";
import { WatCard } from "../components/WatCard";
import { ProcessModal } from "../components/ProcessModal";
import { colors } from "../theme/colors";
import { useTicker } from "../hooks/useTicker";
import {
  BUILDINGS,
  STATIONS,
  recipesForStation,
  xpProgress,
  StationId,
} from "../data";

export function VillageScreen() {
  useTicker(1000);
  const now = Date.now();

  const riel = useGameStore((s) => s.riel);
  const xp = useGameStore((s) => s.xp);
  const buildings = useGameStore((s) => s.buildings);
  const processing = useGameStore((s) => s.processing);
  const inventory = useGameStore((s) => s.inventory);
  const watLastBlessingAt = useGameStore((s) => s.watLastBlessingAt);
  const unlockBuilding = useGameStore((s) => s.unlockBuilding);
  const startProcessing = useGameStore((s) => s.startProcessing);
  const collectProcessing = useGameStore((s) => s.collectProcessing);
  const instantFinishStation = useGameStore((s) => s.instantFinishStation);
  const claimWatBlessing = useGameStore((s) => s.claimWatBlessing);

  const { level } = xpProgress(xp);
  const [recipeStation, setRecipeStation] = useState<StationId | null>(null);

  const plainBuildings = BUILDINGS.filter((b) => b.id !== "wat" && b.id !== "market_stall");
  const watConfig = BUILDINGS.find((b) => b.id === "wat")!;
  const stallConfig = BUILDINGS.find((b) => b.id === "market_stall")!;

  function handleUnlockBuilding(id: string) {
    const result = unlockBuilding(id);
    if (!result.ok) Alert.alert("មិនអាចសង់បាន", result.reason);
  }

  function handleCollect(stationId: StationId) {
    const result = collectProcessing(stationId);
    if (!result.ok) {
      Alert.alert("មិនទាន់រួច", result.reason);
    } else if (result.message) {
      Alert.alert("ប្រមូលបាន", result.message);
    }
  }

  function handleSpeedUp(stationId: StationId) {
    const job = processing[stationId];
    if (!job) return;
    Alert.alert(
      "បង្កើនល្បឿន",
      "ចំណាយកែវដើម្បីបង្កើនល្បឿន?\nSpend gems to finish instantly?",
      [
        { text: "បោះបង់ / Cancel", style: "cancel" },
        {
          text: "យល់ព្រម / Confirm",
          onPress: () => {
            const result = instantFinishStation(stationId);
            if (!result.ok) Alert.alert("មិនបាន", result.reason);
          },
        },
      ]
    );
  }

  function handleSelectRecipe(recipeId: string) {
    if (!recipeStation) return;
    const result = startProcessing(recipeStation, recipeId);
    if (!result.ok) Alert.alert("មិនអាចកែច្នៃបាន", result.reason);
    setRecipeStation(null);
  }

  function handleClaimWat() {
    const result = claimWatBlessing();
    if (!result.ok) {
      Alert.alert("មិនទាន់ដល់ពេល", result.reason);
    } else if (result.message) {
      Alert.alert("ទទួលពរ", result.message);
    }
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        <View style={styles.header}>
          <KhmerText variant="display" size={20} color={colors.woodBrown}>
            ភូមិ
          </KhmerText>
          <KhmerText size={12} color={colors.locked}>
            Village — build, upgrade, and process goods
          </KhmerText>
        </View>

        <KhmerText variant="bodyBold" size={14} style={styles.sectionTitle}>
          អគារ / Buildings
        </KhmerText>
        <View style={styles.grid}>
          <BuildingCard
            building={stallConfig}
            unlocked={buildings[stallConfig.id]}
            level={level}
            riel={riel}
            onUnlock={() => handleUnlockBuilding(stallConfig.id)}
          />
          {plainBuildings.map((building) => (
            <BuildingCard
              key={building.id}
              building={building}
              unlocked={buildings[building.id]}
              level={level}
              riel={riel}
              onUnlock={() => handleUnlockBuilding(building.id)}
            />
          ))}
          <WatCard
            wat={watConfig}
            unlocked={buildings[watConfig.id]}
            level={level}
            riel={riel}
            now={now}
            lastBlessingAt={watLastBlessingAt}
            onUnlock={() => handleUnlockBuilding(watConfig.id)}
            onClaim={handleClaimWat}
          />
        </View>

        <KhmerText variant="bodyBold" size={14} style={styles.sectionTitle}>
          រោងចក្រកែច្នៃ / Processing
        </KhmerText>
        <View style={styles.grid}>
          {STATIONS.map((station) => (
            <StationCard
              key={station.id}
              station={station}
              unlocked={buildings[station.id]}
              level={level}
              riel={riel}
              now={now}
              job={processing[station.id]}
              onUnlock={() => handleUnlockBuilding(station.id)}
              onOpenRecipes={() => setRecipeStation(station.id)}
              onCollect={() => handleCollect(station.id)}
              onSpeedUp={() => handleSpeedUp(station.id)}
            />
          ))}
        </View>
      </ScrollView>

      <ProcessModal
        visible={recipeStation !== null}
        recipes={recipeStation ? recipesForStation(recipeStation) : []}
        inventory={inventory}
        level={level}
        onSelect={handleSelectRecipe}
        onClose={() => setRecipeStation(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.cream,
  },
  header: {
    padding: 14,
  },
  sectionTitle: {
    paddingHorizontal: 14,
    marginTop: 6,
    marginBottom: 2,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 8,
  },
});
