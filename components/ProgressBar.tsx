import React from "react";
import { StyleSheet, View } from "react-native";
import { colors } from "../theme/colors";

interface Props {
  progress: number; // 0..1
  color?: string;
  height?: number;
}

export function ProgressBar({ progress, color = colors.sugarGold, height = 8 }: Props) {
  const clamped = Math.max(0, Math.min(1, progress));
  return (
    <View style={[styles.track, { height, borderRadius: height / 2 }]}>
      <View
        style={[
          styles.fill,
          {
            width: `${clamped * 100}%`,
            backgroundColor: color,
            borderRadius: height / 2,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    width: "100%",
    backgroundColor: "rgba(0,0,0,0.12)",
    overflow: "hidden",
  },
  fill: {
    height: "100%",
  },
});
