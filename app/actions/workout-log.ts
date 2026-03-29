"use server";

import { createClient } from "@/lib/supabase/server";
import { computeWorkoutExp } from "@/lib/exp";
import { isSupabaseConfigured } from "@/lib/supabase/env-server";
import { revalidatePath } from "next/cache";

export type LogWorkoutResult =
  | { ok: true }
  | { ok: false; error: string };

export async function logWorkoutAction(formData: FormData): Promise<LogWorkoutResult> {
  const workoutId = formData.get("workout_id");
  const notes = (formData.get("notes") as string | null)?.trim() ?? null;
  const logDateRaw = formData.get("log_date") as string | null;

  if (typeof workoutId !== "string" || !workoutId) {
    return { ok: false, error: "Choose a workout." };
  }

  if (!isSupabaseConfigured()) {
    return {
      ok: false,
      error:
        "Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local.",
    };
  }

  const supabase = await createClient();
  if (!supabase) {
    return { ok: false, error: "Could not connect to Supabase." };
  }
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { ok: false, error: "You must be signed in." };
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("streak")
    .eq("id", user.id)
    .single();

  if (profileError || !profile) {
    return { ok: false, error: "Profile not found. Try signing out and back in." };
  }

  const { data: workout, error: workoutError } = await supabase
    .from("workouts")
    .select("difficulty")
    .eq("id", workoutId)
    .single();

  if (workoutError || !workout) {
    return { ok: false, error: "Workout not found." };
  }

  const expEarned = computeWorkoutExp(workout.difficulty, profile.streak);

  let logDate: string;
  if (logDateRaw && /^\d{4}-\d{2}-\d{2}$/.test(logDateRaw)) {
    logDate = logDateRaw;
  } else {
    logDate = new Date().toISOString().slice(0, 10);
  }

  const { error: insertError } = await supabase.from("workout_logs").insert({
    user_id: user.id,
    workout_id: workoutId,
    log_date: logDate,
    exp_earned: expEarned,
    notes,
  });

  if (insertError) {
    return { ok: false, error: insertError.message };
  }

  revalidatePath("/dashboard");
  revalidatePath("/log");
  return { ok: true };
}
