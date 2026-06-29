import React from "react";
import { StyleSheet, View } from "react-native";
import { KhmerText } from "./KhmerText";
import { PrimaryButton } from "./PrimaryButton";
import { colors } from "../theme/colors";
import { getGood } from "../data";
import { NpcOrder } from "../data/npcOrders";

interface Props {
  order: NpcOrder;
  inventory: Record<string, number>;
  onFulfill: () => void;
}

export function OrderCard({ order, inventory, onFulfill }: Props) {
  const canFulfill = order.lines.every(
    (line) => (inventory[line.goodId] ?? 0) >= line.amount
  );

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <KhmerText size={26}>{order.emoji}</KhmerText>
        <View style={{ flex: 1 }}>
          <KhmerText variant="bodyBold" size={14}>
            {order.npcNameKm} · {order.npcNameEn}
          </KhmerText>
          <KhmerText size={11} color={colors.locked}>
            ត្រូវការ / Wants:
          </KhmerText>
        </View>
      </View>
      <View style={styles.linesWrap}>
        {order.lines.map((line) => {
          const good = getGood(line.goodId);
          const have = inventory[line.goodId] ?? 0;
          const ok = have >= line.amount;
          return (
            <View key={line.goodId} style={styles.lineChip}>
              <KhmerText size={16}>{good.emoji}</KhmerText>
              <KhmerText
                size={12}
                variant="bodyBold"
                color={ok ? colors.success : colors.danger}
              >
                {have}/{line.amount}
              </KhmerText>
            </View>
          );
        })}
      </View>
      <View style={styles.footer}>
        <KhmerText size={12} color={colors.clayDark}>
          រង្វាន់ / Reward: ៛{order.rewardRiel}
          {order.rewardGems > 0 ? ` +💎${order.rewardGems}` : ""}
        </KhmerText>
        <PrimaryButton
          labelKm="ដឹកជញ្ជូន"
          labelEn="Deliver"
          onPress={onFulfill}
          disabled={!canFulfill}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.cardBg,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
    marginBottom: 10,
    gap: 8,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  linesWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  lineChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: colors.cream,
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
});
