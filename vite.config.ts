// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, cloudflare (build-only),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... } }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Vercel sets VERCEL=1 during its build step. This only affects builds that
// run there (e.g. the Vercel GitHub integration) — Lovable's own sandbox
// build always forces the cloudflare-module preset regardless, so its
// publish/preview pipeline is unaffected.
export default defineConfig(process.env.VERCEL ? { nitro: { preset: "vercel" } } : {});
