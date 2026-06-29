export * from "./types";
export * from "./goods";
export * from "./crops";
export * from "./animals";
export * from "./stations";
export * from "./buildings";
export * from "./npcOrders";
export * from "./levels";

export const FIELD_PLOT_COUNT = 24;
export const INITIAL_UNLOCKED_PLOTS = 6;
export const ANIMAL_PEN_COUNT = 8;
export const INITIAL_UNLOCKED_PENS = 2;
export const MAX_ACTIVE_ORDERS = 3;

export const STARTING_RIEL = 300;
export const STARTING_GEMS = 15;

/** Riel cost to unlock the plot at this index (0-based) in the field grid. */
export function plotUnlockCost(index: number): number {
  return Math.round(30 * Math.pow(index + 1, 1.35));
}

/** Riel cost to unlock the pen at this index (0-based) in the animal yard. */
export function penUnlockCost(index: number): number {
  return Math.round(80 * Math.pow(index + 1, 1.3));
}

/** Gems needed to instantly finish a timer with this many seconds remaining. */
export function instantFinishGemCost(secondsRemaining: number): number {
  return Math.max(1, Math.ceil(secondsRemaining / 60));
}
