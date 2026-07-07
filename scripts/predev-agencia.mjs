#!/usr/bin/env node
/**
 * Em monorepo m2z-core: builda @agencia/m2z-control e m2z-dashboard antes do dev.
 * Em repo standalone (Vercel/CI): pacotes vêm do GitHub Packages já buildados — no-op.
 */
import { existsSync, readFileSync } from "node:fs";
import { execSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
let dir = join(here, "..");

for (let i = 0; i < 6; i++) {
  const ws = join(dir, "pnpm-workspace.yaml");
  if (existsSync(ws)) {
    const text = readFileSync(ws, "utf8");
    if (/clientes\/\*/.test(text) || /shared\/\*/.test(text)) {
      execSync(
        "pnpm --filter @agencia/m2z-control build && pnpm --filter @agencia/m2z-dashboard build",
        { cwd: dir, stdio: "inherit" },
      );
      process.exit(0);
    }
  }
  const parent = dirname(dir);
  if (parent === dir) break;
  dir = parent;
}
