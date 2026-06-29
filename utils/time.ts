export function now(): number {
  return Date.now();
}

/** mm:ss countdown string, clamped at 0. Switches to h:mm:ss past one hour. */
export function formatCountdown(msRemaining: number): string {
  const totalSeconds = Math.max(0, Math.ceil(msRemaining / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const mm = minutes.toString().padStart(2, "0");
  const ss = seconds.toString().padStart(2, "0");
  if (hours > 0) {
    return `${hours}:${mm}:${ss}`;
  }
  return `${mm}:${ss}`;
}

export function secondsRemaining(readyAt: number | null, at: number): number {
  if (readyAt === null) return 0;
  return Math.max(0, Math.ceil((readyAt - at) / 1000));
}
