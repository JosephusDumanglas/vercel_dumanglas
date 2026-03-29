export type Difficulty = "beginner" | "intermediate" | "advanced";

const BASE: Record<Difficulty, number> = {
  beginner: 24,
  intermediate: 40,
  advanced: 60,
};

export function computeWorkoutExp(
  difficulty: string,
  streak: number
): number {
  const d = (["beginner", "intermediate", "advanced"] as const).includes(
    difficulty as Difficulty
  )
    ? (difficulty as Difficulty)
    : "intermediate";
  const bonus = Math.min(15, Math.max(0, streak) * 2);
  return BASE[d] + bonus;
}
