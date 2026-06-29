import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { KhmerText } from "./KhmerText";
import { ProgressBar } from "./ProgressBar";
import { colors } from "../theme/colors";
import { formatCountdown } from "../utils/time";
import { getCrop } from "../data";
import { PlotState } from "../store/gameStore";

interface Props {
  plot: PlotState;
  now: number;
  onPressEmpty: () => void;
  onPressGrowing: () => void;
  onPressReady: () => void;
}

export function PlotTile({
  plot,
  now,
  onPressEmpty,
  onPressGrowing,
  onPressReady,
}: Props) {
  if (plot.cropId === null) {
    return (
      <Pressable onPress={onPressEmpty} style={[styles.tile, styles.empty]}>
        <KhmerText size={26}>🟫</KhmerText>
        <KhmerText size={10} color={colors.textLight}>
          ដាំ / Plant
        </KhmerText>
      </Pressable>
    );
  }

  const crop = getCrop(plot.cropId);
  const isReady = plot.readyAt !== null && plot.readyAt <= now;

  if (isReady) {
    return (
      <Pressable onPress={onPressReady} style={[styles.tile, styles.ready]}>
        <KhmerText size={30}>{crop.emoji}</KhmerText>
        <KhmerText size={14}>✨</KhmerText>
        <KhmerText size={10} variant="bodyBold" color={colors.paddyGreenDark}>
          ច្រូតកាត់ / Harvest
        </KhmerText>
      </Pressable>
    );
  }

  const remainingMs = plot.readyAt ? plot.readyAt - now : 0;
  const totalMs =
    plot.plantedAt && plot.readyAt ? plot.readyAt - plot.plantedAt : 1;
  const progress = totalMs > 0 ? 1 - remainingMs / totalMs : 0;

  return (
    <Pressable onPress={onPressGrowing} style={[styles.tile, styles.growing]}>
      <KhmerText size={26} style={{ opacity: 0.7 }}>
        {crop.emoji}
      </KhmerText>
      <View style={styles.progressWrap}>
        <ProgressBar progress={progress} color={colors.paddyGreen} height={5} />
      </View>
      <KhmerText size={10} color={colors.textLight}>
        {formatCountdown(remainingMs)}
      </KhmerText>
    </Pressable>
  );
}

const SIZE = 76;

const styles = StyleSheet.create({
  tile: {
    width: SIZE,
    height: SIZE,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    margin: 4,
    gap: 2,
  },
  empty: {
    backgroundColor: "#A9744F",
    borderWidth: 2,
    borderColor: "#7E5532",
    borderStyle: "dashed",
  },
  growing: {
    backgroundColor: colors.paddyGreenDark,
    padding: 6,
  },
  ready: {
    backgroundColor: colors.sugarGoldLight,
    borderWidth: 2,
    borderColor: colors.sugarGold,
  },
  progressWrap: {
    width: "85%",
  },
});
