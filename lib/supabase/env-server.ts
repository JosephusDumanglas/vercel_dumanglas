import "server-only";

/**
 * Server-side Supabase env resolution.
 * - Prefer NEXT_PUBLIC_* (same as browser).
 * - Fall back to SUPABASE_URL / SUPABASE_ANON_KEY (no NEXT_PUBLIC prefix) so values
 *   are read at runtime and not lost when public vars are inlined at build time.
 */
export function getSupabaseUrl(): string | undefined {
  const v =
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ||
    process.env.SUPABASE_URL?.trim();
  return v || undefined;
}

export function getSupabaseAnonKey(): string | undefined {
  const v =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ||
    process.env.SUPABASE_ANON_KEY?.trim();
  return v || undefined;
}

export function isSupabaseConfigured(): boolean {
  return Boolean(getSupabaseUrl() && getSupabaseAnonKey());
}
