import React from "react";
import { StyleSheet, View } from "react-native";
import { useGameStore } from "../store/gameStore";
import { KhmerText } from "./KhmerText";
import { ProgressBar } from "./ProgressBar";
import { colors } from "../theme/colors";
import { xpProgress } from "../data";

export function TopBar() {
  const riel = useGameStore((s) => s.riel);
  const gems = useGameStore((s) => s.gems);
  const xp = useGameStore((s) => s.xp);
  const { level, xpIntoLevel, xpForNextLevel } = xpProgress(xp);

  return (
    <View style={styles.container}>
      <View style={styles.levelBlock}>
        <View style={styles.levelBadge}>
          <KhmerText variant="bodyBold" color={colors.textLight} size={13}>
            {level}
          </KhmerText>
        </View>
        <View style={styles.xpBarWrap}>
          <ProgressBar
            progress={xpForNextLevel > 0 ? xpIntoLevel / xpForNextLevel : 1}
            color={colors.skyBlue}
            height={6}
          />
        </View>
      </View>
      <View style={styles.currencyRow}>
        <View style={styles.pill}>
          <KhmerText variant="bodyBold" size={13}>
            ៛ {riel.toLocaleString()}
          </KhmerText>
        </View>
        <View style={[styles.pill, { backgroundColor: colors.sugarGoldLight }]}>
          <KhmerText variant="bodyBold" size={13}>
            💎 {gems.toLocaleString()}
          </KhmerText>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: colors.cream,
    borderBottomWidth: 2,
    borderBottomColor: colors.border,
    gap: 10,
  },
  levelBlock: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flex: 1,
  },
  levelBadge: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.paddyGreenDark,
    alignItems: "center",
    justifyContent: "center",
  },
  xpBarWrap: {
    flex: 1,
  },
  currencyRow: {
    flexDirection: "row",
    gap: 6,
  },
  pill: {
    backgroundColor: colors.cardBg,
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: colors.border,
  },
});
