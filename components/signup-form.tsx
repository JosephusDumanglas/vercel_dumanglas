"use client";

import { createClient } from "@/lib/supabase/client";
import Link from "next/link";
import { useState } from "react";

const inputClass =
  "mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)]/80 px-3 py-2.5 text-sm text-[var(--text)] shadow-inner shadow-black/20 transition-[border-color,box-shadow] duration-300 focus:border-[var(--accent)]/60 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/25";

export function SignupForm() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setError(null);
    setInfo(null);
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "");
    const password = String(form.get("password") ?? "");
    const name = String(form.get("name") ?? "").trim();

    const origin =
      typeof window !== "undefined" ? window.location.origin : "";
    const supabase = createClient();
    const { error: signError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${origin}/auth/callback`,
        data: { name: name || undefined },
      },
    });
    setPending(false);
    if (signError) {
      setError(signError.message);
      return;
    }
    setInfo(
      "Check your email to confirm your account, or sign in if confirmation is disabled in your Supabase project."
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div>
        <label
          htmlFor="name"
          className="block text-[11px] font-semibold uppercase tracking-[0.15em] text-[var(--muted)]"
        >
          Display name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          className={inputClass}
        />
      </div>
      <div>
        <label
          htmlFor="email"
          className="block text-[11px] font-semibold uppercase tracking-[0.15em] text-[var(--muted)]"
        >
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className={inputClass}
        />
      </div>
      <div>
        <label
          htmlFor="password"
          className="block text-[11px] font-semibold uppercase tracking-[0.15em] text-[var(--muted)]"
        >
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          required
          minLength={6}
          className={inputClass}
        />
      </div>
      {error ? (
        <p
          className="rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-400"
          role="alert"
        >
          {error}
        </p>
      ) : null}
      {info ? (
        <p
          className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-400"
          role="status"
        >
          {info}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        className="btn-shine relative w-full overflow-hidden rounded-xl bg-gradient-to-br from-[var(--accent)] to-[var(--accent-dim)] py-3 text-sm font-semibold text-[var(--accent-contrast)] shadow-[0_12px_36px_-12px_rgba(240,168,74,0.45)] transition-[transform,opacity] hover:scale-[1.01] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
      >
        {pending ? (
          <span className="inline-flex items-center justify-center gap-2">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-[var(--accent-contrast)] border-t-transparent" />
            Creating account…
          </span>
        ) : (
          "Create account"
        )}
      </button>
      <p className="text-center text-xs text-[var(--muted)]">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-[var(--accent)] underline-offset-4 transition-colors hover:text-amber-200 hover:underline"
        >
          Sign in
        </Link>
      </p>
    </form>
  );
}
