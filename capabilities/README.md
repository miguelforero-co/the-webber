# Capability registry

Each `capabilities/<id>/capability.json` is the single source for how a runtime is installed.
Adding a runtime is adding one descriptor here — `bin/install.js` never branches on a runtime id
(`listCapabilities()` enumerates this directory; `--all` installs every descriptor it finds).

## Fields the installer consumes today

| Field | Used by | Meaning |
|-------|---------|---------|
| `runtime.configHome` | `resolveConfigHome` | Where the runtime keeps its config home (`kind`, `name`, `env` override). |
| `runtime.entrypoint` | `writeEntrypoint` | Filename of the marker-guarded entrypoint written into the home (`CLAUDE.md` / `AGENTS.md`). |
| `runtime.hooksSurface` | `wireGateHook` | `settings-json` → wire the optional Claude-schema `Stop` hook; `none` → no hook (CLI gate only). |

## Reserved / declarative fields (NOT yet consumed)

`configFormat`, `hookEvents`, `commandStyle`, and `artifactLayout` (including `converter`) are design
vocabulary describing each runtime's native shape. They are **not read by the installer at MVP** —
they document intent and reserve the surface for future per-runtime formatting. Do not assume a
behavior is implemented just because a descriptor declares it; check `bin/install.js`.

## Hooks and gate authority

The **CLI `gate-check.mjs` is the primary gate authority on every runtime** — the optional Stop hook
is only a convenience net. At MVP the only validated native hook surface is Claude's `settings.json`
(`hooksSurface: "settings-json"`). Codex's real hook dialect is TOML-shaped and is **not implemented
yet**, so its descriptor sets `hooksSurface: "none"`: Codex installs the staged core, the neutral
SKILL adapter, and `AGENTS.md`, and relies on the CLI gate. Writing a Claude-shaped `codex-hooks.json`
would be inert against the real Codex runtime, so the installer does not. A native Codex hook surface
is deferred (RESEARCH §7.3 — hook-degradation hardening).

## The SKILL adapter is runtime-neutral

`generateSkillAdapter` emits one thin markdown `SKILL.md` whose `@`-includes point at the staged core.
Every supported runtime reads markdown skill files natively, so a single generator serves all
descriptors. The `artifactLayout[].converter` field is reserved for a future runtime that needs a
different adapter shape.
