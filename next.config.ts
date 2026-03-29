import { loadEnvConfig } from "@next/env";
import type { NextConfig } from "next";

// Ensure .env.local is loaded before config is evaluated (helps dev + tooling).
loadEnvConfig(process.cwd());

const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
