import React, { useState } from "react";
import { Alert, FlatList, Pressable, StyleSheet, View } from "react-native";
import { useGameStore } from "../store/gameStore";
import { KhmerText } from "../components/KhmerText";
import { SellGoodRow } from "../components/SellGoodRow";
import { OrderCard } from "../components/OrderCard";
import { colors } from "../theme/colors";
import { GOODS } from "../data";

type Tab = "stall" | "orders";

export function MarketScreen() {
  const [tab, setTab] = useState<Tab>("stall");
  const inventory = useGameStore((s) => s.inventory);
  const orders = useGameStore((s) => s.orders);
  const sellGood = useGameStore((s) => s.sellGood);
  const fulfillOrder = useGameStore((s) => s.fulfillOrder);

  const ownedGoods = Object.entries(inventory)
    .filter(([, count]) => count > 0)
    .map(([goodId, count]) => ({ good: GOODS[goodId], count }))
    .filter((entry) => entry.good !== undefined);

  function handleSell(goodId: string, amount: number) {
    const result = sellGood(goodId, amount);
    if (result.ok && result.message) {
      Alert.alert("ប្រគល់ការទិញ", result.message);
    } else if (!result.ok) {
      Alert.alert("មិនអាចលក់បាន", result.reason);
    }
  }

  function handleFulfill(orderId: string) {
    const result = fulfillOrder(orderId);
    if (result.ok && result.message) {
      Alert.alert("ដឹកជញ្ជូនជោគជ័យ", result.message);
    } else if (!result.ok) {
      Alert.alert("មិនអាចបញ្ជូនបាន", result.reason);
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <KhmerText variant="display" size={20} color={colors.clayDark}>
          ផ្សារ
        </KhmerText>
        <KhmerText size={12} color={colors.locked}>
          Market — sell your goods or fill villager orders
        </KhmerText>
      </View>

      <View style={styles.tabRow}>
        <Pressable
          onPress={() => setTab("stall")}
          style={[styles.tabBtn, tab === "stall" && styles.tabBtnActive]}
        >
          <KhmerText variant="bodyBold" size={13}>
            🏪 ផ្សារតូច / Stall
          </KhmerText>
        </Pressable>
        <Pressable
          onPress={() => setTab("orders")}
          style={[styles.tabBtn, tab === "orders" && styles.tabBtnActive]}
        >
          <KhmerText variant="bodyBold" size={13}>
            🛶 ការបញ្ជាទិញ / Orders ({orders.length})
          </KhmerText>
        </Pressable>
      </View>

      {tab === "stall" ? (
        <FlatList
          contentContainerStyle={styles.listContent}
          data={ownedGoods}
          keyExtractor={(item) => item.good.id}
          renderItem={({ item }) => (
            <SellGoodRow
              good={item.good}
              count={item.count}
              onSell={(amount) => handleSell(item.good.id, amount)}
            />
          )}
          ListEmptyComponent={
            <KhmerText size={13} color={colors.locked} style={{ textAlign: "center", marginTop: 30 }}>
              ឃ្លាំងទទេ — ច្រូតកាត់ដំណាំសិន!{"\n"}Storage is empty — harvest something first!
            </KhmerText>
          }
        />
      ) : (
        <FlatList
          contentContainerStyle={styles.listContent}
          data={orders}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <OrderCard
              order={item}
              inventory={inventory}
              onFulfill={() => handleFulfill(item.id)}
            />
          )}
        />
      )}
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
  tabRow: {
    flexDirection: "row",
    paddingHorizontal: 12,
    gap: 8,
    marginBottom: 8,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
    backgroundColor: colors.cardBg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  tabBtnActive: {
    backgroundColor: colors.sugarGoldLight,
    borderColor: colors.sugarGold,
  },
  listContent: {
    paddingHorizontal: 14,
    paddingBottom: 20,
  },
});
