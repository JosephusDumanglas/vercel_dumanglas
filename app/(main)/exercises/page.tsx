import { ExerciseInstructions } from "@/components/exercise-instructions";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Exercises | Solo Leveling Fitness",
};

export default async function ExercisesPage() {
  const supabase = await createClient();
  if (!supabase) redirect("/");
  const { data: exercises } = await supabase
    .from("exercises")
    .select("id, exercise_name, body_part, description, instructions")
    .order("exercise_name");

  const list = exercises ?? [];

  return (
    <div className="space-y-10">
      <div className="animate-fade-rise">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-3xl">
          Exercise <span className="text-gradient">library</span>
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
          Single movements you can combine into workouts—with different sets and reps
          per program. Each entry includes a short overview and step-by-step cues.
        </p>
      </div>

      <ul className="grid gap-6 sm:grid-cols-2">
        {list.map((e, i) => (
          <li
            key={e.id}
            className="card-lift animate-fade-rise rounded-2xl border border-[var(--border)] bg-[var(--elevated)]/90 p-6 backdrop-blur-sm"
            style={{ animationDelay: `${0.03 * i}s` }}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border)]/60 pb-3">
              <h2 className="text-lg font-semibold text-[var(--text)]">
                {e.exercise_name}
              </h2>
              <span className="rounded-full bg-[var(--accent-muted)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.15em] text-[var(--accent)] ring-1 ring-[var(--accent)]/20">
                {e.body_part}
              </span>
            </div>
            {e.description ? (
              <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
                {e.description}
              </p>
            ) : null}
            <div className="mt-4">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--text)]">
                How to do it
              </h3>
              {e.instructions?.trim() ? (
                <ExerciseInstructions instructions={e.instructions} />
              ) : (
                <p className="mt-2 text-sm italic text-[var(--muted)]">
                  Instructions coming soon.
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
