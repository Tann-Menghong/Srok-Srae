import React from "react";
import { StyleSheet, View } from "react-native";
import { KhmerText } from "./KhmerText";
import { PrimaryButton } from "./PrimaryButton";
import { colors } from "../theme/colors";
import { Good } from "../data";

interface Props {
  good: Good;
  count: number;
  onSell: (amount: number) => void;
}

export function SellGoodRow({ good, count, onSell }: Props) {
  return (
    <View style={styles.row}>
      <KhmerText size={26}>{good.emoji}</KhmerText>
      <View style={{ flex: 1 }}>
        <KhmerText variant="bodyBold" size={14}>
          {good.nameKm} · {good.nameEn}
        </KhmerText>
        <KhmerText size={11} color={colors.locked}>
          ចំនួន {count} · ៛{good.basePriceRiel}/មួយ
        </KhmerText>
      </View>
      <PrimaryButton
        labelKm="លក់ 1"
        labelEn="Sell 1"
        onPress={() => onSell(1)}
        disabled={count < 1}
        style={styles.smallBtn}
      />
      <PrimaryButton
        labelKm="លក់ទាំងអស់"
        labelEn="Sell All"
        onPress={() => onSell(count)}
        disabled={count < 1}
        variant="gold"
        style={styles.smallBtn}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  smallBtn: {
    minWidth: 0,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
});
