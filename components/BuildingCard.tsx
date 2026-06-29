import React from "react";
import { StyleSheet, View } from "react-native";
import { KhmerText } from "./KhmerText";
import { PrimaryButton } from "./PrimaryButton";
import { colors } from "../theme/colors";
import { BuildingConfig } from "../data";

interface Props {
  building: BuildingConfig;
  unlocked: boolean;
  level: number;
  riel: number;
  onUnlock: () => void;
}

export function BuildingCard({ building, unlocked, level, riel, onUnlock }: Props) {
  const locked = building.unlockLevel > level;

  return (
    <View style={styles.card}>
      <KhmerText size={32}>{building.emoji}</KhmerText>
      <KhmerText variant="bodyBold" size={14}>
        {building.nameKm} · {building.nameEn}
      </KhmerText>
      <KhmerText size={11} color={colors.locked} style={{ textAlign: "center" }}>
        {building.descriptionKm}
      </KhmerText>
      <KhmerText size={10} color={colors.locked} style={{ textAlign: "center" }}>
        {building.descriptionEn}
      </KhmerText>
      {unlocked ? (
        <View style={styles.builtPill}>
          <KhmerText size={12} variant="bodyBold" color={colors.success}>
            ✅ សង់រួច / Built
          </KhmerText>
        </View>
      ) : locked ? (
        <KhmerText size={11} color={colors.danger}>
          តម្រូវកម្រិត {building.unlockLevel} / Lvl {building.unlockLevel}
        </KhmerText>
      ) : (
        <PrimaryButton
          labelKm="សង់"
          labelEn={`Build ៛${building.unlockCostRiel}`}
          onPress={onUnlock}
          disabled={riel < building.unlockCostRiel}
          variant="gold"
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 150,
    minHeight: 170,
    backgroundColor: colors.cardBg,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    margin: 6,
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    padding: 10,
  },
  builtPill: {
    marginTop: 4,
  },
});
