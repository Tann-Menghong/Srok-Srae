import React from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { colors } from "../theme/colors";
import { Text } from "react-native";

export function LoadingScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>ស្រុកស្រែ</Text>
      <Text style={styles.subtitle}>Srok Srae</Text>
      <ActivityIndicator size="large" color={colors.sugarGold} style={{ marginTop: 20 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.paddyGreenDark,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 36,
    color: colors.sugarGoldLight,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 16,
    color: colors.cream,
    marginTop: 4,
  },
});
