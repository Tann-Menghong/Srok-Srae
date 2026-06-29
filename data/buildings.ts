import { BuildingConfig } from "./types";

export const BUILDINGS: BuildingConfig[] = [
  {
    id: "market_stall",
    nameKm: "ផ្សារតូច",
    nameEn: "Roadside Stall",
    emoji: "🏪",
    descriptionKm: "កន្លែងលក់ដូរទំនិញ និងទទួលការបញ្ជាទិញ",
    descriptionEn: "Sell goods and take villager orders.",
    unlockCostRiel: 0,
    unlockLevel: 1,
    startUnlocked: true,
  },
  {
    id: "well",
    nameKm: "អណ្ដូងទឹក",
    nameEn: "Water Well",
    emoji: "🪣",
    descriptionKm: "ត្រូវការទឹកសម្រាប់ចិញ្ចឹមសត្វ",
    descriptionEn: "Provides water needed to raise animals.",
    unlockCostRiel: 100,
    unlockLevel: 1,
    startUnlocked: false,
  },
  {
    id: "rice_barn",
    nameKm: "ជង្រុងស្រូវ",
    nameEn: "Rice Barn",
    emoji: "🏬",
    descriptionKm: "បង្កើនទំហំផ្ទុកទំនិញក្នុងឃ្លាំង",
    descriptionEn: "Increases your goods storage capacity.",
    unlockCostRiel: 200,
    unlockLevel: 2,
    startUnlocked: false,
  },
  {
    id: "wat",
    nameKm: "វត្ត",
    nameEn: "Wat (Temple)",
    emoji: "🛕",
    descriptionKm: "ទទួលពរប្រចាំថ្ងៃ និងពិធីបុណ្យចូលឆ្នាំខ្មែរ",
    descriptionEn: "Claim a daily blessing and join New Year events.",
    unlockCostRiel: 500,
    unlockLevel: 6,
    startUnlocked: false,
  },
];

export const STORAGE_BASE_CAPACITY = 100;
export const RICE_BARN_CAPACITY_BONUS = 150;

export const WAT_BLESSING_COOLDOWN_MS = 24 * 60 * 60 * 1000;
export const WAT_BLESSING_RIEL = 100;
export const WAT_BLESSING_GEMS = 1;

export function getBuilding(buildingId: string): BuildingConfig {
  const building = BUILDINGS.find((b) => b.id === buildingId);
  if (!building) {
    throw new Error(`Unknown building id: ${buildingId}`);
  }
  return building;
}
