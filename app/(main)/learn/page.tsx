export const metadata = {
  title: "Concepts | Solo Leveling Fitness",
};

export default function LearnPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-12">
      <div className="animate-fade-rise">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-3xl">
          Workout, exercise, and{" "}
          <span className="text-gradient">workout_exercise</span>
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
          The core data model at a glance—normalized, predictable, and easy to extend.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-1">
        <section className="card-lift rounded-2xl border border-[var(--border)] bg-[var(--elevated)]/90 p-6 backdrop-blur-sm">
          <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
            Workout
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
            A <strong className="font-medium text-[var(--text)]">workout</strong> is a
            full routine or session: a named plan with a goal, target area, and
            difficulty. Examples: “Beginner Chest Workout” or “Full Body No-Equipment
            Routine”. It does not specify reps—that lives on the bridge table, because
            the same exercise can appear in different workouts with different
            prescriptions.
          </p>
        </section>

        <section className="card-lift rounded-2xl border border-[var(--border)] bg-[var(--elevated)]/90 p-6 backdrop-blur-sm">
          <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
            Exercise
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
            An <strong className="font-medium text-[var(--text)]">exercise</strong> is
            one movement or drill: the atomic unit in the library. Examples: push-ups,
            squats, plank. Exercises are reusable; they are not tied to a single
            workout. They carry a body-part label for filtering and balanced training.
          </p>
        </section>

        <section className="card-lift rounded-2xl border border-[var(--border)] bg-[var(--elevated)]/90 p-6 backdrop-blur-sm">
          <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
            Workout_exercise (bridge)
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
            <strong className="font-medium text-[var(--text)]">Workout_exercise</strong>{" "}
            connects workouts and exercises in a many-to-many way. Each row answers:
            which exercise belongs to which workout, and how it is performed here—
            <strong className="font-medium text-[var(--text)]"> sets</strong> and{" "}
            <strong className="font-medium text-[var(--text)]">reps</strong> (and order).
            Example: “Chest Workout” + “Push-ups” → 3 sets × 10 reps. The same exercise
            can appear in another workout with different sets/reps.
          </p>
        </section>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--elevated)]/80 shadow-[0_20px_40px_-24px_rgba(0,0,0,0.5)] backdrop-blur-sm">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--border)]/80 bg-[var(--surface)]/40 text-[11px] uppercase tracking-[0.12em] text-[var(--muted)]">
              <th className="px-5 py-3.5 font-semibold">Layer</th>
              <th className="px-5 py-3.5 font-semibold">What it represents</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)]/60 text-[var(--muted)]">
            <tr className="transition-colors hover:bg-[var(--elevated-hover)]/40">
              <td className="px-5 py-3.5 font-medium text-[var(--text)]">Workout</td>
              <td className="px-5 py-3.5">Session template (name, focus, difficulty)</td>
            </tr>
            <tr className="transition-colors hover:bg-[var(--elevated-hover)]/40">
              <td className="px-5 py-3.5 font-medium text-[var(--text)]">Exercise</td>
              <td className="px-5 py-3.5">Single movement in the global library</td>
            </tr>
            <tr className="transition-colors hover:bg-[var(--elevated-hover)]/40">
              <td className="px-5 py-3.5 font-medium text-[var(--text)]">
                Workout_exercise
              </td>
              <td className="px-5 py-3.5">
                Membership + prescription (sets, reps) for that workout
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="rounded-xl border border-[var(--border)]/60 bg-[var(--surface)]/40 px-4 py-3 text-xs leading-relaxed text-[var(--muted)]">
        Logging a completed session writes to{" "}
        <code className="rounded bg-[var(--elevated)] px-1.5 py-0.5 font-mono text-[var(--text)]">
          workout_logs
        </code>
        , which drives EXP, level, streaks, and achievements.
      </p>
    </div>
  );
}
