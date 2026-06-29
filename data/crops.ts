import { CropConfig } from "./types";

// Grow times are tuned short for a snappy mobile session; bump these up
// once real pacing/balancing passes happen.
export const CROPS: CropConfig[] = [
  {
    id: "morning_glory",
    nameKm: "ត្រកួន",
    nameEn: "Morning Glory",
    emoji: "🥬",
    kind: "field",
    seedCostRiel: 3,
    growSeconds: 15,
    goodId: "morning_glory",
    yieldMin: 1,
    yieldMax: 3,
    xpReward: 2,
    unlockLevel: 1,
  },
  {
    id: "rice",
    nameKm: "ស្រូវ",
    nameEn: "Rice",
    emoji: "🌾",
    kind: "field",
    seedCostRiel: 5,
    growSeconds: 45,
    goodId: "rice",
    yieldMin: 2,
    yieldMax: 4,
    xpReward: 4,
    unlockLevel: 1,
  },
  {
    id: "corn",
    nameKm: "ពោត",
    nameEn: "Corn",
    emoji: "🌽",
    kind: "field",
    seedCostRiel: 6,
    growSeconds: 60,
    goodId: "corn",
    yieldMin: 2,
    yieldMax: 4,
    xpReward: 5,
    unlockLevel: 1,
  },
  {
    id: "lemongrass",
    nameKm: "គ្រៃ",
    nameEn: "Lemongrass",
    emoji: "🌿",
    kind: "field",
    seedCostRiel: 8,
    growSeconds: 90,
    goodId: "lemongrass",
    yieldMin: 1,
    yieldMax: 3,
    xpReward: 7,
    unlockLevel: 2,
  },
  {
    id: "mango",
    nameKm: "ស្វាយ",
    nameEn: "Mango",
    emoji: "🥭",
    kind: "tree",
    seedCostRiel: 40,
    growSeconds: 180,
    regrowSeconds: 90,
    goodId: "mango",
    yieldMin: 2,
    yieldMax: 4,
    xpReward: 10,
    unlockLevel: 3,
  },
  {
    id: "palm",
    nameKm: "ដើមត្នោត",
    nameEn: "Palm Sugar Tree",
    emoji: "🌴",
    kind: "tree",
    seedCostRiel: 50,
    growSeconds: 200,
    regrowSeconds: 100,
    goodId: "palm_juice",
    yieldMin: 2,
    yieldMax: 3,
    xpReward: 12,
    unlockLevel: 4,
  },
  {
    id: "jackfruit",
    nameKm: "ខ្នុរ",
    nameEn: "Jackfruit",
    emoji: "🍈",
    kind: "tree",
    seedCostRiel: 60,
    growSeconds: 240,
    regrowSeconds: 120,
    goodId: "jackfruit",
    yieldMin: 1,
    yieldMax: 3,
    xpReward: 15,
    unlockLevel: 5,
  },
];

export function getCrop(cropId: string): CropConfig {
  const crop = CROPS.find((c) => c.id === cropId);
  if (!crop) {
    throw new Error(`Unknown crop id: ${cropId}`);
  }
  return crop;
}

export function cropsForLevel(level: number): CropConfig[] {
  return CROPS.filter((c) => c.unlockLevel <= level);
}
