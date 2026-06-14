# Sources Verified — Fetchability & URL Patterns

**Date:** 2026-06-11
**Method:** Direct WebFetch on homepage + one category/filter page per source (≤25 fetches).
**Purpose:** Mechanical reference for the bench skill — which sources can be fetched, how to hunt by industry/component.

---

## Status key

| Symbol | Meaning |
|--------|---------|
| `ok` | Homepage + category page both fetched with real content |
| `ok-home` | Homepage fetched; category page pattern confirmed but not individually tested |
| `blocked` | HTTP 403 or ECONNREFUSED — cannot fetch without browser/proxy |
| `js-only` | Page loads but content is JS-rendered, no real HTML returned |
| `paywalled` | Content behind login or subscription |
| `redirect` | Domain redirects elsewhere (new URL noted) |
| `dead` | Domain gone / ECONNREFUSED |

---

## Primary gallery sources

| Source | URL | Status | Category/filter URL pattern | Sample hunt query |
|--------|-----|--------|----------------------------|-------------------|
| **SiteInspire** | siteinspire.com | `ok` | `/websites/category/[slug]` · `/websites/popular/[today\|week\|month\|year]` · `/websites/page/[n]` | `/websites/category/minimal` · `/websites/category/e-commerce` · `/websites/category/use-of-animation` |
| **Lapa Ninja** | lapa.ninja | `ok-home` | `/category/[slug]/` (e.g. `/category/saas/`) · `/color/[color]/` · `/platform/[platform]/` · `/year/[year]/` | `/category/saas/` · `/category/fintech/` · `/category/agency/` |
| **Landing.love** | landing.love | `ok-home` | `/categories/[slug]/` · `/style/[slug]/` · `/collection/[tool]/` · `/platform/[platform]/` · `/page/[n]/` | `/categories/saas/` · `/categories/minimal/` · `/style/dark-mode/` · `/collection/gsap/` |
| **One Page Love** | onepagelove.com | `ok` | `/genre/[slug]` · `/sections` · `/page/[n]` | `/genre/landing-page` · `/genre/saas` · `/genre/portfolio` |
| **Minimal Gallery** | minimal.gallery | `ok-home` | `/tag/[slug]/` · `/templates/` · `/tools/` · `/page/[n]/` | `/tag/saas/` · `/tag/startup/` · `/tag/agency/` · `/tag/e-commerce/` |
| **Httpster** | httpster.net | `ok-home` | `/style/[slug]/` · `/type/[slug]/` · `/page/[n]/` | `/style/minimal/` · `/style/typographic/` · `/type/application-or-software/` · `/type/finance/` |
| **Landing Folio** | landingfolio.com | `ok-home` | `/inspiration/landing-page/[industry]` (e.g. `/saas`, `/fintech`, `/artificial-intelligence`) · `?color=[HEX]` · `/library/all/[framework]` | `/inspiration/landing-page/saas` · `/inspiration/landing-page/artificial-intelligence` |
| **Awwwards** | awwwards.com | `ok-home` | `/websites/` · `/websites/nominees/` · `/websites/sites_of_the_day/` · `/websites/[category]/` | `/websites/e-commerce/` · `/websites/portfolio/` · `/websites/webgl/` |
| **Dribbble** | dribbble.com | `ok-home` | `/shots/popular/[category]` · `/search/[term]` | `/shots/popular/web-design` · `/search/landing+page` · `/search/saas+dashboard` |
| **Webflow Showcase** | webflow.com/made-in-webflow | `ok-home` | `/made-in-webflow/[category]/popular` · cloneable filter: append `?cloneable=true` | `/made-in-webflow/portfolio/popular` · `/made-in-webflow/ecommerce/popular` |
| **Godly** | godly.website | `blocked` | Unknown — 403 on homepage. No category pattern confirmed. | Use browser or check for public RSS/API. |
| **Land-Book** | land-book.com | `blocked` | Unknown — 403 on homepage. Reportedly filter-heavy but unconfirmed via fetch. | Use browser or Composio Apify actor. |
| **Mobbin** | mobbin.com | `blocked` | Unknown — 403 on homepage. Product UI patterns, app/web organized by flow. | Requires authenticated session or Apify. |

---

## Component / per-section sources

| Source | URL | Status | Category/filter URL pattern | Sample hunt query |
|--------|-----|--------|----------------------------|-------------------|
| **Call to Idea** | calltoidea.com | `js-only / broken` | Homepage loads (JS-rendered). All direct component paths (`/footer`, `/nav`, `/testimonials`, `/pricing`) return 404. The homepage nav lists components but links resolve client-side only. | No reliable direct fetch URL. Browse via browser; use JS renderer if needed. |
| **21st.dev** | 21st.dev | `ok-home` | `/community/components/s/[category]` · `/community/components/featured` · `/community/components/newest` | `/community/components/s/hero` · `/community/components/s/button` · `/community/components/s/pricing` |

---

## Product UI / UX-flow sources

| Source | URL | Status | Category/filter URL pattern | Notes |
|--------|-----|--------|----------------------------|-------|
| **Built for Mars** | builtformars.com | `ok-home` | `/case-studies` · `/ux-bites` | Paywalled beyond previews (BFM+ subscription). Free: case study titles/summaries. |
| **Page Collective** | pagecollective.com | `redirect → dead for bench use` | Permanently redirects to **pageflows.com** (paywalled UX flows, $8–13/mo). Not a free gallery source. Remove from bench rotation. |
| **Nicely Done Club** | nicely.done.club | `dead` | ECONNREFUSED — domain/server not responding. Remove from bench rotation until confirmed restored. | |

---

## SaaS-specific sources

| Source | URL | Status | Category/filter URL pattern | Notes |
|--------|-----|--------|----------------------------|-------|
| **SaaS Landing Page** | saaslandingpage.com | `blocked` | 403 on homepage — cannot fetch. | Browser only. |

---

## Component/build libraries (in-session MCP, not fetch targets)

These are used in-session via tools, not fetched by the bench skill.

| Source | Access method | Notes |
|--------|--------------|-------|
| **21st.dev / Magic MCP** | `mcp__magic__*` tools | Component builder, inspiration, refiner — all in-session |
| **shadcn/ui** | `vercel:shadcn` skill | Architecture baseline |
| **Aceternity UI** | Direct read at ui.aceternity.com | Motion components — audit for slop before use |

---

## Unverified leads from RESEARCH.md §3 — one-line status

| Lead | Verdict |
|------|---------|
| **designlang** (RESEARCH.md: "native MCP server + Claude Code integration") | **Confirmed and mature.** Repo: `Manavarya09/design-extract` (the two names are the same project). 3.2k stars, 32 releases, latest v12.15.0 (2026-05-21). Ships MCP server, Claude Code plugin, VS Code extension, Figma plugin, DTCG tokens, Tailwind + shadcn config, WCAG scoring. High-priority complement to dembrandt — broader emitter surface (iOS, Android, Flutter). |
| **screenshot-to-code** (github.com/abi/screenshot-to-code) | **Confirmed and very mature.** 72.9k stars, 1,334+ commits, supports HTML+Tailwind/CSS, React+Tailwind, Vue+Tailwind, Bootstrap, Ionic. Self-hosted with OpenAI/Anthropic/Gemini keys; hosted at screenshottocode.com. Useful for reverse-engineering reference components from screenshots. |
| **Manavarya09/design-extract** | **Same project as designlang above** — the GitHub user `Manavarya09` owns the `design-extract` repo, which is the designlang tool. Not a separate project. |

---

## Recommended bench hunt order (fetchable-first)

1. **SiteInspire** — `/websites/category/[slug]` — reliable HTML, rich categories
2. **Lapa Ninja** — `/category/[slug]/` + `/platform/[platform]/` — 7,300+ entries, industry tags
3. **Landing.love** — `/categories/[slug]/` + `/style/[slug]/` + `/collection/[tool]/` — motion-heavy, good for animation refs
4. **One Page Love** — `/genre/[slug]` — strong for landing/single-page
5. **Minimal Gallery** — `/tag/[slug]/` — taste-led, low noise
6. **Httpster** — `/style/[slug]/` + `/type/[slug]/` — dual axis (style + industry)
7. **Landing Folio** — `/inspiration/landing-page/[industry]` — best for industry-specific landing refs
8. **Awwwards** — `/websites/[category]/` — high signal but JS-heavy; use for award-tier bar-setting
9. **21st.dev** — `/community/components/s/[category]` — per-component inspiration
10. **Call to Idea** — browser only (JS-rendered); not fetchable but manually useful for per-component stealing

**Hard-blocked (browser/Apify only):** Godly, Land-Book, Mobbin, SaaS Landing Page.
**Dead/redirect:** Nicely Done Club (dead), Page Collective (→ paywalled pageflows.com).
