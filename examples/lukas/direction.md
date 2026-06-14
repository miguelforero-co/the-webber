---
project: lukas
direction: Lukas OS
approved: 2026-06-11 (territory set by Miguel: Y2K/retro digital + mascot)
---

## Stance

The page is a Y2K operating system desktop where Lukas (the coin mascot) lives. Window chrome, beveled buttons, pixel type, a marquee ticker — period-correct artifacts as a SYSTEM, not a filter. Under the play: real fintech clarity (the Cash App lesson — boldness with trust intact). The unforgettable move: the site boots — windows open in sequence and the mascot greets you from his own window.

## Palette

| Role | Hex | Source |
|---|---|---|
| desktop (ground) | #D8E4F5 | mascot backdrop chrome-blue; period CGI studio tone |
| window chrome | #F2F2F2 / #FFFFFF | classic OS surface (poolsuite window inventory) |
| ink | #111111 | poolsuite black-on-cream register, on our blue |
| hyperlink (action) | #0000EE | cash.app extracted PRIMARY — the original web link blue, period-correct AND conversion color |
| coin gold / hot orange | #FFC838 / #FF7A00 | the mascot's own inks (style.json) — accents and bevel highlights only |

**Dominance:** desktop blue ground; white windows carry content; #0000EE exclusively for links/CTA (mercury single-accent law in Y2K skin); gold/orange only where the mascot's world touches UI (bevels, title bars).

## Typography

- **Display & UI labels: Silkscreen** (Google) — pixel face, the poolsuite mechanism (pixel type as identity) with a free face. Display BIG (clamp 40-88px) and labels small (11-13px).
- **Body: Verdana, Tahoma, system sans stack** — zero-load AND genuinely period-correct (the fonts Y2K was actually read in). 15-16px/1.55.
- Scale: 11 / 13 / 15 / 22 / clamp(40-88). No serif anywhere.

## Grid & spacing

Windows are the grid: content lives in chrome panels (title bar + bevel border) arranged on the desktop, slightly offset/overlapping like real windows — never a neat card grid. Container 1100px. Spacing 8/16/24/40/72. Bevels: 2px outset light/dark (#FFFFFF / #8FA3BF) — one consistent bevel vocabulary.

## Motion language

Period choreography: (1) boot sequence — windows open staggered 120ms with a 1-frame scale snap (no smooth ease: steppy, period-correct); (2) marquee ticker (CSS animation) with app one-liners; (3) buttons depress on :active (bevel inverts); (4) mascot window: gentle 3s bob. Cursor: default system — no custom cursor (heaviness). Reduced-motion: no boot, no marquee scroll, no bob.

## Imagery

Lukas mascot set (4 poses, gpt-image-2, chrome-blue backdrop) framed INSIDE window chrome — the backdrop reads as the window's content area. NOTE: global routing table lists gpt-image-1.5 for transparency but that endpoint does not exist on this fal account (404) — windowed framing chosen instead; flag to Miguel to update the global table.

## Anti-list

1. Not a modern SaaS page wearing a Y2K costume: no soft shadows, no 16px radius, no glassmorphism.
2. No bank blue (#0000EE is LINK blue, used as link), no gradient meshes, no purple.
3. No neat 3-card grid — windows, unequal, offset.
4. No Inter/Space Grotesk/Bricolage/Switzer/General Sans (decisions-log).
5. No modern hyperreal 3D mascot rendering; period CGI only.
6. No emoji (pixel-style hand-drawn SVG icons if needed); no sparkles.
7. Trust kept honest: waitlist promises only what exists (pre-launch).

## Decisions-log check

Display Silkscreen (new), body Verdana stack (new), anchor chrome-blue desktop + hyperlink blue (new), hero = mascot-in-window boot sequence (new). No reuse from taller-vega/cafe-morena/cifra. Row appended `in progress`.
