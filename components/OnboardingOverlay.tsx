import React, { useEffect, useRef } from "react";
import { StyleSheet, View } from "react-native";
import { KhmerText } from "./KhmerText";
import { PrimaryButton } from "./PrimaryButton";
import { colors } from "../theme/colors";
import { useGameStore } from "../store/gameStore";
import { ScreenName } from "./TabBar";

interface Props {
  onNavigate: (screen: ScreenName) => void;
}

interface StepContent {
  titleKm: string;
  titleEn: string;
  bodyKm: string;
  bodyEn: string;
}

const STEPS: StepContent[] = [
  {
    titleKm: "សូមស្វាគមន៍មកកាន់ស្រុកស្រែ!",
    titleEn: "Welcome to Srok Srae!",
    bodyKm: "តោះមកដាំស្រែ ចំការ និងកសាងភូមិរបស់អ្នក។ ដំបូងសូមដាំដំណាំមួយ។",
    bodyEn: "Let's grow your farm and village. First, plant a crop in your field.",
  },
  {
    titleKm: "ដាំដំណាំ",
    titleEn: "Plant a Crop",
    bodyKm: "ចុចលើដីទទេមួយ ហើយជ្រើសរើសគ្រាប់ពូជ។",
    bodyEn: "Tap an empty plot and choose a seed to plant.",
  },
  {
    titleKm: "ប្រមូលផល",
    titleEn: "Harvest It",
    bodyKm: "រង់ចាំឱ្យដំណាំទុំ រួចចុចលើដីដើម្បីប្រមូលផល។",
    bodyEn: "Wait for it to ripen, then tap the plot to harvest.",
  },
  {
    titleKm: "លក់នៅផ្សារ",
    titleEn: "Sell at the Market",
    bodyKm: "ចុចលើផ្ទាំង ផ្សារ ខាងក្រោម រួចលក់ផលដែលអ្នកប្រមូលបាន។",
    bodyEn: "Go to the Market tab and sell what you harvested.",
  },
  {
    titleKm: "អបអរសាទរ!",
    titleEn: "Congratulations!",
    bodyKm: "អ្នកបានរៀនមូលដ្ឋានគ្រឹះហើយ។ សូមបន្តកសាងស្រុកស្រែរបស់អ្នក!",
    bodyEn: "You've learned the basics. Keep building your village!",
  },
];

export function OnboardingOverlay({ onNavigate }: Props) {
  const tutorial = useGameStore((s) => s.tutorial);
  const plots = useGameStore((s) => s.plots);
  const inventory = useGameStore((s) => s.inventory);
  const riel = useGameStore((s) => s.riel);
  const setTutorialStep = useGameStore((s) => s.setTutorialStep);
  const completeTutorial = useGameStore((s) => s.completeTutorial);

  const sellBaselineRiel = useRef<number | null>(null);

  useEffect(() => {
    if (tutorial.done || tutorial.stepIndex !== 1) return;
    if (plots.some((p) => p.cropId !== null)) {
      setTutorialStep(2);
    }
  }, [plots, tutorial.done, tutorial.stepIndex, setTutorialStep]);

  useEffect(() => {
    if (tutorial.done || tutorial.stepIndex !== 2) return;
    if (Object.values(inventory).some((n) => n > 0)) {
      setTutorialStep(3);
    }
  }, [inventory, tutorial.done, tutorial.stepIndex, setTutorialStep]);

  useEffect(() => {
    if (tutorial.stepIndex === 3 && sellBaselineRiel.current === null) {
      sellBaselineRiel.current = riel;
    }
  }, [tutorial.stepIndex, riel]);

  useEffect(() => {
    if (tutorial.done || tutorial.stepIndex !== 3) return;
    if (sellBaselineRiel.current !== null && riel > sellBaselineRiel.current) {
      setTutorialStep(4);
    }
  }, [riel, tutorial.done, tutorial.stepIndex, setTutorialStep]);

  if (tutorial.done) return null;

  const stepIndex = Math.min(tutorial.stepIndex, STEPS.length - 1);
  const step = STEPS[stepIndex];
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === STEPS.length - 1;

  function handlePrimary() {
    if (isFirst) {
      onNavigate("field");
      setTutorialStep(1);
    } else if (stepIndex === 3) {
      onNavigate("market");
    } else if (isLast) {
      completeTutorial();
    }
  }

  return (
    <View style={styles.wrapper} pointerEvents="box-none">
      <View style={styles.card}>
        <KhmerText variant="bodyBold" size={16} color={colors.woodBrown}>
          {step.titleKm} · {step.titleEn}
        </KhmerText>
        <KhmerText size={13} style={styles.body}>
          {step.bodyKm}
        </KhmerText>
        <KhmerText size={11} color={colors.locked} style={styles.body}>
          {step.bodyEn}
        </KhmerText>
        <View style={styles.actions}>
          {!isLast && (
            <PrimaryButton
              labelKm="រំលង"
              labelEn="Skip"
              onPress={completeTutorial}
              variant="secondary"
            />
          )}
          {(isFirst || stepIndex === 3 || isLast) && (
            <PrimaryButton
              labelKm={isLast ? "យល់ព្រម" : isFirst ? "ចាប់ផ្តើម" : "ទៅផ្សារ"}
              labelEn={isLast ? "Got it!" : isFirst ? "Let's go" : "Go to Market"}
              onPress={handlePrimary}
              variant="gold"
            />
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: "center",
    justifyContent: "flex-end",
    paddingBottom: 84,
    paddingHorizontal: 16,
  },
  card: {
    width: "100%",
    backgroundColor: colors.cardBg,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 6,
  },
  body: {
    marginTop: 2,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 8,
    marginTop: 10,
  },
});
