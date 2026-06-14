// Design-token extraction via dembrandt → library/references/<slug>/DESIGN.md
// Usage: node scripts/extract.ts --url <url> --name <slug> [--mobile] [--dark-mode]
// On failure exits 2 with {"ok":false,...,"fallback":"multimodal"} so the bench
// skill knows to fall back to screenshot-based multimodal token reading.

import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readdirSync, copyFileSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";
import { tmpdir } from "node:os";

const args = process.argv.slice(2);
const get = (flag: string) => {
  const i = args.indexOf(`--${flag}`);
  return i >= 0 ? args[i + 1] : undefined;
};
const url = get("url");
const name = get("name");
if (!url || !name) {
  console.error("Usage: node scripts/extract.ts --url <url> --name <slug> [--mobile] [--dark-mode]");
  process.exit(1);
}
const refDir = join("library", "references", name);
mkdirSync(refDir, { recursive: true });
const bin = resolve("node_modules", ".bin", "dembrandt");
const workDir = mkdtempSync(join(tmpdir(), `dembrandt-${name}-`));

const extraFlags = ["mobile", "dark-mode", "slow"].filter((f) => args.includes(`--${f}`)).map((f) => `--${f}`);

try {
  execFileSync(bin, [url, "--design-md", "--save-output", ...extraFlags], {
    cwd: workDir,
    stdio: ["ignore", "inherit", "inherit"],
    timeout: 300000,
  });
  const found = (readdirSync(workDir, { recursive: true }) as string[])
    .map(String)
    .find((f) => f.endsWith("DESIGN.md") || f.endsWith("design.md"));
  if (!found) throw new Error("dembrandt ran but produced no DESIGN.md in " + workDir);
  copyFileSync(join(workDir, found), join(refDir, "DESIGN.md"));
  console.log(JSON.stringify({ ok: true, url, name, design: join(refDir, "DESIGN.md") }));
} catch (err) {
  console.log(JSON.stringify({ ok: false, url, name, error: String(err).slice(0, 300), fallback: "multimodal" }));
  process.exit(2);
} finally {
  rmSync(workDir, { recursive: true, force: true });
}
