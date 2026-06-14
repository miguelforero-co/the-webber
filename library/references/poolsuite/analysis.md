---
industry: entertainment / music streaming
style: Y2K retro-digital, desktop OS simulation
source: https://poolsuite.net/
analyzed: 2026-06-11
---

# Poolsuite FM — design analysis

## Overall direction

Poolsuite commits fully to a 1990s–early-2000s desktop OS aesthetic — not as pastiche layered on top of a conventional layout, but as the primary structural logic. The entire site is a simulated Windows/Mac hybrid environment: a floating media player window sits centered on a matte blush-pink desktop wallpaper, a taskbar docks at the bottom, and a menu bar floats at the top with a live clock reading "THU 11 JUN 1997." The bet is that nostalgia-as-interface creates deeper engagement than novelty branding would — users are operating a pretend machine, not scrolling a marketing page. The pink desktop field is intentionally empty and wide, emphasizing the floating window as precious object. On mobile the same logic holds: the player window fills most of the screen, the taskbar truncates to a horizontally scrollable icon dock, and the OS frame shrinks but never disappears.

## Hero

The hero is the player window itself — no headline, no brand copy above the fold, no CTA anywhere in the center. The window chrome (title bar with close/minimize buttons at top-left, "POOLSUITE" wordmark at top-right) frames a video viewport playing a VHS-quality clip. Below the video: a now-playing strip with track name, a transport controls row (play/stop/skip with pixel-correct button borders), and a channel selector bar with a "LIVE" badge. The hierarchy is functional rather than promotional — the product is immediately usable, not described.

Desktop: the player window is roughly 580px wide, centered in a ~1400px viewport with pink field visible on both sides. The negative space is aggressive — the window feels like a jewel in an empty display case.

Mobile: the window expands to nearly full viewport width, collapsing the empty pink field. The taskbar becomes a left-right scrollable icon rail at the bottom. The menu bar loses the clock detail and keeps only the logo glyph and "BECOME A MEMBER" pill — stripping the fiction to what fits.

## Navigation

Navigation is delivered through two simultaneous systems that mimic a real OS: a top menu bar (fixed, contains logo glyph and auth action) and a bottom taskbar with icon-and-label pairs (Player, Newsroom, Mixtapes, Members, Events, Instagram, Vacation, Guestbook, Settings). Each taskbar item is a distinct pixel-illustrated icon inside a square cell with a 1px raised-bevel border — clicking launches a new "window" section rather than scrolling. This is not hamburger navigation and not a horizontal link bar; it is a genuine dock metaphor. On mobile the dock scrolls horizontally and the icons scale down but retain their illustrated character; no items collapse into a dropdown.

## Typography system

Three custom pixel/display faces do all expressive work:

- **Pixelated Times New Roman** (32px, weight 400, line-height ~0.47–1.0): used for window titles and primary identifiers. A pixel-rasterized serif that reads as both legible and period-correct — the contradiction of a serif made chunky.
- **Pixolde** (16px, weight 400/700, line-height 0.87–1.5): the workhorse pixel font for labels, channel names, transport text, and metadata. Tight and utilitarian.
- **ChiKareGo2** (16px, weight 400): used for smaller status text and data labels — a squarish pixel font with game-console associations.
- **Ishmeria** (16px): appears in select label contexts; a narrower pixel variant.
- **Everyday** (8–10px): micro-text for the smallest interface labels, maintains legibility only as pixel-hinted type.
- **ui-sans-serif** (16px): a system fallback used only for supplementary body copy — the single concession to readability over atmosphere.

Scale logic is deliberately flat: nearly everything sits at 16px or 32px. Contrast comes from font choice (pixel serif vs. pixel sans) rather than size jumps. No large display headings exist — the site refuses the conventional landing-page headline.

## Color usage

The palette is aggressively minimal: warm blush (#F9F0E9) as the desktop field and player shell, pure black (#000000) for all text and borders. The video content and any accent elements (teal channel-selector bar, VHS scan artifacts) provide all chromatic variation — but these are content, not UI tokens. The single declared accent is the blush primary, which functions as both background and button surface. The result is that the site's "personality" color lives entirely in the playing media, not in the chrome — a decision that makes the music/video content the only source of warmth.

Button surfaces use the blush primary with a hard black border and a 2-tone bevel shadow (rgb(155,155,155) inset top-left, rgb(255,255,255) inset bottom-right), replicating the exact Windows 95 raised-button effect. The LIVE badge is the only element with a saturated fill outside of video content.

## Spacing & rhythm

Spacing tokens are microscopic: 1px–8px range, with a base of 8px. This is not a generous white-space design — it is a dense, information-packed UI styled after software panels that maximized screen real estate by default. Padding around window chrome elements is 2–4px. The only genuine breathing room is the empty desktop field surrounding the window, which exists as deliberate OS-metaphor emptiness, not layout whitespace. Transport controls are packed tight in a single-row band. The visual rhythm mirrors a media player application (WinAmp, QuickTime 3) more than a marketing site.

## Motion

The screenshot evidence shows static state, but the VHS video fill inside the window is the primary motion element — analog tape distortion, horizontal tracking lines, and ghosted text overlays simulate a degraded TV signal. The window itself does not animate on load in a conventional sense; instead the "motion" is the video playing as the first thing rendered. The blinking red live indicator on the channel strip provides a secondary micro-pulse. The overall easing personality favors immediate, functional state changes (play/stop) over decorative transitions — consistent with OS-era software where animation was a performance cost, not a delight signal.

## Footer & secondary sections

There is no traditional footer. The taskbar dock replaces it: an icon rail that doubles as the persistent navigation layer. No links to legal, no social row, no newsletter signup is visible in the primary screen states — those likely live in the "Guestbook" and "Settings" windows accessible via the dock. The desktop metaphor completely eliminates the need for a conventional footer section.

## Y2K technique inventory

The following specific UI artifacts constitute the reproducible technique system:

**Bevel styles**
- 2-stop inset box-shadow replicating Windows 95 raised-button chrome: `box-shadow: rgb(155, 155, 155) -1px -1px 0px 0px inset, rgb(255, 255, 255) 1px 1px 0px 0px inset, rgb(0, 0, 0) 0px 0px 0px 1px`
- 1px black outer border combined with inset highlight produces a "punched out" pressed-button state
- Window chrome uses the same bevel on the title bar strip, distinguishing it from the content area

**Borders**
- All interactive cells (taskbar icons, transport buttons, channel selector) use a 1px solid black outer border
- Asymmetric border-radius (0px 0px 4px on observed button sample) replicates early-era inconsistent corner rounding
- Window frame has a 1px outer border with a slightly raised inset creating the floating-window illusion

**Scanlines & VHS artifacts**
- Video viewport displays a horizontal scanline overlay (alternating 1px dark bands across the image) simulating CRT phosphor rows
- Tracking distortion: horizontal band displacement at top and bottom of the video frame, consistent with magnetic tape dropout
- Ghosted/haloed text over the video (e.g., "AGOSTO 1992", location slugs) rendered at low opacity with blur, simulating superimposed title cards on degraded tape
- Color shift: the video has a slight green/teal channel push in the upper band, a classic VHS color bleed artifact

**Pixel fonts**
- All UI text is set in hand-crafted bitmap fonts (Pixolde, ChiKareGo2, Pixelated Times New Roman, Everyday) at 16px with no anti-aliasing
- Line-heights below 1.0 (0.47, 0.87, 0.94) are deliberate — they recreate the tight, unpadded text rendering of early OS label controls
- Font mixing is additive atmosphere: serif pixel face for titles, sans pixel face for data, micro pixel face for labels

**Window chrome**
- Draggable title bar with close/minimize/expand controls at top-left (three small square buttons, not macOS circles)
- Title bar carries the wordmark "POOLSUITE" aligned right — brand name inside the OS chrome, not the page
- Window has a slight drop-shadow (`rgba(0,0,0,0.3) 0px 50px 80px -50px`) that floats it above the desktop field
- The window renders at a fixed pixel dimension with a status bar at the bottom showing resolution ("591x455", "323x253") — real media player metadata

**Taskbar / dock**
- Fixed bottom rail with icon-plus-label cells, each ~80px wide, 1px separated
- Icons are pixel-illustrated with 3–4 color depth, ~32px, consistent with Windows 95 program icons
- No hover state changes visible in static screenshots, but the dock mimics the Windows 95 taskbar form exactly
- On mobile, the dock gains left/right scroll arrows (◄ ►) and loses the rightmost items, maintaining the illusion

**Clock/date bar**
- Top-right persistent element shows "THU 11 JUN 1997 / 17:56" — a live clock always frozen one year into the past
- This is not decorative: the site literally claims to be operating in 1997, and the clock updates in real time displaying that fiction
- Rendered in ChiKareGo2, matching the OS system tray aesthetic

**Cursor behaviors**
- Not visible in static screenshots, but the OS metaphor implies custom cursors: default pointer likely replaced with a Windows 95 arrow, and window chrome likely triggers resize cursors — standard in period-correct implementations of this aesthetic

## Stealable decisions

- **Make the product the hero by making it immediately usable.** Poolsuite puts a working media player at the center fold with no intervening splash — the user interacts before they read about the product. Eliminates the gap between curiosity and value.
- **Let emptiness do the work of emphasis.** The vast pink desktop field around the player window creates focus through absence. The window becomes precious exactly because nothing else competes with it.
- **Use fiction as navigation architecture.** The OS clock reading 1997, the taskbar as nav, the window chrome as branding — every structural element reinforces the time-travel premise instead of breaking it for "conventional UX." Immersion is the UX.
- **Color lives in content, not chrome.** By keeping the shell monochromatic (blush + black), any color in the playing video becomes vivid and surprising. The site never competes with its own content.
- **Bevel shadows are a specific technical language.** The 2-stop inset box-shadow recipe for raised buttons is not decoration — it signals "interactive hardware control" in a way flat design cannot. Use it when you want physical metaphors.
- **Custom pixel fonts at matching weights eliminate the "retro costume" problem.** Using five purpose-built bitmap faces across different size/weight roles creates a coherent system — not a single retro headline font pasted on an otherwise modern layout.
