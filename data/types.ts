// Shared data-layer types for ស្រុកស្រែ (Srok Srae)

export type GoodCategory = "crop" | "animal" | "product";

export interface Good {
  id: string;
  nameKm: string;
  nameEn: string;
  /** Placeholder visual until real art assets are dropped in /assets/art */
  emoji: string;
  category: GoodCategory;
  /** Base price (Riel) when selling one unit at the roadside stall */
  basePriceRiel: number;
}

export type PlotKind = "field" | "tree";

export interface CropConfig {
  id: string;
  nameKm: string;
  nameEn: string;
  emoji: string;
  kind: PlotKind;
  /** Riel cost paid when planting/replanting */
  seedCostRiel: number;
  /** Seconds from planting to first harvest */
  growSeconds: number;
  /** For trees only: seconds to regrow after a harvest (no replanting needed) */
  regrowSeconds?: number;
  /** Good produced on harvest */
  goodId: string;
  yieldMin: number;
  yieldMax: number;
  xpReward: number;
  unlockLevel: number;
}

export interface AnimalConfig {
  id: string;
  nameKm: string;
  nameEn: string;
  emoji: string;
  buyCostRiel: number;
  /** Good + amount required from inventory to feed the animal */
  feedGoodId: string;
  feedAmount: number;
  /** Seconds from feeding to produce being ready */
  produceSeconds: number;
  produceGoodId: string;
  produceYieldMin: number;
  produceYieldMax: number;
  xpReward: number;
  unlockLevel: number;
}

export type StationId = "rice_mill" | "sugar_press";

export interface ProcessingRecipe {
  id: string;
  stationId: StationId;
  nameKm: string;
  nameEn: string;
  inputGoodId: string;
  inputAmount: number;
  outputGoodId: string;
  outputAmount: number;
  timeSeconds: number;
  unlockLevel: number;
}

export interface StationConfig {
  id: StationId;
  nameKm: string;
  nameEn: string;
  emoji: string;
  buildCostRiel: number;
  unlockLevel: number;
}

export interface BuildingConfig {
  id: string;
  nameKm: string;
  nameEn: string;
  emoji: string;
  descriptionKm: string;
  descriptionEn: string;
  unlockCostRiel: number;
  unlockLevel: number;
  /** True for buildings that are already built at the start of a new game */
  startUnlocked: boolean;
}

export interface NpcOrderTemplate {
  npcNameKm: string;
  npcNameEn: string;
  emoji: string;
}
