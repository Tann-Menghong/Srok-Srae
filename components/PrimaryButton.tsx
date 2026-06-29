import React from "react";
import { Pressable, StyleSheet, ViewStyle } from "react-native";
import { KhmerText } from "./KhmerText";
import { colors } from "../theme/colors";

interface Props {
  labelKm: string;
  labelEn?: string;
  onPress: () => void;
  disabled?: boolean;
  variant?: "primary" | "secondary" | "danger" | "gold";
  style?: ViewStyle;
}

export function PrimaryButton({
  labelKm,
  labelEn,
  onPress,
  disabled,
  variant = "primary",
  style,
}: Props) {
  const bg = disabled
    ? colors.locked
    : variant === "primary"
    ? colors.paddyGreen
    : variant === "danger"
    ? colors.danger
    : variant === "gold"
    ? colors.sugarGold
    : colors.clay;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: bg, opacity: pressed ? 0.8 : 1 },
        style,
      ]}
    >
      <KhmerText variant="bodyBold" color={colors.textLight} size={15}>
        {labelKm}
      </KhmerText>
      {labelEn ? (
        <KhmerText variant="body" color={colors.textLight} size={11}>
          {labelEn}
        </KhmerText>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    minWidth: 90,
  },
});
