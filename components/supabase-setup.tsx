import Link from "next/link";

export function SupabaseSetup() {
  return (
    <div className="relative flex min-h-full flex-col overflow-hidden bg-[var(--surface)] px-4 py-20">
      <div
        className="pointer-events-none absolute left-1/2 top-1/4 h-64 w-64 -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(240,168,74,0.12),transparent_70%)] blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto w-full max-w-lg">
        <div className="card-lift rounded-2xl border border-[var(--border)] bg-[var(--elevated)]/95 p-8 shadow-[0_24px_48px_-28px_rgba(0,0,0,0.55)] backdrop-blur-md">
          <h1 className="text-lg font-semibold text-[var(--text)]">
            Supabase is not configured
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
            Add your project URL and anon key so the app can connect. In the Supabase
            dashboard, open{" "}
            <strong className="font-medium text-[var(--text)]">
              Project Settings → API
            </strong>
            , then copy the values into{" "}
            <code className="rounded-md bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[var(--text)]">
              .env.local
            </code>{" "}
            at the project root:
          </p>
          <pre className="mt-4 overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--surface)]/80 p-4 text-left text-xs leading-relaxed text-[var(--muted)] shadow-inner">
            {`NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key

# Optional (same values) if the app still says not configured:
SUPABASE_URL=https://YOUR_PROJECT.supabase.co
SUPABASE_ANON_KEY=your_anon_key`}
          </pre>
          <p className="mt-4 text-sm text-[var(--muted)]">
            You can start from{" "}
            <code className="rounded-md bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[var(--text)]">
              .env.example
            </code>
            . Restart{" "}
            <code className="font-mono text-[var(--text)]">npm run dev</code> after
            saving.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent)] transition-colors hover:text-amber-200"
          >
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
