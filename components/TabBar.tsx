import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { KhmerText } from "./KhmerText";
import { colors } from "../theme/colors";

export type ScreenName = "field" | "animals" | "market" | "village";

interface TabDef {
  key: ScreenName;
  emoji: string;
  km: string;
  en: string;
}

const TABS: TabDef[] = [
  { key: "field", emoji: "🌾", km: "ស្រែ", en: "Field" },
  { key: "animals", emoji: "🐔", km: "សត្វ", en: "Animals" },
  { key: "market", emoji: "🏪", km: "ផ្សារ", en: "Market" },
  { key: "village", emoji: "🏡", km: "ភូមិ", en: "Village" },
];

interface Props {
  active: ScreenName;
  onChange: (screen: ScreenName) => void;
  badges?: Partial<Record<ScreenName, number>>;
}

export function TabBar({ active, onChange, badges }: Props) {
  return (
    <View style={styles.container}>
      {TABS.map((tab) => {
        const isActive = tab.key === active;
        const badge = badges?.[tab.key] ?? 0;
        return (
          <Pressable
            key={tab.key}
            onPress={() => onChange(tab.key)}
            style={styles.tab}
          >
            <View>
              <KhmerText size={22} style={{ opacity: isActive ? 1 : 0.5 }}>
                {tab.emoji}
              </KhmerText>
              {badge > 0 ? (
                <View style={styles.badge}>
                  <KhmerText size={9} color={colors.textLight}>
                    {badge > 9 ? "9+" : badge}
                  </KhmerText>
                </View>
              ) : null}
            </View>
            <KhmerText
              variant={isActive ? "bodyBold" : "body"}
              size={11}
              color={isActive ? colors.paddyGreenDark : colors.textDark}
            >
              {tab.km}
            </KhmerText>
            <KhmerText
              size={9}
              color={isActive ? colors.paddyGreenDark : colors.locked}
            >
              {tab.en}
            </KhmerText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: colors.cream,
    borderTopWidth: 2,
    borderTopColor: colors.border,
    paddingBottom: 6,
    paddingTop: 6,
  },
  tab: {
    flex: 1,
    alignItems: "center",
    gap: 2,
  },
  badge: {
    position: "absolute",
    top: -4,
    right: -10,
    backgroundColor: colors.danger,
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 2,
  },
});
