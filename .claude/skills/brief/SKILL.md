---
name: brief
description: Use when The Webber receives a website request — a new site, a landing, or a change to an existing project — before any assessment or design work
---

# Brief — the interview loop

Interview the client the way a senior designer does: extract everything needed to design well, one question at a time, and **keep asking until the completeness contract holds**. Spec-driven discovery, not a form.

**The phase contract** (what "complete" means — the 10 domains, the score map, the audience-insight requirement, the verifier gate): `doctrine/pipeline.md` §A. **The owner's brief laws** (score map, paired-references move, never-conservative, the ONE conversion goal): `criterion/profiles/<owner>/criterion.md` §1.

## Mode detection
- **New site** → full interview.
- **Change request** (a `$WORKSPACE/<project>/` exists) → load its `brief.md` + `direction.md`, interview ONLY the delta (what changes, why, what must NOT change). Output an amended brief with a changelog section.

## Protocol
- ONE question per message, multiple-choice (AskUserQuestion) with a recommended option where possible; open-ended only when choices constrain unfairly.
- Push back like a designer: if the client wants everything, find the ONE conversion goal.
- Cover the 10 domains in `doctrine/pipeline.md` §A. Skip domains already answered unprompted.
- When tone/territory is fuzzy, run the paired-references move (2-4 rounds of "this or this — why?" with real screenshots).

## Output — `$WORKSPACE/<project>/brief.md`
Frontmatter (`project`, `date`, `mode: new|change`), one digested section per domain (not transcribed), the SCORE MAP, the written audience insight, and a final **Design implications** section (3-6 bullets translating answers into design constraints).

**The brief records CLIENT content only** — what the client wants, loves, hates, as territories/sensations. Do NOT restate system laws (e.g. "consult references fresh") or pre-name library references inside it: those are the system's job, brought automatically by the bench per `doctrine/principles.md`. A system law repeated in a project artifact is the duplication this harness exists to kill.

## Gate
Verifier confirms the completeness contract (§A). Then present the brief to the human (client role) for OK. Record approval date in frontmatter. Do not proceed to assessment until approved.
