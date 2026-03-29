import { AnimatedExpBar } from "@/components/dashboard/animated-exp-bar";
import { CountUp } from "@/components/dashboard/count-up";
import { createClient } from "@/lib/supabase/server";
import { levelProgress } from "@/lib/level";
import Link from "next/link";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Dashboard | Solo Leveling Fitness",
};

export default async function DashboardPage() {
  const supabase = await createClient();
  if (!supabase) redirect("/");
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("name, level, total_exp, streak")
    .eq("id", user.id)
    .single();

  const { data: recentLogs } = await supabase
    .from("workout_logs")
    .select(
      "id, log_date, exp_earned, workouts ( workout_name, body_part )"
    )
    .eq("user_id", user.id)
    .order("log_date", { ascending: false })
    .limit(6);

  const { data: badges } = await supabase
    .from("user_achievements")
    .select("earned_at, achievements ( title, description )")
    .eq("user_id", user.id)
    .order("earned_at", { ascending: false });

  const p = profile ?? {
    name: "Athlete",
    level: 1,
    total_exp: 0,
    streak: 0,
  };

  const logs = recentLogs ?? [];
  const achievements = badges ?? [];
  const { percent, expToNext, nextLevel } = levelProgress(p.total_exp);

  return (
    <div className="relative space-y-10">
      <div
        className="pointer-events-none absolute -right-24 -top-16 h-56 w-56 rounded-full bg-[radial-gradient(circle_at_center,rgba(240,168,74,0.12),transparent_65%)] blur-2xl animate-pulse-soft"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-16 top-32 h-40 w-40 rounded-full bg-[radial-gradient(circle_at_center,rgba(96,165,250,0.08),transparent_70%)] blur-2xl"
        aria-hidden
      />

      <div className="relative animate-fade-rise">
        <p className="inline-flex items-center gap-2 rounded-full border border-[var(--border)]/80 bg-[var(--elevated)]/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)] backdrop-blur-sm">
          <span
            className="relative flex h-2 w-2"
            aria-hidden
          >
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-40" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
          </span>
          Live stats
        </p>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-3xl">
          Welcome back,{" "}
          <span className="text-gradient">{p.name?.trim() || "Athlete"}</span>
        </h1>
        <p className="mt-2 max-w-lg text-sm text-[var(--muted)]">
          Your numbers tick up when you land—log a session to watch EXP climb.
        </p>
      </div>

      <section className="relative grid gap-4 sm:grid-cols-3">
        <div
          className="stat-glow card-lift dash-stat-enter rounded-2xl border border-[var(--border)] bg-[var(--elevated)]/90 p-6 backdrop-blur-sm"
          style={{ animationDelay: "0.06s" }}
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[var(--muted)]">
            Level
          </p>
          <p className="mt-3 font-mono text-4xl font-semibold tabular-nums tracking-tight text-[var(--text)]">
            <CountUp value={p.level} duration={900} />
          </p>
          <p className="mt-2 text-xs text-[var(--muted)]">Rank progression</p>
        </div>
        <div
          className="stat-glow card-lift dash-stat-enter rounded-2xl border border-[var(--border)] bg-[var(--elevated)]/90 p-6 backdrop-blur-sm"
          style={{ animationDelay: "0.14s" }}
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[var(--muted)]">
            Total EXP
          </p>
          <p className="mt-3 bg-gradient-to-br from-[var(--accent)] to-[var(--accent-dim)] bg-clip-text font-mono text-4xl font-semibold tabular-nums text-transparent">
            <CountUp value={p.total_exp} duration={1100} />
          </p>
          <div className="mt-4">
            <div className="flex items-center justify-between text-[10px] uppercase tracking-wide text-[var(--muted)]">
              <span>Next level</span>
              <span className="font-mono text-[var(--accent)]">
                <CountUp value={expToNext} duration={800} />{" "}
                XP left
              </span>
            </div>
            <AnimatedExpBar percent={percent} nextLevel={nextLevel} />
          </div>
        </div>
        <div
          className="stat-glow card-lift dash-stat-enter rounded-2xl border border-[var(--border)] bg-[var(--elevated)]/90 p-6 backdrop-blur-sm"
          style={{ animationDelay: "0.22s" }}
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[var(--muted)]">
            Streak
          </p>
          <p className="mt-3 flex items-baseline gap-2 font-mono text-4xl font-semibold tabular-nums text-[var(--text)]">
            <CountUp value={p.streak} duration={850} />
            <span className="text-base font-normal text-[var(--muted)]">days</span>
          </p>
          <p className="mt-2 text-xs text-[var(--muted)]">
            {p.streak > 0 ? "Keep the chain going." : "Log today to start."}
          </p>
        </div>
      </section>

      <div className="relative grid gap-8 lg:grid-cols-2">
        <section
          className="dash-panel-enter overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--elevated)]/80 shadow-[0_24px_48px_-28px_rgba(0,0,0,0.5)] backdrop-blur-sm"
          style={{ animationDelay: "0.32s" }}
        >
          <div className="flex items-center justify-between border-b border-[var(--border)]/80 bg-[var(--surface)]/30 px-5 py-4">
            <h2 className="text-sm font-semibold text-[var(--text)]">
              Recent sessions
            </h2>
            <Link
              href="/log"
              className="rounded-lg bg-[var(--accent-muted)] px-3 py-1.5 text-xs font-semibold text-[var(--accent)] transition-all hover:scale-[1.03] hover:bg-[var(--accent)]/20 hover:shadow-[0_0_20px_-6px_var(--glow-amber)] active:scale-[0.98]"
            >
              Log workout
            </Link>
          </div>
          <ul className="divide-y divide-[var(--border)]/60">
            {logs.length === 0 ? (
              <li className="animate-fade-rise px-5 py-10 text-center text-sm text-[var(--muted)]">
                No workouts logged yet. Pick one from the catalog.
              </li>
            ) : (
              logs.map((row, i) => {
                const raw = row.workouts as
                  | { workout_name: string; body_part: string }
                  | { workout_name: string; body_part: string }[]
                  | null;
                const w = Array.isArray(raw) ? raw[0] : raw;
                return (
                  <li
                    key={row.id}
                    className="dash-row-in group flex items-center justify-between gap-4 px-5 py-3.5 transition-colors hover:bg-[var(--elevated-hover)]/50"
                    style={{ animationDelay: `${0.4 + i * 0.055}s` }}
                  >
                    <div>
                      <p className="text-sm font-medium text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
                        {w?.workout_name ?? "Workout"}
                      </p>
                      <p className="text-xs text-[var(--muted)]">
                        {row.log_date} · {w?.body_part ?? "—"}
                      </p>
                    </div>
                    <span className="rounded-full bg-[var(--accent-muted)] px-2.5 py-1 text-xs font-semibold tabular-nums text-[var(--accent)] ring-1 ring-[var(--accent)]/20 transition-transform group-hover:scale-105">
                      +{row.exp_earned} EXP
                    </span>
                  </li>
                );
              })
            )}
          </ul>
        </section>

        <section
          className="dash-panel-enter overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--elevated)]/80 shadow-[0_24px_48px_-28px_rgba(0,0,0,0.5)] backdrop-blur-sm"
          style={{ animationDelay: "0.38s" }}
        >
          <div className="border-b border-[var(--border)]/80 bg-[var(--surface)]/30 px-5 py-4">
            <h2 className="text-sm font-semibold text-[var(--text)]">
              Achievements
            </h2>
            <p className="mt-1 text-xs text-[var(--muted)]">
              Milestones unlocked as you train consistently.
            </p>
          </div>
          <ul className="divide-y divide-[var(--border)]/60">
            {achievements.length === 0 ? (
              <li className="animate-fade-rise px-5 py-10 text-center text-sm text-[var(--muted)]">
                Complete a workout to earn your first badge.
              </li>
            ) : (
              achievements.map((row, i) => {
                const rawA = row.achievements as
                  | { title: string; description: string }
                  | { title: string; description: string }[]
                  | null;
                const a = Array.isArray(rawA) ? rawA[0] : rawA;
                return (
                  <li
                    key={i}
                    className="dash-row-in group flex gap-3 px-5 py-3.5 transition-colors hover:bg-[var(--elevated-hover)]/50"
                    style={{ animationDelay: `${0.45 + i * 0.06}s` }}
                  >
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-muted)] text-[var(--accent)] ring-1 ring-[var(--accent)]/25 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110">
                      <svg
                        className="h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden
                      >
                        <path
                          d="M12 2l2.4 7.4H22l-6 4.6 2.3 7L12 17.8 5.7 21 8 13.4 2 9.8h7.6L12 2z"
                          fill="currentColor"
                          fillOpacity="0.2"
                          stroke="currentColor"
                          strokeWidth="1.1"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <div>
                      <p className="text-sm font-medium text-[var(--text)]">
                        {a?.title ?? "Achievement"}
                      </p>
                      <p className="text-xs text-[var(--muted)]">{a?.description}</p>
                    </div>
                  </li>
                );
              })
            )}
          </ul>
        </section>
      </div>
    </div>
  );
}
