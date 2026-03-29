"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "@/app/actions/auth";

const nav = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/workouts", label: "Workouts" },
  { href: "/exercises", label: "Exercises" },
  { href: "/log", label: "Log workout" },
  { href: "/learn", label: "Concepts" },
];

export function AppShell({
  children,
  email,
}: {
  children: React.ReactNode;
  email: string | undefined;
}) {
  const pathname = usePathname();

  return (
    <div className="relative min-h-full overflow-hidden bg-[var(--surface)] text-[var(--text)]">
      <div
        className="pointer-events-none absolute -left-32 top-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(240,168,74,0.14),transparent_68%)] blur-2xl animate-mesh-a"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle_at_center,rgba(96,165,250,0.1),transparent_65%)] blur-2xl animate-mesh-b"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.2]"
        style={{
          backgroundImage: `linear-gradient(rgba(148, 163, 184, 0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(148, 163, 184, 0.06) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
        aria-hidden
      />

      <header className="sticky top-0 z-40 border-b border-[var(--border)]/80 bg-[var(--surface)]/75 backdrop-blur-xl backdrop-saturate-150">
        <div className="mx-auto flex h-[3.25rem] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link
            href="/dashboard"
            className="group relative text-sm font-semibold tracking-tight"
          >
            <span className="text-gradient bg-[length:200%_auto] transition-[background-position] duration-500 group-hover:bg-[position:100%_center]">
              Solo Leveling Fitness
            </span>
          </Link>
          <nav className="hidden items-center gap-0.5 md:flex" aria-label="Main">
            {nav.map((item) => {
              const active =
                item.href === "/dashboard"
                  ? pathname === "/dashboard"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-all duration-300 ${
                    active
                      ? "text-[var(--accent)]"
                      : "text-[var(--muted)] hover:bg-[var(--elevated)] hover:text-[var(--text)]"
                  }`}
                >
                  {active ? (
                    <span
                      className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-90"
                      aria-hidden
                    />
                  ) : null}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-3">
            <span
              className="hidden max-w-[180px] truncate rounded-full border border-[var(--border)]/60 bg-[var(--elevated)]/50 px-2.5 py-1 text-[11px] text-[var(--muted)] sm:inline"
              title={email}
            >
              {email}
            </span>
            <form action={signOut}>
              <button
                type="submit"
                className="rounded-lg border border-[var(--border)] bg-[var(--elevated)]/40 px-3 py-1.5 text-xs font-medium text-[var(--muted)] transition-all duration-300 hover:border-[var(--accent)]/50 hover:bg-[var(--accent-muted)] hover:text-[var(--accent)]"
              >
                Sign out
              </button>
            </form>
          </div>
        </div>
        <div className="flex gap-1 overflow-x-auto border-t border-[var(--border)]/60 px-4 py-2.5 md:hidden">
          {nav.map((item) => {
            const active =
              item.href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-[var(--accent-muted)] text-[var(--accent)]"
                    : "text-[var(--muted)] active:bg-[var(--elevated)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </header>
      <main className="relative z-10 mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        {children}
      </main>
    </div>
  );
}
