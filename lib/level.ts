/** Matches Postgres `level_from_exp` in supabase migrations. */
export function levelFromExp(exp: number): number {
  return Math.max(1, Math.floor(Math.sqrt(Math.max(0, exp) / 120) + 1));
}

/** EXP at the start of the given level (level ≥ 1). */
export function expAtLevelStart(level: number): number {
  if (level <= 1) return 0;
  return (level - 1) ** 2 * 120;
}

/** Progress 0–100 within current level, and EXP needed to reach next level. */
export function levelProgress(totalExp: number): {
  percent: number;
  expToNext: number;
  nextLevel: number;
} {
  const level = levelFromExp(totalExp);
  const start = expAtLevelStart(level);
  const nextStart = expAtLevelStart(level + 1);
  const span = nextStart - start;
  const inLevel = totalExp - start;
  const percent = span <= 0 ? 100 : Math.min(100, Math.max(0, (inLevel / span) * 100));
  const expToNext = Math.max(0, nextStart - totalExp);
  return { percent, expToNext, nextLevel: level + 1 };
}
