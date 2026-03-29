import { SupabaseSetup } from "@/components/supabase-setup";
import { isSupabaseConfigured } from "@/lib/supabase/env-server";
import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function Home() {
  if (!isSupabaseConfigured()) {
    return <SupabaseSetup />;
  }

  const supabase = await createClient();
  if (!supabase) {
    return <SupabaseSetup />;
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (user) redirect("/dashboard");

  return (
    <div className="relative min-h-full overflow-hidden bg-[var(--surface)]">
      <div
        className="pointer-events-none absolute -left-40 top-[-10%] h-[min(90vw,520px)] w-[min(90vw,520px)] rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(240,168,74,0.22),transparent_55%)] blur-3xl animate-mesh-a"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-32 top-1/3 h-[min(80vw,440px)] w-[min(80vw,440px)] rounded-full bg-[radial-gradient(circle_at_70%_50%,rgba(59,130,246,0.12),transparent_60%)] blur-3xl animate-mesh-b"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-[-20%] left-1/3 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(240,168,74,0.08),transparent_65%)] blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.25]"
        style={{
          backgroundImage: `linear-gradient(rgba(148, 163, 184, 0.07) 1px, transparent 1px),
            linear-gradient(90deg, rgba(148, 163, 184, 0.07) 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
        aria-hidden
      />

      <div className="relative mx-auto flex min-h-full max-w-5xl flex-col px-4 py-16 sm:px-6 sm:py-24">
        <header className="animate-fade-rise flex items-center justify-between gap-4">
          <span className="text-sm font-semibold tracking-tight">
            <span className="text-gradient">Solo Leveling Fitness</span>
          </span>
          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className="rounded-xl px-4 py-2 text-sm font-medium text-[var(--muted)] transition-all duration-300 hover:bg-[var(--elevated)] hover:text-[var(--text)]"
            >
              Sign in
            </Link>
            <Link
              href="/signup"
              className="btn-shine relative inline-flex items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[var(--accent)] to-[var(--accent-dim)] px-4 py-2 text-sm font-semibold text-[var(--accent-contrast)] shadow-[0_8px_32px_-8px_rgba(240,168,74,0.45)] transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98]"
            >
              Get started
            </Link>
          </div>
        </header>

        <div className="mt-16 max-w-2xl sm:mt-24">
          <p className="animate-fade-rise animate-delay-1 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--elevated)]/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent)] backdrop-blur-sm">
            <span
              className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--accent)] shadow-[0_0_12px_var(--accent)]"
              aria-hidden
            />
            Gamified home training
          </p>
          <h1 className="animate-fade-rise animate-delay-2 mt-6 text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl sm:leading-[1.1]">
            <span className="text-gradient">Level up</span>
            <span className="text-[var(--text)]">
              {" "}
              with structured workouts and streaks.
            </span>
          </h1>
          <p className="animate-fade-rise animate-delay-3 mt-6 text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            Catalog sessions by body part, log completions, earn EXP, and chain daily
            streaks—backed by Supabase with row-level security and server-side
            gamification.
          </p>
          <div className="animate-fade-rise animate-delay-4 mt-10 flex flex-wrap gap-3">
            <Link
              href="/signup"
              className="btn-shine group relative inline-flex items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[var(--accent)] to-[var(--accent-dim)] px-6 py-3 text-sm font-semibold text-[var(--accent-contrast)] shadow-[0_12px_40px_-10px_rgba(240,168,74,0.5)] transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
            >
              Create account
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--elevated)]/50 px-6 py-3 text-sm font-medium text-[var(--text)] backdrop-blur-sm transition-all duration-300 hover:border-[var(--accent)]/40 hover:bg-[var(--elevated)] hover:text-[var(--accent)]"
            >
              I already have access
            </Link>
          </div>
        </div>

        <div className="mt-20 grid gap-4 border-t border-[var(--border)]/80 pt-14 sm:mt-28 sm:grid-cols-3">
          {[
            {
              title: "XP & levels",
              body: "Difficulty and streak shape how much EXP each session awards.",
              icon: (
                <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path
                    d="M12 2L15 8.5L22 9.5L17 14L18.5 21L12 17.5L5.5 21L7 14L2 9.5L9 8.5L12 2Z"
                    className="stroke-[var(--accent)]"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                </svg>
              ),
            },
            {
              title: "Body-part focus",
              body: "Sessions target areas like chest or full body for balanced progress.",
              icon: (
                <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <circle
                    cx="12"
                    cy="12"
                    r="9"
                    className="stroke-[var(--accent)]"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M12 7v10M7 12h10"
                    className="stroke-[var(--accent)]"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              ),
            },
            {
              title: "Achievements",
              body: "Milestones like your first workout unlock automatically.",
              icon: (
                <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path
                    d="M12 2l2.4 7.4H22l-6 4.6 2.3 7L12 17.8 5.7 21 8 13.4 2 9.8h7.6L12 2z"
                    fill="currentColor"
                    fillOpacity="0.15"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                  />
                </svg>
              ),
            },
          ].map((item, i) => (
            <div
              key={item.title}
              className="card-lift animate-fade-rise group rounded-2xl border border-[var(--border)] bg-[var(--elevated)]/80 p-6 backdrop-blur-sm"
              style={{ animationDelay: `${0.45 + i * 0.08}s` }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--accent-muted)] text-[var(--accent)] transition-transform duration-300 group-hover:scale-110 group-hover:shadow-[0_0_24px_-4px_var(--glow-amber)]">
                {item.icon}
              </div>
              <h2 className="mt-4 text-sm font-semibold text-[var(--text)]">
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
