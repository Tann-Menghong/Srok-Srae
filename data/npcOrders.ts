import { NpcOrderTemplate } from "./types";
import { getGood } from "./goods";
import { cropsForLevel } from "./crops";
import { animalsForLevel } from "./animals";
import { RECIPES } from "./stations";

export const NPC_TRADERS: NpcOrderTemplate[] = [
  { npcNameKm: "តាសុខ", npcNameEn: "Grandpa Sok", emoji: "👴" },
  { npcNameKm: "យាយធា", npcNameEn: "Grandma Thea", emoji: "👵" },
  { npcNameKm: "លោកម៉ាប់", npcNameEn: "Mr. Map", emoji: "🧑‍🌾" },
  { npcNameKm: "នាងស្រី", npcNameEn: "Miss Srey", emoji: "👩" },
  { npcNameKm: "អុំជា", npcNameEn: "Uncle Chea", emoji: "🧔" },
  { npcNameKm: "កូនអុំទូក", npcNameEn: "Boat Trader", emoji: "🛶" },
];

export interface NpcOrderLine {
  goodId: string;
  amount: number;
}

export interface NpcOrder {
  id: string;
  npcNameKm: string;
  npcNameEn: string;
  emoji: string;
  lines: NpcOrderLine[];
  rewardRiel: number;
  rewardGems: number;
  rewardXp: number;
  createdAt: number;
}

function goodIdsUnlockedAtLevel(level: number): string[] {
  const ids = new Set<string>();
  cropsForLevel(level).forEach((c) => ids.add(c.goodId));
  animalsForLevel(level).forEach((a) => ids.add(a.produceGoodId));
  RECIPES.filter((r) => r.unlockLevel <= level).forEach((r) =>
    ids.add(r.outputGoodId)
  );
  return Array.from(ids);
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomId(): string {
  return `order_${Date.now()}_${Math.floor(Math.random() * 100000)}`;
}

/** Builds a fresh villager order scaled to the player's current level. */
export function generateOrder(level: number): NpcOrder {
  const pool = goodIdsUnlockedAtLevel(level);
  const lineCount = pool.length > 1 ? randomInt(1, Math.min(3, pool.length)) : 1;
  const chosen = [...pool].sort(() => Math.random() - 0.5).slice(0, lineCount);

  let totalValue = 0;
  const lines: NpcOrderLine[] = chosen.map((goodId) => {
    const good = getGood(goodId);
    const amount = randomInt(2, 5);
    totalValue += good.basePriceRiel * amount;
    return { goodId, amount };
  });

  const trader =
    NPC_TRADERS[Math.floor(Math.random() * NPC_TRADERS.length)];

  // Orders pay a premium over straight market price to reward fulfilling them.
  const rewardRiel = Math.round(totalValue * 1.4);
  const rewardGems = Math.random() < 0.3 ? 1 : 0;
  const rewardXp = Math.max(5, Math.round(totalValue / 4));

  return {
    id: randomId(),
    npcNameKm: trader.npcNameKm,
    npcNameEn: trader.npcNameEn,
    emoji: trader.emoji,
    lines,
    rewardRiel,
    rewardGems,
    rewardXp,
    createdAt: Date.now(),
  };
}
