import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";

import {
  ANIMAL_PEN_COUNT,
  FIELD_PLOT_COUNT,
  INITIAL_UNLOCKED_PENS,
  INITIAL_UNLOCKED_PLOTS,
  MAX_ACTIVE_ORDERS,
  STARTING_GEMS,
  STARTING_RIEL,
  STORAGE_BASE_CAPACITY,
  RICE_BARN_CAPACITY_BONUS,
  WAT_BLESSING_COOLDOWN_MS,
  WAT_BLESSING_GEMS,
  WAT_BLESSING_RIEL,
  getAnimal,
  getBuilding,
  getCrop,
  getGood,
  getRecipe,
  getStation,
  instantFinishGemCost,
  penUnlockCost,
  plotUnlockCost,
  BUILDINGS,
  STATIONS,
  generateOrder,
  levelForXp,
  NpcOrder,
  StationId,
} from "../data";

export type ActionResult = { ok: true; message?: string } | { ok: false; reason: string };

export interface PlotState {
  cropId: string | null;
  plantedAt: number | null;
  readyAt: number | null;
}

export interface PenState {
  animalId: string | null;
  feedStartedAt: number | null;
  readyAt: number | null;
}

export interface ProcessingJob {
  recipeId: string;
  startedAt: number;
  readyAt: number;
}

export interface TutorialState {
  stepIndex: number;
  done: boolean;
}

export interface GameState {
  riel: number;
  gems: number;
  xp: number;

  plots: PlotState[];
  unlockedPlots: number;

  pens: PenState[];
  unlockedPens: number;

  inventory: Record<string, number>;

  buildings: Record<string, boolean>;
  processing: Partial<Record<StationId, ProcessingJob | null>>;
  watLastBlessingAt: number | null;

  orders: NpcOrder[];

  tutorial: TutorialState;

  _hydrated: boolean;

  // --- derived ---
  level: () => number;
  storageCapacity: () => number;
  storageUsed: () => number;

  // --- field actions ---
  plantCrop: (plotIndex: number, cropId: string) => ActionResult;
  harvestPlot: (plotIndex: number) => ActionResult;
  unlockNextPlot: (plotIndex: number) => ActionResult;
  instantFinishPlot: (plotIndex: number) => ActionResult;

  // --- animal actions ---
  buyAnimal: (penIndex: number, animalId: string) => ActionResult;
  feedAnimal: (penIndex: number) => ActionResult;
  collectProduce: (penIndex: number) => ActionResult;
  unlockNextPen: (penIndex: number) => ActionResult;
  instantFinishPen: (penIndex: number) => ActionResult;

  // --- village / buildings ---
  unlockBuilding: (buildingId: string) => ActionResult;
  claimWatBlessing: () => ActionResult;

  // --- processing stations ---
  startProcessing: (stationId: StationId, recipeId: string) => ActionResult;
  collectProcessing: (stationId: StationId) => ActionResult;
  instantFinishStation: (stationId: StationId) => ActionResult;

  // --- market ---
  sellGood: (goodId: string, amount: number) => ActionResult;
  fulfillOrder: (orderId: string) => ActionResult;

  // --- tutorial ---
  setTutorialStep: (stepIndex: number) => void;
  completeTutorial: () => void;

  setHydrated: () => void;
}

function makePlots(): PlotState[] {
  return Array.from({ length: FIELD_PLOT_COUNT }, () => ({
    cropId: null,
    plantedAt: null,
    readyAt: null,
  }));
}

function makePens(): PenState[] {
  return Array.from({ length: ANIMAL_PEN_COUNT }, () => ({
    animalId: null,
    feedStartedAt: null,
    readyAt: null,
  }));
}

function initialBuildings(): Record<string, boolean> {
  const map: Record<string, boolean> = {};
  BUILDINGS.forEach((b) => {
    map[b.id] = b.startUnlocked;
  });
  STATIONS.forEach((s) => {
    map[s.id] = false;
  });
  return map;
}

function randomBetween(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function addToInventory(
  inventory: Record<string, number>,
  goodId: string,
  amount: number,
  capacity: number
): { inventory: Record<string, number>; added: number } {
  const used = Object.values(inventory).reduce((s, n) => s + n, 0);
  const room = Math.max(0, capacity - used);
  const added = Math.min(amount, room);
  if (added <= 0) return { inventory, added: 0 };
  return {
    inventory: { ...inventory, [goodId]: (inventory[goodId] ?? 0) + added },
    added,
  };
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      riel: STARTING_RIEL,
      gems: STARTING_GEMS,
      xp: 0,

      plots: makePlots(),
      unlockedPlots: INITIAL_UNLOCKED_PLOTS,

      pens: makePens(),
      unlockedPens: INITIAL_UNLOCKED_PENS,

      inventory: {},

      buildings: initialBuildings(),
      processing: {},
      watLastBlessingAt: null,

      orders: [generateOrder(1), generateOrder(1), generateOrder(1)],

      tutorial: { stepIndex: 0, done: false },

      _hydrated: false,

      level: () => levelForXp(get().xp),
      storageCapacity: () =>
        STORAGE_BASE_CAPACITY +
        (get().buildings["rice_barn"] ? RICE_BARN_CAPACITY_BONUS : 0),
      storageUsed: () =>
        Object.values(get().inventory).reduce((s, n) => s + n, 0),

      plantCrop: (plotIndex, cropId) => {
        const state = get();
        if (plotIndex >= state.unlockedPlots) {
          return { ok: false, reason: "ដីនេះមិនទាន់ស្តាប់ឡើយ / Plot is locked." };
        }
        const plot = state.plots[plotIndex];
        if (!plot || plot.cropId !== null) {
          return { ok: false, reason: "ដីកំពុងប្រើ / Plot is occupied." };
        }
        const crop = getCrop(cropId);
        if (crop.unlockLevel > state.level()) {
          return { ok: false, reason: "កម្រិតមិនទាន់គ្រប់ / Level too low." };
        }
        if (state.riel < crop.seedCostRiel) {
          return { ok: false, reason: "លុយមិនគ្រប់ / Not enough Riel." };
        }
        const plantedAt = Date.now();
        const readyAt = plantedAt + crop.growSeconds * 1000;
        const plots = [...state.plots];
        plots[plotIndex] = { cropId, plantedAt, readyAt };
        set({ riel: state.riel - crop.seedCostRiel, plots });
        return { ok: true };
      },

      harvestPlot: (plotIndex) => {
        const state = get();
        const plot = state.plots[plotIndex];
        if (!plot || plot.cropId === null) {
          return { ok: false, reason: "មិនមានដំណាំ / Nothing planted." };
        }
        if (plot.readyAt === null || plot.readyAt > Date.now()) {
          return { ok: false, reason: "មិនទាន់ទុំ / Not ready yet." };
        }
        const crop = getCrop(plot.cropId);
        const amount = randomBetween(crop.yieldMin, crop.yieldMax);
        const { inventory, added } = addToInventory(
          state.inventory,
          crop.goodId,
          amount,
          state.storageCapacity()
        );

        const plots = [...state.plots];
        if (crop.kind === "tree") {
          const regrowStartedAt = Date.now();
          plots[plotIndex] = {
            cropId: crop.id,
            plantedAt: regrowStartedAt,
            readyAt:
              regrowStartedAt + (crop.regrowSeconds ?? crop.growSeconds) * 1000,
          };
        } else {
          plots[plotIndex] = { cropId: null, plantedAt: null, readyAt: null };
        }

        set({ inventory, plots, xp: state.xp + crop.xpReward });

        if (added < amount) {
          return {
            ok: true,
            message: "ឃ្លាំងជិតពេញ! Storage nearly full, some yield was lost.",
          };
        }
        return { ok: true };
      },

      unlockNextPlot: (plotIndex) => {
        const state = get();
        if (plotIndex !== state.unlockedPlots) {
          return { ok: false, reason: "មិនអាចស្តាប់ដីនេះបាន / Cannot unlock this plot." };
        }
        if (plotIndex >= FIELD_PLOT_COUNT) {
          return { ok: false, reason: "ដីពេញហើយ / No more land available." };
        }
        const cost = plotUnlockCost(plotIndex);
        if (state.riel < cost) {
          return { ok: false, reason: "លុយមិនគ្រប់ / Not enough Riel." };
        }
        set({ riel: state.riel - cost, unlockedPlots: state.unlockedPlots + 1 });
        return { ok: true };
      },

      instantFinishPlot: (plotIndex) => {
        const state = get();
        const plot = state.plots[plotIndex];
        if (!plot || plot.cropId === null || plot.readyAt === null) {
          return { ok: false, reason: "មិនមានអ្វីត្រូវបង្កើនល្បឿន / Nothing growing." };
        }
        const remainingMs = plot.readyAt - Date.now();
        if (remainingMs <= 0) {
          return { ok: false, reason: "ទុំរួចហើយ / Already ready." };
        }
        const cost = instantFinishGemCost(remainingMs / 1000);
        if (state.gems < cost) {
          return { ok: false, reason: "កែវមិនគ្រប់ / Not enough gems." };
        }
        const plots = [...state.plots];
        plots[plotIndex] = { ...plot, readyAt: Date.now() };
        set({ gems: state.gems - cost, plots });
        return { ok: true };
      },

      buyAnimal: (penIndex, animalId) => {
        const state = get();
        if (penIndex >= state.unlockedPens) {
          return { ok: false, reason: "រនាំងនេះមិនទាន់ស្តាប់ / Pen is locked." };
        }
        const pen = state.pens[penIndex];
        if (!pen || pen.animalId !== null) {
          return { ok: false, reason: "រនាំងកំពុងប្រើ / Pen is occupied." };
        }
        const animal = getAnimal(animalId);
        if (animal.unlockLevel > state.level()) {
          return { ok: false, reason: "កម្រិតមិនទាន់គ្រប់ / Level too low." };
        }
        if (state.riel < animal.buyCostRiel) {
          return { ok: false, reason: "លុយមិនគ្រប់ / Not enough Riel." };
        }
        const pens = [...state.pens];
        pens[penIndex] = { animalId, feedStartedAt: null, readyAt: null };
        set({ riel: state.riel - animal.buyCostRiel, pens });
        return { ok: true };
      },

      feedAnimal: (penIndex) => {
        const state = get();
        const pen = state.pens[penIndex];
        if (!pen || pen.animalId === null) {
          return { ok: false, reason: "មិនមានសត្វ / No animal here." };
        }
        if (pen.readyAt !== null) {
          return { ok: false, reason: "កំពុងផលិត / Already feeding." };
        }
        const animal = getAnimal(pen.animalId);
        const have = state.inventory[animal.feedGoodId] ?? 0;
        if (have < animal.feedAmount) {
          const feedGood = getGood(animal.feedGoodId);
          return {
            ok: false,
            reason: `ត្រូវការ ${feedGood.nameKm} ${animal.feedAmount} / Need ${animal.feedAmount} ${feedGood.nameEn}.`,
          };
        }
        const feedStartedAt = Date.now();
        const pens = [...state.pens];
        pens[penIndex] = {
          ...pen,
          feedStartedAt,
          readyAt: feedStartedAt + animal.produceSeconds * 1000,
        };
        set({
          inventory: {
            ...state.inventory,
            [animal.feedGoodId]: have - animal.feedAmount,
          },
          pens,
        });
        return { ok: true };
      },

      collectProduce: (penIndex) => {
        const state = get();
        const pen = state.pens[penIndex];
        if (!pen || pen.animalId === null) {
          return { ok: false, reason: "មិនមានសត្វ / No animal here." };
        }
        if (pen.readyAt === null || pen.readyAt > Date.now()) {
          return { ok: false, reason: "មិនទាន់រួច / Not ready yet." };
        }
        const animal = getAnimal(pen.animalId);
        const amount = randomBetween(animal.produceYieldMin, animal.produceYieldMax);
        const { inventory, added } = addToInventory(
          state.inventory,
          animal.produceGoodId,
          amount,
          state.storageCapacity()
        );
        const pens = [...state.pens];
        pens[penIndex] = { ...pen, feedStartedAt: null, readyAt: null };
        set({ inventory, pens, xp: state.xp + animal.xpReward });
        if (added < amount) {
          return {
            ok: true,
            message: "ឃ្លាំងជិតពេញ! Storage nearly full, some yield was lost.",
          };
        }
        return { ok: true };
      },

      unlockNextPen: (penIndex) => {
        const state = get();
        if (penIndex !== state.unlockedPens) {
          return { ok: false, reason: "មិនអាចស្តាប់រនាំងនេះបាន / Cannot unlock this pen." };
        }
        if (penIndex >= ANIMAL_PEN_COUNT) {
          return { ok: false, reason: "រនាំងពេញហើយ / No more pens available." };
        }
        const cost = penUnlockCost(penIndex);
        if (state.riel < cost) {
          return { ok: false, reason: "លុយមិនគ្រប់ / Not enough Riel." };
        }
        set({ riel: state.riel - cost, unlockedPens: state.unlockedPens + 1 });
        return { ok: true };
      },

      instantFinishPen: (penIndex) => {
        const state = get();
        const pen = state.pens[penIndex];
        if (!pen || pen.animalId === null || pen.readyAt === null) {
          return { ok: false, reason: "មិនមានអ្វីត្រូវបង្កើនល្បឿន / Nothing in progress." };
        }
        const remainingMs = pen.readyAt - Date.now();
        if (remainingMs <= 0) {
          return { ok: false, reason: "រួចរាល់ហើយ / Already ready." };
        }
        const cost = instantFinishGemCost(remainingMs / 1000);
        if (state.gems < cost) {
          return { ok: false, reason: "កែវមិនគ្រប់ / Not enough gems." };
        }
        const pens = [...state.pens];
        pens[penIndex] = { ...pen, readyAt: Date.now() };
        set({ gems: state.gems - cost, pens });
        return { ok: true };
      },

      unlockBuilding: (buildingId) => {
        const state = get();
        if (state.buildings[buildingId]) {
          return { ok: false, reason: "សង់រួចហើយ / Already built." };
        }
        const isStation = STATIONS.some((s) => s.id === buildingId);
        const config = isStation
          ? getStation(buildingId)
          : getBuilding(buildingId);
        if (config.unlockLevel > state.level()) {
          return { ok: false, reason: "កម្រិតមិនទាន់គ្រប់ / Level too low." };
        }
        const cost = isStation
          ? (config as ReturnType<typeof getStation>).buildCostRiel
          : (config as ReturnType<typeof getBuilding>).unlockCostRiel;
        if (state.riel < cost) {
          return { ok: false, reason: "លុយមិនគ្រប់ / Not enough Riel." };
        }
        set({
          riel: state.riel - cost,
          buildings: { ...state.buildings, [buildingId]: true },
        });
        return { ok: true };
      },

      claimWatBlessing: () => {
        const state = get();
        if (!state.buildings["wat"]) {
          return { ok: false, reason: "វត្តមិនទាន់សង់ / Wat not built yet." };
        }
        const last = state.watLastBlessingAt ?? 0;
        if (Date.now() - last < WAT_BLESSING_COOLDOWN_MS) {
          return { ok: false, reason: "សូមរង់ចាំថ្ងៃក្រោយ / Come back tomorrow." };
        }
        set({
          riel: state.riel + WAT_BLESSING_RIEL,
          gems: state.gems + WAT_BLESSING_GEMS,
          watLastBlessingAt: Date.now(),
        });
        return { ok: true };
      },

      startProcessing: (stationId, recipeId) => {
        const state = get();
        if (!state.buildings[stationId]) {
          return { ok: false, reason: "រោងចក្រមិនទាន់សង់ / Station not built." };
        }
        if (state.processing[stationId]) {
          return { ok: false, reason: "កំពុងកែច្នៃ / Already processing." };
        }
        const recipe = getRecipe(recipeId);
        if (recipe.stationId !== stationId) {
          return { ok: false, reason: "រូបមន្តមិនត្រូវ / Recipe mismatch." };
        }
        if (recipe.unlockLevel > state.level()) {
          return { ok: false, reason: "កម្រិតមិនទាន់គ្រប់ / Level too low." };
        }
        const have = state.inventory[recipe.inputGoodId] ?? 0;
        if (have < recipe.inputAmount) {
          const inputGood = getGood(recipe.inputGoodId);
          return {
            ok: false,
            reason: `ត្រូវការ ${inputGood.nameKm} ${recipe.inputAmount} / Need ${recipe.inputAmount} ${inputGood.nameEn}.`,
          };
        }
        const startedAt = Date.now();
        set({
          inventory: {
            ...state.inventory,
            [recipe.inputGoodId]: have - recipe.inputAmount,
          },
          processing: {
            ...state.processing,
            [stationId]: {
              recipeId,
              startedAt,
              readyAt: startedAt + recipe.timeSeconds * 1000,
            },
          },
        });
        return { ok: true };
      },

      collectProcessing: (stationId) => {
        const state = get();
        const job = state.processing[stationId];
        if (!job) {
          return { ok: false, reason: "មិនមានកិច្ចការ / Nothing in progress." };
        }
        if (job.readyAt > Date.now()) {
          return { ok: false, reason: "មិនទាន់រួច / Not ready yet." };
        }
        const recipe = getRecipe(job.recipeId);
        const { inventory, added } = addToInventory(
          state.inventory,
          recipe.outputGoodId,
          recipe.outputAmount,
          state.storageCapacity()
        );
        set({
          inventory,
          processing: { ...state.processing, [stationId]: null },
          xp: state.xp + 5,
        });
        if (added < recipe.outputAmount) {
          return {
            ok: true,
            message: "ឃ្លាំងជិតពេញ! Storage nearly full, some yield was lost.",
          };
        }
        return { ok: true };
      },

      instantFinishStation: (stationId) => {
        const state = get();
        const job = state.processing[stationId];
        if (!job) {
          return { ok: false, reason: "មិនមានកិច្ចការ / Nothing in progress." };
        }
        const remainingMs = job.readyAt - Date.now();
        if (remainingMs <= 0) {
          return { ok: false, reason: "រួចរាល់ហើយ / Already ready." };
        }
        const cost = instantFinishGemCost(remainingMs / 1000);
        if (state.gems < cost) {
          return { ok: false, reason: "កែវមិនគ្រប់ / Not enough gems." };
        }
        set({
          gems: state.gems - cost,
          processing: {
            ...state.processing,
            [stationId]: { ...job, readyAt: Date.now() },
          },
        });
        return { ok: true };
      },

      sellGood: (goodId, amount) => {
        const state = get();
        const have = state.inventory[goodId] ?? 0;
        if (amount <= 0 || have < amount) {
          return { ok: false, reason: "ទំនិញមិនគ្រប់ / Not enough goods." };
        }
        const good = getGood(goodId);
        const earned = good.basePriceRiel * amount;
        set({
          inventory: { ...state.inventory, [goodId]: have - amount },
          riel: state.riel + earned,
          xp: state.xp + Math.min(amount, 5),
        });
        return { ok: true, message: `លក់បាន ${earned}៛ / Sold for ${earned}៛` };
      },

      fulfillOrder: (orderId) => {
        const state = get();
        const order = state.orders.find((o) => o.id === orderId);
        if (!order) {
          return { ok: false, reason: "រកមិនឃើញការបញ្ជាទិញ / Order not found." };
        }
        for (const line of order.lines) {
          if ((state.inventory[line.goodId] ?? 0) < line.amount) {
            const good = getGood(line.goodId);
            return {
              ok: false,
              reason: `ត្រូវការ ${good.nameKm} ${line.amount} / Need ${line.amount} ${good.nameEn}.`,
            };
          }
        }
        const inventory = { ...state.inventory };
        for (const line of order.lines) {
          inventory[line.goodId] -= line.amount;
        }
        const orders = state.orders
          .filter((o) => o.id !== orderId)
          .concat(generateOrder(state.level()));
        const trimmedOrders = orders.slice(0, MAX_ACTIVE_ORDERS);
        set({
          inventory,
          riel: state.riel + order.rewardRiel,
          gems: state.gems + order.rewardGems,
          xp: state.xp + order.rewardXp,
          orders: trimmedOrders,
        });
        return {
          ok: true,
          message: `សូមអរគុណ! +${order.rewardRiel}៛ / Thank you! +${order.rewardRiel}៛`,
        };
      },

      setTutorialStep: (stepIndex) => set({ tutorial: { stepIndex, done: false } }),
      completeTutorial: () => set({ tutorial: { stepIndex: -1, done: true } }),

      setHydrated: () => set({ _hydrated: true }),
    }),
    {
      name: "srok-srae-save-v1",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => {
        const { level, storageCapacity, storageUsed, ...rest } = state;
        return rest;
      },
      onRehydrateStorage: () => (state) => {
        state?.setHydrated();
      },
    }
  )
);
