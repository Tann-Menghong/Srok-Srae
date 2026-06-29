// Cumulative XP required to REACH each level. Index 0 unused (levels start at 1).
const LEVEL_XP_THRESHOLDS = [
  0, 0, 40, 100, 200, 350, 550, 800, 1100, 1500, 2000, 2600, 3300, 4100, 5000,
  6000,
];

export const MAX_LEVEL = LEVEL_XP_THRESHOLDS.length - 1;

export function levelForXp(xp: number): number {
  let level = 1;
  for (let i = 1; i < LEVEL_XP_THRESHOLDS.length; i++) {
    if (xp >= LEVEL_XP_THRESHOLDS[i]) {
      level = i;
    } else {
      break;
    }
  }
  return Math.min(level, MAX_LEVEL);
}

export function xpProgress(xp: number): {
  level: number;
  xpIntoLevel: number;
  xpForNextLevel: number;
} {
  const level = levelForXp(xp);
  const currentFloor = LEVEL_XP_THRESHOLDS[level] ?? 0;
  const nextCeiling =
    level >= MAX_LEVEL
      ? currentFloor
      : LEVEL_XP_THRESHOLDS[level + 1];
  return {
    level,
    xpIntoLevel: xp - currentFloor,
    xpForNextLevel: Math.max(nextCeiling - currentFloor, 0),
  };
}
