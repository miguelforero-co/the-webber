---
phase: 07-invocable-distribution
reviewed: 2026-06-15T00:00:00Z
depth: standard
files_reviewed: 10
files_reviewed_list:
  - bin/install.js
  - capabilities/claude/capability.json
  - capabilities/codex/capability.json
  - engine/verify/clean-test.mjs
  - entrypoints/AGENTS.md
  - entrypoints/CLAUDE.md
  - tests/agents-md.test.mjs
  - tests/gate-cli-portable.test.mjs
  - tests/install-claude.test.mjs
  - tests/install-multi-agent.test.mjs
findings:
  critical: 0
  warning: 4
  info: 4
  total: 8
status: issues_found
---

# Phase 7: Code Review Report

**Reviewed:** 2026-06-15T00:00:00Z
**Depth:** standard
**Files Reviewed:** 10
**Status:** issues_found

## Summary

Reviewed the invocable-distribution installer (`bin/install.js`), the two JSON capability descriptors, the universal/Claude entrypoints, the extended clean-test, and four integration tests. The installer is well-structured: built-ins only, descriptor-driven, marker-guarded merges, and `dereference:false` on `cpSync` to neuter symlink redirection. The security posture is sound in the common case — no command interpolation of user strings (the hook command is built from validated absolute paths), JSON merges preserve user-authored entries, and the entrypoint merge never blind-overwrites.

The findings are concentrated in two areas: (1) the path-safety guards in `resolveConfigHome` and `stageCore` do not actually constrain what their comments claim — the `..`-escape branch is unreachable, a relative env override silently resolves against cwd, and the `startsWith` containment check is vulnerable to sibling-prefix collision; and (2) a contract drift between the codex descriptor (which declares `convertToCodexSkill` and a `codex` hook-events dialect) and the installer (which unconditionally generates a Claude-format adapter and writes a Claude-shaped `Stop` hook into `codex-hooks.json`). None of these are exploitable as a remote/injection vector — they are robustness and correctness gaps in code whose comments assert stronger guarantees than the code delivers.

## Warnings

### WR-01: `..`-escape guard in `resolveConfigHome` is unreachable; relative env override silently resolves against cwd

**File:** `bin/install.js:90-96`
**Issue:** The guard claims (T-7-02) to "refuse anything that isn't a concrete absolute path" and to reject a `..`-escape. But `resolve()` always (a) collapses every `..` segment and (b) returns an absolute path. Verified empirically: `resolve('/home/user/../etc/x')` → `/home/etc/x` (no `..` remains, `isAbsolute` true), and `resolve('relative/path')` → `<cwd>/relative/path` (absolute). Therefore both conditions `!isAbsolute(resolved)` and `resolved.split(...).includes("..")` are effectively dead code for any input — the guard can never fire. The real risk it was meant to stop is unaddressed: a relative `CLAUDE_CONFIG_DIR=foo` (or `CODEX_HOME=foo`) silently resolves against the installer's cwd and writes the staged core there, rather than being rejected as non-absolute. The intended invariant — "the override must be an absolute home" — should be checked on the *raw* candidate, before `resolve()` normalizes it away.
**Fix:**
```js
const resolved = resolve(candidate);
// Reject a non-absolute override BEFORE resolve() masks it (resolve always returns absolute).
if (!isAbsolute(candidate)) {
  throw new Error(`refusing non-absolute config home: ${candidate}`);
}
// Reject a literal `..` in the *raw* candidate (resolve() collapses it, so check pre-resolve).
if (candidate.split(/[\\/]/).includes("..")) {
  throw new Error(`refusing config home with .. segment: ${candidate}`);
}
return resolved;
```

### WR-02: `startsWith` containment check is vulnerable to sibling-prefix collision

**File:** `bin/install.js:115, 123` (also mirrored in `wireGateHook`/snapshot logic conceptually)
**Issue:** The out-of-home guard uses `resolve(dest).startsWith(resolve(stagedRoot))`. A path-prefix `startsWith` accepts sibling directories that merely share a string prefix. Verified: with `stagedRoot=/home/user/.claude/the-webber`, the path `/home/user/.claude/the-webber-evil/x` passes `startsWith` and would NOT be rejected. In the current code `dest` is always `join(stagedRoot, rel)` so this is not presently triggerable, but the check is the declared defense-in-depth boundary (T-7-04) and should be correct on its own terms — otherwise a future change to how `rel`/`dest` is computed could silently defeat it.
**Fix:**
```js
const within = (root, p) => {
  const rel = relative(resolve(root), resolve(p));
  return rel === "" || (!rel.startsWith("..") && !isAbsolute(rel));
};
if (!within(stagedRoot, dest)) throw new Error(`refusing out-of-home dest: ${dest}`);
```
(Add `relative` to the `node:path` import.)

### WR-03: Installer always emits a Claude-format adapter and Claude-shaped `Stop` hook even for the Codex runtime, ignoring the descriptor's declared converter and hook dialect

**File:** `bin/install.js:240` (`generateClaudeAdapter` called unconditionally), `bin/install.js:213` (Claude `Stop`/`matcher` shape written into any surface)
**Issue:** The codex descriptor declares `artifactLayout.global[].converter: "convertToCodexSkill"` and `hookEvents: "codex"` (`capabilities/codex/capability.json:8,12`), signaling a per-runtime adapter format and hook-event dialect. But `install()` calls `generateClaudeAdapter(configHome)` for every runtime and `wireGateHook` writes a Claude-shaped entry (`{ matcher: "*", hooks: [{ type: "command", … }] }` under `cfg.hooks.Stop`) into whatever file the surface names — including `codex-hooks.json`. So the Codex home receives a Claude-format `SKILL.md` and a Claude-schema hook config. The integration test (`tests/install-multi-agent.test.mjs`) only asserts the `@`-include resolves on disk and the core is byte-identical — it never validates that the Codex hook config matches Codex's actual schema or that the converter contract is honored. This is a contract drift: the descriptor advertises capabilities the installer does not implement, so the generated Codex hook config is likely inert or malformed against the real Codex runtime. The comment at `bin/install.js:237-239` rationalizes the shared generator as "runtime-neutral," but that directly contradicts the descriptor's own `converter` field.
**Fix:** Either (a) honor the descriptor — dispatch on `descriptor.runtime.artifactLayout.global[].converter` and `hookEvents` to produce the correct per-runtime shape, or (b) if MVP intentionally ships only the Claude shape, remove/neutralize the misleading `converter` and `hookEvents` fields from the codex descriptor and add a comment that the hook surface is Claude-schema-only at MVP, so the descriptor does not over-promise. Whichever path, add a test assertion that the written `codex-hooks.json` conforms to Codex's expected schema (not the Claude `Stop` shape) before relying on the hook as a live net.

### WR-04: `JSON.parse` of an existing settings file silently swallows a corrupt-config error, discarding the user's file

**File:** `bin/install.js:216-218`
**Issue:** When merging into an existing `settings.json`/`codex-hooks.json`, a parse failure is caught and `cfg` is reset to `{}` (`catch { cfg = {}; }`). The subsequent `writeFileSync` then overwrites the file with a fresh config containing only the managed hook — silently destroying whatever the user had (even if it was valid JSON with a trailing comment, a BOM, or a transient partial write). This is the one place the installer can lose user data, and it does so without warning. The marker-guarded design everywhere else is specifically to avoid this.
**Fix:**
```js
if (existsSync(dest)) {
  const raw = readFileSync(dest, "utf8");
  try {
    cfg = JSON.parse(raw);
  } catch (e) {
    throw new Error(
      `refusing to overwrite unparseable ${fileName} (would lose user config): ${e.message}. ` +
      `Fix or remove ${dest} and re-run.`
    );
  }
}
```
At minimum, back up the unparseable file (`dest + ".bak"`) before replacing it, and log a warning to stderr.

## Info

### IN-01: `selectRuntimesFromArgs` silently ignores unknown `--flags`

**File:** `bin/install.js:48-56`
**Issue:** Any `--flag` not matching an available capability id (or `all`) is silently dropped. `node bin/install.js install --clade` (typo) selects zero runtimes and falls through to the generic `usage:` exit 2 with no indication that the flag was unrecognized. A user who fat-fingers `--cluade` gets a bare usage line, not "unknown runtime: cluade".
**Fix:** Collect non-matching flags (excluding `all`) and, when none resolve, print which flags were unrecognized alongside the list of available runtimes, e.g. `unknown runtime(s): cluade. available: claude, codex`.

### IN-02: Comment at `bin/install.js:129-130` and `generateClaudeAdapter` name are now misnomers for the multi-agent path

**File:** `bin/install.js:129-151`
**Issue:** The function is named `generateClaudeAdapter` and its comment describes a "Claude SKILL adapter," yet `install()` uses it for every runtime including Codex (tied to WR-03). The naming makes the multi-agent behavior harder to reason about and obscures the WR-03 drift. If the shared generator is intentional, rename to `generateSkillAdapter` and update the comment; if not, see WR-03.
**Fix:** Rename to `generateSkillAdapter` and adjust the doc comment to state it serves all runtimes (or split per-converter).

### IN-03: `hookEvents` and `configFormat` descriptor fields are declared but never read by the installer

**File:** `capabilities/claude/capability.json:5,13`, `capabilities/codex/capability.json:5,12`; consumed (or not) in `bin/install.js`
**Issue:** `configFormat` (`settings-json` / `toml`) and `hookEvents` (`claude` / `codex`) appear in both descriptors but no code path in `bin/install.js` reads them — the installer keys only off `entrypoint`, `configHome`, and `hooksSurface`. Notably `codex` declares `configFormat: "toml"` yet the hook merge writes JSON into `codex-hooks.json`. Unused descriptor fields read as planned-but-unimplemented surface and invite the WR-03 mismatch.
**Fix:** Either wire these fields into the dispatch (preferred — they encode real per-runtime differences) or annotate them as reserved-for-future in a descriptor README so a reader does not assume they are honored.

### IN-04: Adapter and entrypoint writers do not apply the out-of-home dest guard that `stageCore` does

**File:** `bin/install.js:148-149` (`generateClaudeAdapter` dest), `bin/install.js:167-183` (`writeEntrypoint` dest), `bin/install.js:208` (`wireGateHook` dest)
**Issue:** `stageCore` validates every dest stays under the staged root (T-7-04), but the adapter/entrypoint/hook writers build their dest from `configHome` + a literal subpath without the same containment assertion. `configHome` is already validated by `resolveConfigHome`, so this is not currently exploitable, but the defense is applied inconsistently — a reader cannot tell whether the omission is deliberate. For symmetry and to make the boundary uniform, the same `within(configHome, dest)` check (see WR-02) could guard these three writes.
**Fix:** Apply the corrected containment helper from WR-02 to the adapter, entrypoint, and hook dest paths, or add a one-line comment explaining why these are trusted (dest is a fixed literal under an already-validated home).

---

_Reviewed: 2026-06-15T00:00:00Z_
_Reviewer: Claude (gsd-code-reviewer)_
_Depth: standard_
