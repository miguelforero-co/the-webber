# Assessment — Taller Vega

## Salvage inventory

| Item | Status | Verdict |
|---|---|---|
| Copy | Project names/locations/years exist; descriptions missing | **rework** — short factual Spanish copy to be written during build |
| Photography | ~40 professional photos, 9 projects (synthetic: stand-ins must be produced for the test) | **keep** — the site's protagonist |
| Logo & manual | Wordmark only, no manual; client open to site defining typographic identity | **rework** — set wordmark in the site's display face |
| Current site | None (Instagram only) | n/a |
| Domain/analytics | None binding | n/a |

**Overall: from scratch** (evergreen).

## Stack decision

**Plain HTML/CSS/JS — zero build step.** The brief is a single long-scroll page, static-first, with one considered motion idea (slow image reveals — achievable with CSS transitions + a 20-line IntersectionObserver). No content collections, no component reuse across pages, no React-ecosystem need, updates twice a year. Astro would add a build step for nothing; Next.js would contradict the client's "nothing that feels like a tech startup". If the project-archive subpage arrives later, that is one more static page — still no upgrade needed.

## Open gaps (content to produce)

1. **Photography stand-ins (test run only):** the synthetic client's 40 photos don't exist. Produce 6-8 architectural photographs via the image pipeline (photographic realism → routed per global table) — brick/concrete/timber Colombian-savanna architecture, consistent light. Real client would supply these.
2. **Spanish copy:** 9 project entries (name, location, year, 1-2 factual lines) + studio statement (~80 words) + contact prompt. Written at build, critiqued with the same severity as layout.
3. No illustration phase needed — photographic site.
