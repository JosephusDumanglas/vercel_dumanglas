import { SignupForm } from "@/components/signup-form";
import { SupabaseSetup } from "@/components/supabase-setup";
import { isSupabaseConfigured } from "@/lib/supabase/env-server";
import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Create account | Solo Leveling Fitness",
};

export default async function SignupPage() {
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
    <div className="relative flex min-h-full flex-col overflow-hidden bg-[var(--surface)]">
      <div
        className="pointer-events-none absolute -left-32 top-0 h-[min(70vw,400px)] w-[min(70vw,400px)] rounded-full bg-[radial-gradient(circle_at_center,rgba(240,168,74,0.18),transparent_65%)] blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-[min(60vw,360px)] w-[min(60vw,360px)] rounded-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.1),transparent_65%)] blur-3xl"
        aria-hidden
      />
      <div className="relative flex flex-1 flex-col items-center justify-center px-4 py-16">
        <div className="w-full max-w-sm">
          <Link
            href="/"
            className="group mb-8 inline-flex items-center gap-1 text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
          >
            <span className="transition-transform group-hover:-translate-x-0.5">←</span>{" "}
            Back
          </Link>
          <h1 className="text-2xl font-semibold tracking-tight text-[var(--text)]">
            Create account
          </h1>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Profile, XP, and streak sync to Supabase in real time.
          </p>
          <div className="mt-8 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--elevated)]/90 p-6 shadow-[0_24px_48px_-28px_rgba(0,0,0,0.55)] backdrop-blur-md sm:p-8">
            <SignupForm />
          </div>
        </div>
      </div>
    </div>
  );
}
