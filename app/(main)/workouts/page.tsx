import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Workouts | Solo Leveling Fitness",
};

function difficultyLabel(d: string) {
  return d.charAt(0).toUpperCase() + d.slice(1);
}

function difficultyStyle(d: string) {
  switch (d) {
    case "beginner":
      return "bg-emerald-500/15 text-emerald-400 ring-emerald-500/25";
    case "intermediate":
      return "bg-amber-500/15 text-amber-400 ring-amber-500/25";
    case "advanced":
      return "bg-rose-500/15 text-rose-400 ring-rose-500/25";
    default:
      return "bg-[var(--accent-muted)] text-[var(--accent)] ring-[var(--accent)]/25";
  }
}

export default async function WorkoutsPage() {
  const supabase = await createClient();
  if (!supabase) redirect("/");
  const { data: workouts } = await supabase
    .from("workouts")
    .select("id, workout_name, body_part, difficulty, description")
    .order("workout_name");

  const list = workouts ?? [];

  return (
    <div className="space-y-10">
      <div className="animate-fade-rise">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-3xl">
          Workout <span className="text-gradient">catalog</span>
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
          A workout is a full routine: a named session with a goal and difficulty,
          made of ordered exercises.
        </p>
      </div>

      <ul className="grid gap-5 sm:grid-cols-2">
        {list.map((w, i) => (
          <li
            key={w.id}
            className="animate-fade-rise"
            style={{ animationDelay: `${0.05 * i}s` }}
          >
            <Link
              href={`/workouts/${w.id}`}
              className="card-lift group relative block overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--elevated)]/90 p-6 backdrop-blur-sm"
            >
              <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[radial-gradient(circle_at_center,rgba(240,168,74,0.12),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="relative flex items-start justify-between gap-3">
                <h2 className="text-lg font-semibold text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
                  {w.workout_name}
                </h2>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide ring-1 ${difficultyStyle(w.difficulty)}`}
                >
                  {difficultyLabel(w.difficulty)}
                </span>
              </div>
              <p className="relative mt-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
                {w.body_part}
              </p>
              {w.description ? (
                <p className="relative mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--muted)]">
                  {w.description}
                </p>
              ) : null}
              <p className="relative mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] transition-transform group-hover:translate-x-1">
                View exercises
                <span aria-hidden>→</span>
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
