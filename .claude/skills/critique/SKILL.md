---
name: critique
description: Use when a build (full or per-section batch) is ready for review, before showing anything to the owner as final — the quality engine
---

# Critique — the quality engine (passes on live pixels AND code)

**The gate:** nothing is shown to the owner without a `critic` pass at zero criticals (`doctrine/gates.md` GATE 4). "Just a quick look" / "client is frustrated" are NOT exceptions — they are when it matters most.

**A critique without fresh, rendered review is invalid.** First action: `node scripts/capture.ts --url <dev-url> --name final-<n> --out $WORKSPACE/<project>/critiques/captures/` (+ per-page for multipage). The evaluator navigates the LIVE page (Playwright), not just static shots.

## Pass A0 — Deterministic detector (runs FIRST, must be clean)
`node engine/slop-detector/detect.mjs $WORKSPACE/<project>/site` — zero criticals REQUIRED before Pass A. It mechanically catches banned fonts/colors, emoji, **em-dashes in copy, and the Claude-coral / famous-brand palette**. Any critical → back to build, do not proceed. (The cheap backstop the BRAVA-v1 false-PASS proved we needed.)

## Pass A — Anti-slop (`critic` agent — a SEPARATE dispatch, never self-certified)
Dispatch the `critic` agent with fresh captures + `criterion/profiles/<owner>/slop-tells.md` + the project's `direction.md`. **The orchestrator/builder may NOT do this pass itself** — a PASS only counts when the dispatched, skeptical critic emits it with its **mandatory checklist filled** (hero-not-split · no famous-brand palette · no em-dashes · EVERY `direction.md` anti-list item verified absent · the rest of the blocklist). Writes `critiques/slop-report-<n>.md`, PASS/FAIL (FAIL if any critical). See `.claude/agents/critic.md`. In autonomous (`/webber`) runs this dispatch is the stand-in for the owner's eye — skipping it or self-grading is the exact GATE-4 failure mode (BRAVA v1).

## Pass B — The evaluator loop (the core engine)
The generator-evaluator loop: a separate skeptical evaluator (a dispatched agent pass, not a script) scores the build against the weighted 4-criterion rubric (`criterion/profiles/<owner>/rubric.md`) navigating the live page; the deterministic slop-detector (`engine/slop-detector/`) runs; iterate, keeping all versions and selecting the best by pairwise comparison, until every criterion clears its threshold. The rubric is CONTEXT-RELATIVE (judge fit-to-brief, not universal taste) and the judge-reliability mitigations are LAW (`research/vlm-critique.md`: separate-passes per viewport, 2× crops for type, pairwise WOW, reasoning-before-scores, WOW≤2 escalates to the human). The orchestrator owns the craft read personally.

## Pass C — Mechanics (`mechanic` + scripts)
`node scripts/mech-check.mjs` — WCAG contrast on token pairs, horizontal overflow at 320px, console errors, broken links, image weights, reduced-motion respected.

## Pass C2 — Motion, from CODE + recording (`motion` maker, Mode B — mandatory when scroll choreography exists)
B1 code review (pin arithmetic, layer stacking at intermediate scrub, Lenis↔ScrollTrigger wiring, competing tweens) + B2 recorded scroll-through. Verify the density bar — "only the hero moves" is a major finding.

## Pass D — The WOW gate (owner law)
After A-C, ask with fresh eyes: would a designer screenshot this for their moodboard? What is the ONE iconic element someone remembers? Weak → "correct but unremarkable" → BLOCKING; name the section lacking ambition and the reference that would fix it. The root-cause of accumulated craft findings is usually "falta de referenciación" — the fix list names REFERENCES to study, not just CSS edits.

## Pass E — Pre-client mechanics (owner checklist, `criterion/profiles/<owner>/criterion.md`)
Every nav/footer link clicked and resolving; the conversion form works end-to-end; brand visibility (logo legible, correct ground, one brand-scale moment); reference-application audit (every SOURCES.md steal findable in the build; animated steals trace to stolen CODE).

## Severity & loop
critical (ratified tell / broken layout / contract violation) blocks · major (fix before checkpoint 3) · minor (owner decides). Critical/major → back to build with the fix list → fresh captures → re-critique. Loop until A, B, C pass.

## Gate — Checkpoint 3
Package for the owner: final captures (desktop + mobile), the dev URL, reports summary, what changed since checkpoint 2. The owner's eye is the final word.
