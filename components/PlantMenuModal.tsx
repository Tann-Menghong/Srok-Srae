import React from "react";
import { FlatList, Modal, Pressable, StyleSheet, View } from "react-native";
import { KhmerText } from "./KhmerText";
import { PrimaryButton } from "./PrimaryButton";
import { colors } from "../theme/colors";
import { CropConfig } from "../data";

interface Props {
  visible: boolean;
  crops: CropConfig[];
  riel: number;
  level: number;
  onSelect: (cropId: string) => void;
  onClose: () => void;
}

export function PlantMenuModal({
  visible,
  crops,
  riel,
  level,
  onSelect,
  onClose,
}: Props) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable style={styles.sheet} onPress={(e) => e.stopPropagation()}>
          <KhmerText variant="display" size={18} color={colors.paddyGreenDark}>
            ជ្រើសរើសដំណាំ
          </KhmerText>
          <KhmerText size={12} color={colors.locked}>
            Choose a crop to plant
          </KhmerText>
          <FlatList
            data={crops}
            keyExtractor={(item) => item.id}
            style={{ marginTop: 10 }}
            renderItem={({ item }) => {
              const locked = item.unlockLevel > level;
              const affordable = riel >= item.seedCostRiel;
              return (
                <Pressable
                  disabled={locked || !affordable}
                  onPress={() => onSelect(item.id)}
                  style={[
                    styles.row,
                    (locked || !affordable) && styles.rowDisabled,
                  ]}
                >
                  <KhmerText size={28}>{item.emoji}</KhmerText>
                  <View style={{ flex: 1 }}>
                    <KhmerText variant="bodyBold" size={14}>
                      {item.nameKm} · {item.nameEn}
                    </KhmerText>
                    <KhmerText size={11} color={colors.locked}>
                      {locked
                        ? `តម្រូវកម្រិត ${item.unlockLevel} / Requires level ${item.unlockLevel}`
                        : `${item.growSeconds}s · ៛${item.seedCostRiel}`}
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
    gap: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  rowDisabled: {
    opacity: 0.4,
  },
});
