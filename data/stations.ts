import { ProcessingRecipe, StationConfig } from "./types";

export const STATIONS: StationConfig[] = [
  {
    id: "rice_mill",
    nameKm: "កំពង់កិនស្រូវ",
    nameEn: "Rice Mill",
    emoji: "🏚️",
    buildCostRiel: 150,
    unlockLevel: 2,
  },
  {
    id: "sugar_press",
    nameKm: "ឡចេងស្ករត្នោត",
    nameEn: "Sugar Press",
    emoji: "🏭",
    buildCostRiel: 250,
    unlockLevel: 4,
  },
];

export const RECIPES: ProcessingRecipe[] = [
  {
    id: "rice_to_noodles",
    stationId: "rice_mill",
    nameKm: "នំបញ្ចុក",
    nameEn: "Rice Noodles",
    inputGoodId: "rice",
    inputAmount: 3,
    outputGoodId: "rice_noodles",
    outputAmount: 1,
    timeSeconds: 50,
    unlockLevel: 2,
  },
  {
    id: "juice_to_sugar",
    stationId: "sugar_press",
    nameKm: "ស្ករត្នោត",
    nameEn: "Palm Sugar",
    inputGoodId: "palm_juice",
    inputAmount: 3,
    outputGoodId: "palm_sugar",
    outputAmount: 1,
    timeSeconds: 60,
    unlockLevel: 4,
  },
];

export function getStation(stationId: string): StationConfig {
  const station = STATIONS.find((s) => s.id === stationId);
  if (!station) {
    throw new Error(`Unknown station id: ${stationId}`);
  }
  return station;
}

export function recipesForStation(stationId: string): ProcessingRecipe[] {
  return RECIPES.filter((r) => r.stationId === stationId);
}

export function getRecipe(recipeId: string): ProcessingRecipe {
  const recipe = RECIPES.find((r) => r.id === recipeId);
  if (!recipe) {
    throw new Error(`Unknown recipe id: ${recipeId}`);
  }
  return recipe;
}
