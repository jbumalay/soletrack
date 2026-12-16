import "dotenv/config";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

function numEnv(name: string, fallback: number): number {
  const raw = process.env[name];
  if (raw === undefined || raw === "") return fallback;
  const n = Number(raw);
  return Number.isFinite(n) ? n : fallback;
}

export const config = {
  port: numEnv("PORT", 3000),
  dbHost: process.env.DB_HOST || "127.0.0.1",
  dbPort: numEnv("DB_PORT", 3308),
  dbUser: process.env.DB_USER || "root",
  // No hardcoded secrets: empty-string default preserves local XAMPP behavior;
  // set DB_PASS in the environment for anything non-local.
  dbPass: process.env.DB_PASS ?? "",
  dbName: process.env.DB_NAME || "soletrack_node",
  nodeEnv: process.env.NODE_ENV || "development",
  // Public portfolio demo: demo credentials are published, so destructive
  // writes (soft deletes, role changes) are blocked and seed accounts are
  // restored on boot. Off by default — local dev keeps full admin powers.
  demoMode: process.env.DEMO_MODE === "true",
  // Private owner admin (admin@soletrack.com) seed password, env-only so no
  // real credential is ever committed. Empty = do not seed the private admin
  // (the public demo-admin account is seeded regardless). Existing DBs are
  // insert-only: changing this does not rotate an already-seeded account.
  adminSeedPassword: process.env.ADMIN_SEED_PASSWORD || "",
};

/**
 * Repo root for locating dist/ and public/uploads at runtime. Prefer the cwd
 * when it looks like the repo (normal launch); otherwise fall back to the
 * parent of this module's directory — the repo root both under tsx (server/)
 * and in the bundled dist/server.cjs (dist/). Launching from another cwd
 * therefore still finds dist/ instead of 404ing the SPA.
 */
function moduleDir(): string {
  // ESM (tsx dev): import.meta.url is reliable; __dirname may be undefined.
  // CJS bundle (dist/server.cjs): esbuild replaces import.meta, so __dirname
  // (the dist/ directory) is the fallback.
  const metaUrl = import.meta.url;
  if (metaUrl && metaUrl.startsWith("file:")) {
    return path.dirname(fileURLToPath(metaUrl));
  }
  return __dirname;
}

function resolveRepoRoot(): string {
  const cwd = process.cwd();
  if (fs.existsSync(path.join(cwd, "package.json"))) return cwd;
  return path.resolve(moduleDir(), "..");
}

export const REPO_ROOT = resolveRepoRoot();

// Business constants (kept in sync with src/constants.ts).
export const SHIPPING_THRESHOLD = 500;
export const SHIPPING_FEE = 50;
export const LOW_STOCK_THRESHOLD = 30;

/** Upper bound for client-controlled LIMIT clauses (inlined after validation). */
export const MAX_LIST_LIMIT = 100;

/** Bearer-token session lifetime. */
export const SESSION_TTL_MS = 24 * 60 * 60 * 1000;
