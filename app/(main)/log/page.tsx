import { createClient } from "@/lib/supabase/server";
import { LogWorkoutForm } from "@/components/log-workout-form";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Log workout | Solo Leveling Fitness",
};

export default async function LogPage({
  searchParams,
}: {
  searchParams: Promise<{ workout?: string }>;
}) {
  const { workout: workoutParam } = await searchParams;
  const supabase = await createClient();
  if (!supabase) redirect("/");
  const { data: workouts } = await supabase
    .from("workouts")
    .select("id, workout_name, difficulty")
    .order("workout_name");

  const list = workouts ?? [];
  const defaultId =
    workoutParam && list.some((w) => w.id === workoutParam)
      ? workoutParam
      : null;

  return (
    <div className="mx-auto max-w-lg space-y-10">
      <div className="animate-fade-rise">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-3xl">
          Log a <span className="text-gradient">session</span>
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
          EXP scales with difficulty and your streak. Saving a log updates your
          profile instantly.
        </p>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--elevated)]/90 p-6 shadow-[0_24px_48px_-28px_rgba(0,0,0,0.5)] backdrop-blur-sm sm:p-8">
        <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[radial-gradient(circle_at_center,rgba(240,168,74,0.15),transparent_70%)]" />
        <div className="relative">
          <LogWorkoutForm workouts={list} defaultWorkoutId={defaultId} />
        </div>
      </div>
    </div>
  );
}
