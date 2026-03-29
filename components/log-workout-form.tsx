"use client";

import { useState } from "react";
import { logWorkoutAction } from "@/app/actions/workout-log";

type WorkoutOption = { id: string; workout_name: string; difficulty: string };

const field =
  "mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)]/80 px-3 py-2.5 text-sm text-[var(--text)] shadow-inner shadow-black/20 transition-[border-color,box-shadow] duration-300 placeholder:text-[var(--muted)] focus:border-[var(--accent)]/60 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/25";

export function LogWorkoutForm({
  workouts,
  defaultWorkoutId,
}: {
  workouts: WorkoutOption[];
  defaultWorkoutId?: string | null;
}) {
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  async function onSubmit(formData: FormData) {
    setPending(true);
    setMessage(null);
    const result = await logWorkoutAction(formData);
    setPending(false);
    if (result.ok) {
      setMessage({ type: "ok", text: "Session logged. EXP and streak updated." });
    } else {
      setMessage({ type: "err", text: result.error });
    }
  }

  return (
    <form action={onSubmit} className="space-y-6">
      <div>
        <label
          htmlFor="workout_id"
          className="block text-[11px] font-semibold uppercase tracking-[0.15em] text-[var(--muted)]"
        >
          Workout
        </label>
        <select
          id="workout_id"
          name="workout_id"
          required
          defaultValue={defaultWorkoutId ?? ""}
          className={field}
        >
          <option value="" disabled>
            Select a workout
          </option>
          {workouts.map((w) => (
            <option key={w.id} value={w.id}>
              {w.workout_name} ({w.difficulty})
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="log_date"
          className="block text-[11px] font-semibold uppercase tracking-[0.15em] text-[var(--muted)]"
        >
          Date
        </label>
        <input
          id="log_date"
          name="log_date"
          type="date"
          defaultValue={new Date().toISOString().slice(0, 10)}
          className={field}
        />
      </div>

      <div>
        <label
          htmlFor="notes"
          className="block text-[11px] font-semibold uppercase tracking-[0.15em] text-[var(--muted)]"
        >
          Notes (optional)
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={3}
          placeholder="How it felt, substitutions, etc."
          className={`${field} resize-y`}
        />
      </div>

      {message ? (
        <p
          className={
            message.type === "ok"
              ? "rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-400"
              : "rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-400"
          }
          role="status"
        >
          {message.text}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending || workouts.length === 0}
        className="btn-shine relative w-full overflow-hidden rounded-xl bg-gradient-to-br from-[var(--accent)] to-[var(--accent-dim)] py-3 text-sm font-semibold text-[var(--accent-contrast)] shadow-[0_12px_36px_-12px_rgba(240,168,74,0.45)] transition-[transform,opacity] hover:scale-[1.01] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
      >
        {pending ? (
          <span className="inline-flex items-center justify-center gap-2">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-[var(--accent-contrast)] border-t-transparent" />
            Saving…
          </span>
        ) : (
          "Complete session"
        )}
      </button>
    </form>
  );
}
