# Slop report 1 — 2026-06-11

Screenshots reviewed: **4** (desktop-fold.png, desktop-full.png, mobile-fold.png, mobile-full.png)

---

| # | Severity | Tell | Evidence | Suggested fix |
|---|---|---|---|---|
| 1 | **critical** | Three identical feature cards in a row, each with icon + title + two lines | `desktop-full.png` — "Qué hace" section: three windows (AHORROS DE AHORRO / METAS CON PARCEROS / CERO SERMONES) sit in an equal-width, equal-height row, each with a pixel icon + bold title + two lines of body text. Window chrome is present but the underlying rhythm is the ratified pattern. `mobile-full.png` confirms the same three in column. | Break the three-equal rhythm. Options within the Y2K window vocabulary: (a) make one window dominant — wider or taller — so it anchors the group; (b) offset one window so it overlaps another per the direction's "windows slightly overlapping like real windows" mandate; (c) collapse two into one window with tabs or a split pane. The window system is correct; the sizing equality is what triggers the tell. |

---

## Mascot set consistency (against style.json)

Four mascot images were reviewed against `style.json` spec:

- **Backdrop**: style.json mandates "transparent background always." All four renders use a chrome-blue studio backdrop. Direction.md overrides this intentionally ("windowed framing chosen instead" — 404 on gpt-image-1.5). Override is documented. No finding.
- **Character proportions**: Consistent across the four visible poses — chubby coin body, stubby arms, consistent face. Pass.
- **Lighting direction**: All four images show upper-left lighting with consistent specular highlights. Pass.
- **Camera angle**: 3/4 angle above eye-level is consistent across hero, El vibe row, and CTA poses. Pass.
- **CTA/bottom mascot (small inset)**: `desktop-full.png` bottom section and `mobile-full.png` show a fourth pose (waving/smaller). Proportions hold but the render reads slightly softer specular than the hero and El vibe poses — possibly a different generation batch. Not a slop-list violation but flag to Miguel: confirm all four images were generated in the same session with identical system prompt to prevent spec drift.

---

## Title bar gradient and ★ dingbats — period-correct assessment

Per the direction brief, these are documented Y2K artifacts. Judgment:

- **Gold/orange title bars** (`mobile-fold.png`, HOLA.BMP window; faint on desktop): Title bars using the brand accent color are an explicit period practice (Windows 98 active-window title, Mac OS 8/9 Platinum platinum bar). Used only on windows carrying the mascot's world, not universally. **Reads as period technique. Not a tell.**
- **★ dingbats in marquee ticker** (`mobile-fold.png` top strip): ASCII/symbol ornaments in ticker text are a period-correct typographic convention (BBS, early web marquees). Distinct from the ratified "Sparkle ✨ iconography to signal AI features." **Reads as period technique. Not a tell.**

---

## Proposed new tells

**`(proposed — lukas, 2026-06-11)`**
**"Equal-sized window grid masquerading as card grid"**: When the window-chrome pattern is applied to feature sections but all windows are rendered at identical dimensions in a flush row, the period-correct layout vocabulary collapses into the three-card tell. The window frame does not exempt the underlying spatial pattern. Proposed addition to the layout-tells section: *"Three or more windows/panels in a feature section rendered at equal size and equal spacing, regardless of chrome treatment."*

---

## Cross-project convergence check

| Dimension | lukas | taller-vega | cafe-morena | cifra | Verdict |
|---|---|---|---|---|---|
| Display typeface | Silkscreen | Switzer | Bricolage Grotesque | General Sans | No convergence |
| Body typeface | Verdana/Tahoma | EB Garamond | Epilogue | General Sans | No convergence |
| Ground color | #D8E4F5 chrome-blue | #F4F0E8 warm paper | #F5E9D0 cream | #FAFAF7 bone | No convergence |
| Action accent | #0000EE link-blue | ink text links | #E0452B tomato | #2440D6 signal blue | No convergence |
| Hero layout | Two-window OS boot | No headline/CTA fold | Illustrated stamp hero | Headline + product panel | No convergence |
| Purple/glassmorphism | None | None | None | None | Clean |

No cross-project convergence detected. Lukas is differentiated on every tracked dimension.

---

## Verdict

**FAIL** — 1 critical finding (three identical feature windows, ratified tell).

The Y2K vocabulary is otherwise correctly executed: window chrome, Silkscreen pixel type, Verdana body, chrome-blue desktop ground, link-blue CTA, gold/orange confined to mascot-touching UI, no Inter/Space Grotesk/purple/glassmorphism, no badge-above-hero, no generic centered layout. The single blocking issue is the three-equal-window rhythm in the "Qué hace" section, which must be broken before the page is considered clear.
