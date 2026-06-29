import React from "react";
import { FlatList, Modal, Pressable, StyleSheet, View } from "react-native";
import { KhmerText } from "./KhmerText";
import { PrimaryButton } from "./PrimaryButton";
import { colors } from "../theme/colors";
import { ProcessingRecipe, getGood } from "../data";

interface Props {
  visible: boolean;
  recipes: ProcessingRecipe[];
  inventory: Record<string, number>;
  level: number;
  onSelect: (recipeId: string) => void;
  onClose: () => void;
}

export function ProcessModal({
  visible,
  recipes,
  inventory,
  level,
  onSelect,
  onClose,
}: Props) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable style={styles.sheet} onPress={(e) => e.stopPropagation()}>
          <KhmerText variant="display" size={18} color={colors.woodBrown}>
            ជ្រើសរើសរូបមន្ត
          </KhmerText>
          <KhmerText size={12} color={colors.locked}>
            Choose what to make
          </KhmerText>
          <FlatList
            data={recipes}
            keyExtractor={(item) => item.id}
            style={{ marginTop: 10 }}
            renderItem={({ item }) => {
              const inputGood = getGood(item.inputGoodId);
              const outputGood = getGood(item.outputGoodId);
              const locked = item.unlockLevel > level;
              const have = inventory[item.inputGoodId] ?? 0;
              const enough = have >= item.inputAmount;
              return (
                <Pressable
                  disabled={locked || !enough}
                  onPress={() => onSelect(item.id)}
                  style={[styles.row, (locked || !enough) && styles.rowDisabled]}
                >
                  <KhmerText size={26}>{inputGood.emoji}</KhmerText>
                  <KhmerText size={16}>→</KhmerText>
                  <KhmerText size={26}>{outputGood.emoji}</KhmerText>
                  <View style={{ flex: 1 }}>
                    <KhmerText variant="bodyBold" size={14}>
                      {item.nameKm} · {item.nameEn}
                    </KhmerText>
                    <KhmerText size={11} color={colors.locked}>
                      {locked
                        ? `តម្រូវកម្រិត ${item.unlockLevel} / Requires level ${item.unlockLevel}`
                        : `${inputGood.nameEn} ${have}/${item.inputAmount} · ${item.timeSeconds}s`}
                    </KhmerText>
                  </View>
                </Pressable>
              );
            }}
          />
          <PrimaryButton
            labelKm="បិទ"
            labelEn="Close"
            onPress={onClose}
            variant="secondary"
            style={{ marginTop: 12 }}
          />
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: "flex-end",
  },
  sheet: {
    backgroundColor: colors.cardBg,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 18,
    maxHeight: "75%",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  rowDisabled: {
    opacity: 0.4,
  },
});
