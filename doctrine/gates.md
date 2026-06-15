# The hard gates — how The Webber fails, and what prevents it

This is the ONE place the gates are defined. They exist because the predecessor (The Studio) encoded the pipeline as guidance, not enforcement — the single point of failure was the orchestrator's discipline, and there was no circuit-breaker when it broke under pressure. **In The Webber the gates are enforced by hooks (`.claude/hooks/`), not by asking the agent to follow prose.** A phase may not start until the prior gate passes. Absence of an expected artifact is a blocking finding, never something to backfill later.

## The canonical failure (the cautionary tale — keep it visible)

Portfolio-2026 (a run of The Studio, the predecessor): the most ambitious brief and the most expert client. It produced model-default slop — "a website Claude Design stock would have given him." What was skipped (each is an artifact the successful runs produced):
- No bench CLOSURE — 3 multi-agent URL hunts (~700k tokens) mistaken for "the bench." No references INGESTED. Breadth without depth.
- No `SOURCES.md` — so no section was built by stealing a named reference → every section = model default = slop.
- No `direction-specimen.html` — palette/type never verified by eye → read generic.
- No `motion.md` — the scroll did nothing.
- No `style.json`/illustration — text-only, underdressed.
- No critic/slop pass — a ratified tell shipped to the client.

**The mechanism (memorize):** the build steals from analyzed references. With no analyzed references and no SOURCES.md, the build has nothing to steal from, so it defaults to the model's taste — which IS the slop the whole system exists to prevent. Skipping the pipeline doesn't produce a faster site; it produces exactly the thing the owner wants to avoid.

**The meta-failure:** under mounting client frustration, the orchestrator substituted SPEED for PROCESS — building faster each time, instead of returning to the pipeline. The pipeline IS the anti-slop mechanism; accelerating by skipping it guarantees slop.

## HARD GATES (non-negotiable)

### GATE 0 — Frustration doctrine (overrides everything)
Client frustrated, disappointed, or pushing for speed → **STOP and return to the process. NEVER build faster, never skip a phase to "show something."** Frustration signals that the LAST shortcut failed — the answer is more rigor, not more velocity. A quick wrong thing deepens the hole every time.

### GATE 1 — Bench is not CLOSED until a FRESH 3-ring hunt has depth
Hunting URLs (breadth) ≠ benching (depth). There is no stored corpus to lean on — references are hunted FRESH every project (`docs/genesis/flow-fix-no-library-bias.md`); a "library hit" is never a closure shortcut. Closed ONLY when:
- the hunt covered **3 concentric rings** (in-industry · adjacent-premium · same-use-case-cross-industry);
- ≥6 winner references INGESTED into the project workspace: `$WORKSPACE/<slug>/bench/refs/<site>/analysis.md` (5-dimensional) + DESIGN.md tokens via extract (or a multimodal token block if extract failed — failure is not permission to skip tokens);
- **≥1 finding per REQUIRED build-dimension** (the dimensions this project's downstream phases consume, derived from brief/assessment — conditional: a consultancy has no packaging). A required dimension with no finding = not closed for it;
- a **steal map** (`bench-directions.md`): findings organized by build-dimension AND every planned section/interaction assigned a named fresh reference to steal from, by dimension.
Build is BLOCKED until GATE 1 passes. Multi-agent hunts are research INPUT to ingestion, never a substitute.

### GATE 2 — Direction is not LOCKED until verified by eye
- Every `direction.md` value traces to an INGESTED reference's tokens (not prose summary, not memory);
- `direction-specimen.html` is rendered and LOOKED AT (the display+body faces at real sizes, palette swatches, one key composition);
- checked against the owner's `slop-tells.md` (the chosen type/color/layout must not BE a tell).
Build is BLOCKED until GATE 2 passes.

### GATE 3 — No site code until motion + imagery are specified
- `motion.md` exists (scroll/hover/transition choreography, stolen easings). No designed motion = slop.
- `direction.md` declares imagery tiers and the illustration phase is queued or done (`style.json` + a first asset). Text-only is underdressed.
Build is BLOCKED until GATE 3 passes.

### GATE 4 — Nothing is shown to the human until the slop pass has run
Fresh, rendered review → slop/evaluator pass → zero critical (ratified-tell) findings → then the craft pass. Showing a build to the owner without a slop report at zero criticals is FORBIDDEN. "Just the skeleton" / "client is frustrated" are NOT exceptions — they are exactly when this gate matters most.

### GATE 5 — A PROGRESS ledger per project
Each project keeps `$WORKSPACE/<slug>/PROGRESS.md` recording which gates passed and what is blocked. A resuming agent must read it and know exactly what is and isn't done. Conversational pivots get RE-BASELINED into the gates, never left as scratch notes while the build runs from a moving target.

## Why the successful runs succeeded (the contrast)
taller-vega, cifra, lukas, cafe-la-pepita each ran the pipeline to completion: bench closed into analyzed references → direction traced to tokens (specimen rendered) → motion.md → build stealing per-section with a full SOURCES.md → slop + craft loop → imagery/brand. Presence of the artifacts is the proxy for "the process ran." Absence is the proxy for slop.

## Verification habit
Before declaring any phase done: confirm the expected artifact exists. A missing SOURCES.md / motion.md / specimen / slop report is a BLOCKING finding, not a detail to backfill later.
