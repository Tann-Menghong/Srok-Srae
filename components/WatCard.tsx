import React from "react";
import { StyleSheet, View } from "react-native";
import { KhmerText } from "./KhmerText";
import { PrimaryButton } from "./PrimaryButton";
import { colors } from "../theme/colors";
import { formatCountdown } from "../utils/time";
import { BuildingConfig, WAT_BLESSING_COOLDOWN_MS, WAT_BLESSING_GEMS, WAT_BLESSING_RIEL } from "../data";

interface Props {
  wat: BuildingConfig;
  unlocked: boolean;
  level: number;
  riel: number;
  now: number;
  lastBlessingAt: number | null;
  onUnlock: () => void;
  onClaim: () => void;
}

export function WatCard({
  wat,
  unlocked,
  level,
  riel,
  now,
  lastBlessingAt,
  onUnlock,
  onClaim,
}: Props) {
  const locked = wat.unlockLevel > level;
  const nextClaimAt = (lastBlessingAt ?? 0) + WAT_BLESSING_COOLDOWN_MS;
  const canClaim = unlocked && now >= nextClaimAt;

  return (
    <View style={styles.card}>
      <KhmerText size={32}>{wat.emoji}</KhmerText>
      <KhmerText variant="bodyBold" size={14}>
        {wat.nameKm} · {wat.nameEn}
      </KhmerText>

      {!unlocked ? (
        locked ? (
          <KhmerText size={11} color={colors.danger}>
            តម្រូវកម្រិត {wat.unlockLevel} / Lvl {wat.unlockLevel}
          </KhmerText>
        ) : (
          <PrimaryButton
            labelKm="សង់"
            labelEn={`Build ៛${wat.unlockCostRiel}`}
            onPress={onUnlock}
            disabled={riel < wat.unlockCostRiel}
            variant="gold"
          />
        )
      ) : canClaim ? (
        <PrimaryButton
          labelKm="ទទួលពរ"
          labelEn={`Claim +${WAT_BLESSING_RIEL}៛ +${WAT_BLESSING_GEMS}💎`}
          onPress={onClaim}
          variant="gold"
        />
      ) : (
        <KhmerText size={11} color={colors.locked}>
          ថ្ងៃក្រោយក្នុង {formatCountdown(nextClaimAt - now)}
        </KhmerText>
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
    gap: 6,
    padding: 10,
  },
});
