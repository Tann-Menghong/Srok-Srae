import { Good } from "./types";

// Raw crop goods, animal produce, and processed products.
// Real art: swap `emoji` for sprite keys once /assets/art lands.
export const GOODS: Record<string, Good> = {
  // --- crop goods ---
  morning_glory: {
    id: "morning_glory",
    nameKm: "ត្រកួន",
    nameEn: "Morning Glory",
    emoji: "🥬",
    category: "crop",
    basePriceRiel: 8,
  },
  rice: {
    id: "rice",
    nameKm: "ស្រូវ",
    nameEn: "Paddy Rice",
    emoji: "🌾",
    category: "crop",
    basePriceRiel: 12,
  },
  corn: {
    id: "corn",
    nameKm: "ពោត",
    nameEn: "Corn",
    emoji: "🌽",
    category: "crop",
    basePriceRiel: 15,
  },
  lemongrass: {
    id: "lemongrass",
    nameKm: "គ្រៃ",
    nameEn: "Lemongrass",
    emoji: "🌿",
    category: "crop",
    basePriceRiel: 18,
  },
  mango: {
    id: "mango",
    nameKm: "ស្វាយ",
    nameEn: "Mango",
    emoji: "🥭",
    category: "crop",
    basePriceRiel: 25,
  },
  jackfruit: {
    id: "jackfruit",
    nameKm: "ខ្នុរ",
    nameEn: "Jackfruit",
    emoji: "🍈",
    category: "crop",
    basePriceRiel: 35,
  },
  palm_juice: {
    id: "palm_juice",
    nameKm: "ទឹកត្នោត",
    nameEn: "Palm Juice",
    emoji: "🧃",
    category: "crop",
    basePriceRiel: 20,
  },

  // --- animal produce ---
  chicken_egg: {
    id: "chicken_egg",
    nameKm: "ស៊ុតមាន់",
    nameEn: "Chicken Egg",
    emoji: "🥚",
    category: "animal",
    basePriceRiel: 10,
  },
  duck_egg: {
    id: "duck_egg",
    nameKm: "ស៊ុតទា",
    nameEn: "Duck Egg",
    emoji: "🥚",
    category: "animal",
    basePriceRiel: 14,
  },
  buffalo_milk: {
    id: "buffalo_milk",
    nameKm: "ទឹកដោះក្របី",
    nameEn: "Buffalo Milk",
    emoji: "🥛",
    category: "animal",
    basePriceRiel: 30,
  },
  piglet: {
    id: "piglet",
    nameKm: "កូនជ្រូក",
    nameEn: "Piglet",
    emoji: "🐖",
    category: "animal",
    basePriceRiel: 80,
  },

  // --- processed products ---
  rice_noodles: {
    id: "rice_noodles",
    nameKm: "នំបញ្ចុក",
    nameEn: "Rice Noodles",
    emoji: "🍜",
    category: "product",
    basePriceRiel: 60,
  },
  palm_sugar: {
    id: "palm_sugar",
    nameKm: "ស្ករត្នោត",
    nameEn: "Palm Sugar",
    emoji: "🍯",
    category: "product",
    basePriceRiel: 70,
  },
};

export function getGood(goodId: string): Good {
  const good = GOODS[goodId];
  if (!good) {
    throw new Error(`Unknown good id: ${goodId}`);
  }
  return good;
}
