import React from "react";
import { StyleSheet, View } from "react-native";
import { KhmerText } from "./KhmerText";
import { PrimaryButton } from "./PrimaryButton";
import { ProgressBar } from "./ProgressBar";
import { colors } from "../theme/colors";
import { formatCountdown } from "../utils/time";
import { StationConfig, getRecipe } from "../data";
import { ProcessingJob } from "../store/gameStore";

interface Props {
  station: StationConfig;
  unlocked: boolean;
  level: number;
  riel: number;
  now: number;
  job: ProcessingJob | null | undefined;
  onUnlock: () => void;
  onOpenRecipes: () => void;
  onCollect: () => void;
  onSpeedUp: () => void;
}

export function StationCard({
  station,
  unlocked,
  level,
  riel,
  now,
  job,
  onUnlock,
  onOpenRecipes,
  onCollect,
  onSpeedUp,
}: Props) {
  const locked = station.unlockLevel > level;

  return (
    <View style={styles.card}>
      <KhmerText size={32}>{station.emoji}</KhmerText>
      <KhmerText variant="bodyBold" size={14}>
        {station.nameKm} · {station.nameEn}
      </KhmerText>

      {!unlocked ? (
        locked ? (
          <KhmerText size={11} color={colors.danger}>
            តម្រូវកម្រិត {station.unlockLevel} / Lvl {station.unlockLevel}
          </KhmerText>
        ) : (
          <PrimaryButton
            labelKm="សង់"
            labelEn={`Build ៛${station.buildCostRiel}`}
            onPress={onUnlock}
            disabled={riel < station.buildCostRiel}
            variant="gold"
          />
        )
      ) : !job ? (
        <PrimaryButton labelKm="កែច្នៃ" labelEn="Process" onPress={onOpenRecipes} />
      ) : job.readyAt <= now ? (
        <PrimaryButton labelKm="ប្រមូល" labelEn="Collect" onPress={onCollect} variant="gold" />
      ) : (
        <View style={{ width: "100%", alignItems: "center", gap: 4 }}>
          <KhmerText size={11} color={colors.locked}>
            {getRecipe(job.recipeId).nameKm}
          </KhmerText>
          <ProgressBar
            progress={1 - (job.readyAt - now) / (job.readyAt - job.startedAt)}
            color={colors.woodBrown}
            height={5}
          />
          <KhmerText size={10} color={colors.locked}>
            {formatCountdown(job.readyAt - now)}
          </KhmerText>
          <PrimaryButton
            labelKm="បង្កើនល្បឿន 💎"
            labelEn="Speed up"
            onPress={onSpeedUp}
            variant="secondary"
            style={{ paddingVertical: 6 }}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 160,
    minHeight: 180,
    backgroundColor: colors.cardBg,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    margin: 6,
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    padding: 10,
  },
});
