import { AnimalConfig } from "./types";

export const ANIMALS: AnimalConfig[] = [
  {
    id: "chicken",
    nameKm: "មាន់",
    nameEn: "Chicken",
    emoji: "🐔",
    buyCostRiel: 50,
    feedGoodId: "corn",
    feedAmount: 1,
    produceSeconds: 30,
    produceGoodId: "chicken_egg",
    produceYieldMin: 1,
    produceYieldMax: 2,
    xpReward: 3,
    unlockLevel: 1,
  },
  {
    id: "duck",
    nameKm: "ទា",
    nameEn: "Duck",
    emoji: "🦆",
    buyCostRiel: 80,
    feedGoodId: "corn",
    feedAmount: 1,
    produceSeconds: 45,
    produceGoodId: "duck_egg",
    produceYieldMin: 1,
    produceYieldMax: 2,
    xpReward: 4,
    unlockLevel: 2,
  },
  {
    id: "pig",
    nameKm: "ជ្រូក",
    nameEn: "Pig",
    emoji: "🐖",
    buyCostRiel: 200,
    feedGoodId: "corn",
    feedAmount: 2,
    produceSeconds: 90,
    produceGoodId: "piglet",
    produceYieldMin: 1,
    produceYieldMax: 1,
    xpReward: 10,
    unlockLevel: 3,
  },
  {
    id: "buffalo",
    nameKm: "ក្របី",
    nameEn: "Water Buffalo",
    emoji: "🐃",
    buyCostRiel: 300,
    feedGoodId: "morning_glory",
    feedAmount: 2,
    produceSeconds: 120,
    produceGoodId: "buffalo_milk",
    produceYieldMin: 1,
    produceYieldMax: 2,
    xpReward: 14,
    unlockLevel: 4,
  },
];

export function getAnimal(animalId: string): AnimalConfig {
  const animal = ANIMALS.find((a) => a.id === animalId);
  if (!animal) {
    throw new Error(`Unknown animal id: ${animalId}`);
  }
  return animal;
}

export function animalsForLevel(level: number): AnimalConfig[] {
  return ANIMALS.filter((a) => a.unlockLevel <= level);
}
