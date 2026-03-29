import { ExerciseInstructions } from "@/components/exercise-instructions";
import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  if (!supabase) {
    return { title: "Workout | Solo Leveling Fitness" };
  }
  const { data: w } = await supabase
    .from("workouts")
    .select("workout_name")
    .eq("id", id)
    .single();
  return {
    title: w?.workout_name
      ? `${w.workout_name} | Solo Leveling Fitness`
      : "Workout",
  };
}

export default async function WorkoutDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  if (!supabase) redirect("/");

  const { data: workout } = await supabase
    .from("workouts")
    .select("id, workout_name, body_part, difficulty, description")
    .eq("id", id)
    .single();

  if (!workout) notFound();

  const { data: lines } = await supabase
    .from("workout_exercises")
    .select(
      "reps, sets, sort_order, exercises ( exercise_name, body_part, description, instructions )"
    )
    .eq("workout_id", id)
    .order("sort_order", { ascending: true });

  const rows = lines ?? [];

  return (
    <div className="space-y-10">
      <div className="animate-fade-rise">
        <Link
          href="/workouts"
          className="group inline-flex items-center gap-1 text-xs font-semibold text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
        >
          <span className="transition-transform group-hover:-translate-x-0.5">
            ←
          </span>{" "}
          All workouts
        </Link>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-3xl">
          {workout.workout_name}
        </h1>
        <p className="mt-2 text-sm text-[var(--muted)]">
          <span className="font-medium text-[var(--accent)]">{workout.body_part}</span>
          <span className="mx-2 text-[var(--border)]">·</span>
          <span className="capitalize">{workout.difficulty}</span>
        </p>
        {workout.description ? (
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
            {workout.description}
          </p>
        ) : null}
      </div>

      <section className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--elevated)]/90 shadow-[0_24px_48px_-28px_rgba(0,0,0,0.45)] backdrop-blur-sm">
        <div className="border-b border-[var(--border)]/80 bg-[var(--surface)]/40 px-5 py-4">
          <h2 className="text-sm font-semibold text-[var(--text)]">
            Exercise prescription
          </h2>
          <p className="mt-1 text-xs text-[var(--muted)]">
            Sets and reps for each movement in this session.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--border)]/80 bg-[var(--surface)]/20 text-[11px] uppercase tracking-[0.12em] text-[var(--muted)]">
                <th className="px-5 py-3.5 font-semibold">Exercise</th>
                <th className="px-5 py-3.5 font-semibold">Focus</th>
                <th className="px-5 py-3.5 font-semibold">Sets</th>
                <th className="px-5 py-3.5 font-semibold">Reps</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]/60">
              {rows.map((row, i) => {
                const rawEx = row.exercises as
                  | {
                      exercise_name: string;
                      body_part: string;
                      description: string | null;
                      instructions: string | null;
                    }
                  | Array<{
                      exercise_name: string;
                      body_part: string;
                      description: string | null;
                      instructions: string | null;
                    }>
                  | null;
                const ex = Array.isArray(rawEx) ? rawEx[0] : rawEx;
                return (
                  <tr
                    key={i}
                    className="align-top transition-colors hover:bg-[var(--elevated-hover)]/60"
                  >
                    <td className="max-w-[min(100vw,320px)] px-5 py-4">
                      <p className="font-medium text-[var(--text)]">
                        {ex?.exercise_name ?? "—"}
                      </p>
                      {ex?.description ? (
                        <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                          {ex.description}
                        </p>
                      ) : null}
                      {ex?.instructions?.trim() ? (
                        <details className="mt-2 group/details">
                          <summary className="cursor-pointer list-none text-xs font-semibold text-[var(--accent)] outline-none [&::-webkit-details-marker]:hidden">
                            <span className="underline-offset-2 hover:underline">
                              Steps
                            </span>
                          </summary>
                          <div className="mt-2 rounded-lg border border-[var(--border)]/60 bg-[var(--surface)]/40 p-3">
                            <ExerciseInstructions
                              instructions={ex.instructions}
                              listClassName="mt-0"
                            />
                          </div>
                        </details>
                      ) : null}
                    </td>
                    <td className="px-5 py-4 text-[var(--muted)]">
                      {ex?.body_part ?? "—"}
                    </td>
                    <td className="px-5 py-4 font-mono tabular-nums text-[var(--text)]">
                      {row.sets}
                    </td>
                    <td className="px-5 py-4 font-mono tabular-nums text-[var(--text)]">
                      {row.reps}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link
          href={`/log?workout=${workout.id}`}
          className="btn-shine inline-flex items-center justify-center rounded-xl bg-gradient-to-br from-[var(--accent)] to-[var(--accent-dim)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] shadow-[0_12px_36px_-12px_rgba(240,168,74,0.45)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
        >
          Log this workout
        </Link>
        <Link
          href="/learn"
          className="inline-flex items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--elevated)]/80 px-5 py-2.5 text-sm font-medium text-[var(--muted)] backdrop-blur-sm transition-all hover:border-[var(--accent)]/40 hover:text-[var(--accent)]"
        >
          How workouts vs exercises work
        </Link>
      </div>
    </div>
  );
}
