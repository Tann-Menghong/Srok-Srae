import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { KhmerText } from "./KhmerText";
import { PrimaryButton } from "./PrimaryButton";
import { ProgressBar } from "./ProgressBar";
import { colors } from "../theme/colors";
import { formatCountdown } from "../utils/time";
import { getAnimal, getGood } from "../data";
import { PenState } from "../store/gameStore";

interface Props {
  pen: PenState;
  now: number;
  feedGoodCount: number;
  onPressEmpty: () => void;
  onFeed: () => void;
  onCollect: () => void;
}

export function AnimalPenCard({
  pen,
  now,
  feedGoodCount,
  onPressEmpty,
  onFeed,
  onCollect,
}: Props) {
  if (pen.animalId === null) {
    return (
      <Pressable onPress={onPressEmpty} style={[styles.card, styles.empty]}>
        <KhmerText size={30}>➕</KhmerText>
        <KhmerText size={11} color={colors.textLight}>
          ទិញសត្វ / Buy animal
        </KhmerText>
      </Pressable>
    );
  }

  const animal = getAnimal(pen.animalId);
  const isReady = pen.readyAt !== null && pen.readyAt <= now;
  const isFeeding = pen.readyAt !== null && !isReady;

  return (
    <View style={[styles.card, styles.occupied]}>
      <KhmerText size={34}>{animal.emoji}</KhmerText>
      <KhmerText variant="bodyBold" size={12}>
        {animal.nameKm}
      </KhmerText>

      {isReady ? (
        <PrimaryButton labelKm="ប្រមូល" labelEn="Collect" onPress={onCollect} variant="gold" />
      ) : isFeeding ? (
        <View style={{ width: "100%", alignItems: "center", gap: 2 }}>
          <ProgressBar
            progress={
              pen.feedStartedAt && pen.readyAt
                ? 1 - (pen.readyAt - now) / (pen.readyAt - pen.feedStartedAt)
                : 0
            }
            color={colors.clay}
            height={5}
          />
          <KhmerText size={10} color={colors.locked}>
            {formatCountdown((pen.readyAt ?? now) - now)}
          </KhmerText>
        </View>
      ) : (
        <PrimaryButton
          labelKm="ចំណី"
          labelEn={`Feed ${animal.feedAmount} ${getGood(animal.feedGoodId).nameEn}`}
          onPress={onFeed}
          disabled={feedGoodCount < animal.feedAmount}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 120,
    minHeight: 130,
    borderRadius: 14,
    margin: 6,
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    padding: 8,
  },
  empty: {
    backgroundColor: colors.woodBrownLight,
    borderWidth: 2,
    borderColor: colors.woodBrown,
    borderStyle: "dashed",
  },
  occupied: {
    backgroundColor: colors.cardBg,
    borderWidth: 1,
    borderColor: colors.border,
  },
});
