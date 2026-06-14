---
industry: specialty coffee
style: cinematic editorial, graphic boldness
source: https://onyxcoffeelab.com
analyzed: 2026-06-11
---

# Onyx Coffee Lab — design analysis

## Overall direction

Onyx operates at the intersection of documentary filmmaking and editorial publishing. The primary canvas is a warm off-white (#FBFAF3) that feels like uncoated paper stock — it signals craft and analog values without feeling precious. Against that ground, full-bleed photography and jet-black (#000000) graphic moments alternate in a rhythm that keeps the scroll surprising. The word-mark is a loose, large-scale calligraphic script (Bajern) rendered enormous and in white over imagery, treating the brand name as illustration rather than label. This gives Onyx a dual persona: warm and human at the sensory level, confident and typographically bold at the editorial level — unusual for an e-commerce brand, which typically suppresses personality in favor of legibility.

## Hero

**Desktop:** Full-bleed video or photography of a coffee farm — lush green canopy, overcast light, unmistakably origin-focused. The Onyx wordmark sits dead-center as a white calligraphic script at roughly 150px (matching the text-1 Bajern 153.6px token), functioning as a visual statement rather than a navigation aid. Below it, two lines of centered body copy in Montserrat at small weight introduce the brand mission. A single underlined CTA "EXPLORE OFFERINGS →" sits below in all-caps Montserrat, minimal and restrained. The top bar carries two information layers: a scrolling "Now Listening" ticker (artist names) on the left, a product-link strip in the center with colored dot indicators, and LOGIN + hamburger on the right. The nav is therefore split — the ticker is editorial personality, the center strip is functional commerce.

**Mobile:** The hero compresses cleanly — the same full-bleed farm image fills the viewport, the calligraphic wordmark scales down to approximately half the desktop size and remains centered. Body copy and CTA are preserved below it. The top bar collapses to just the logo mark (a small circular badge) on the left and a hamburger on the right; the "Now Listening" ticker and product link strip are hidden. The fold feel is nearly identical to desktop — the same atmospheric photography-first statement — which is a deliberate choice to maintain brand coherence rather than defaulting to a mobile-specific layout.

## Navigation

**Desktop:** A hybrid top bar: leftmost is a persistent "Now Listening" text ticker (music the team is playing in the roastery — pure personality play); center carries quick-link pills with color-coded dot prefixes for featured products (Cold Brew, Power Nap, Geometry, Trending Coffees); right carries a search bar, LOGIN text link, and a hamburger menu icon. The hamburger indicates that the full site nav is off-canvas — content is not exposed in a traditional horizontal nav.

**Mobile:** Collapses to logo badge left + hamburger right. The center ticker and product strip disappear entirely, leaving only the minimum chrome. Off-canvas nav is the sole wayfinding mechanism. This is a high-trust approach — the brand bets that visitors will invest in exploration rather than needing upfront category architecture.

## Typography system

Three typefaces define three distinct registers:

1. **Bajern** (153.6px and 68px, weight 400, line-height 1.0) — the display register. Used at sizes that push it into illustration territory. The calligraphic, signature-like quality of Bajern makes the brand name feel hand-authored. Appears only where maximum presence is needed.

2. **Room-205** (40px, weight 400, line-height 1.0) — a mid-display face, used for section headlines or editorial pull quotes. Bridges the gap between Bajern's expressive scale and Montserrat's utilitarian workhorse role.

3. **Montserrat** — carries every functional text layer: navigation, body, captions, CTAs, labels. The weight system within Montserrat is the real workhorse: 100 (hairline), 400 (body), 500, 600, 700, 800 weights are all deployed, giving enormous range within a single family. This prevents typographic chaos while still allowing emphasis hierarchy.

4. **Gotham** (Book 300 and Medium 500, both 14px) — appears in functional UI contexts (form fields, utility labels), likely inherited from an older design layer or a third-party widget.

The scale contrast is extreme: jumping from 14px utility text to 153px display type creates a deliberate rupture — scrolling through the page feels like flipping between a magazine spread and a product label.

## Color usage

The palette is two colors used architecturally:

- **#FBFAF3** (warm near-white): the default page canvas. Not pure white — the warm cast reads as natural, organic, paper-like. Every text-heavy or product-focused section sits on this ground, giving photography room to breathe against a neutral that doesn't fight it.
- **#000000** (pure black): used for full-panel editorial moments — dark-background sections interrupt the warm canvas at intervals down the scroll, creating a cinematic cut effect. Black is also the default text color, creating maximum contrast against the off-white canvas.

There are no brand accent colors in the extracted tokens. The colored dots in the navigation ticker (visible in the desktop fold screenshot) appear to be product- or category-specific indicators rather than a global accent system. Color restraint at the system level lets the photography and packaging illustration carry all chromatic expression.

## Spacing & rhythm

The spacing token scale (xs 1px through xxxxl 15px) is unusually compressed — these are micro-spacing values used within components (button padding, input insets), not section-level rhythm. Section rhythm is instead controlled through alternating full-bleed image blocks and white-canvas content modules, creating rhythm through contrast of density rather than a consistent vertical spacing unit.

The desktop-full screenshot shows a deliberate alternation: photography full-bleed → warm canvas with product grid → full-bleed dark editorial panel → warm canvas with text/copy → repeat. Sections do not share a uniform vertical padding convention; some are tight, some breathe generously. This irregular rhythm prevents the page from feeling metrically predictable — it rewards scrolling.

Mobile compresses this rhythm but preserves the alternation pattern: stacked image modules, text on warm canvas, dark editorial panels all appear in the mobile-full screenshot in the same sequence. Cards stack single-column with generous image-to-text ratio.

## Motion

The hero is video or a high-quality looping background — movement comes from the source material (wind through coffee plants, natural light shift) rather than CSS animation, which keeps the mood documentary rather than polished. The "Now Listening" ticker scrolls horizontally, a subtle ambient animation that reinforces the "living brand" feeling without demanding attention. Product hover states and scroll transitions are not directly observable in static screenshots but the site's editorial character strongly implies opacity/translate transitions at low easing speeds rather than spring or bounce mechanics — nothing that would undercut the seriousness of the brand.

## Footer & secondary sections

The footer (visible at the base of both full-page screenshots) is dark — black or very dark background — with white Montserrat text organized in compact columns. It provides standard e-commerce utility (navigation links, newsletter, legal) without visual elaboration. The dark footer creates bookend symmetry with the hero: the page opens on full-bleed imagery and closes in a contained dark block, giving the scroll a narrative arc.

Mid-page, a dedicated "Tom France" editorial section (visible in both desktop and mobile full screenshots) features large portrait photography and the Room-205 typeface for the name — treating a person (likely a collaborator or ambassador) with the same editorial weight as a product campaign. This signals that Onyx treats its human story as primary content, not supplementary.

The {ONYX}* wordmark panel — black background, white bold-capitalized logotype with an asterisk — appears mid-scroll as a pure brand-statement moment with no product attached. This is a deliberate interruption: a billboard in the middle of editorial content.

## Stealable decisions

- **Use the brand name as hero illustration, not header.** Scaling a display typeface to 150px+ and overlaying it on photography makes the wordmark function as visual art — it removes the need for a separate hero graphic and bakes identity into the composition.
- **Run a "Now Listening" ticker or equivalent ambient signal in the nav.** One small persistent data point that reveals the humans behind the brand costs nothing to implement and creates memorable differentiation from every other e-commerce nav bar.
- **Reserve black panels as cinematic cut-in moments.** Rather than using background color changes as a design system feature, deploy them as narrative punctuation — the contrast hit lands harder when it's unexpected.
- **Anchor the palette in warm near-white (#FBFAF3 or equivalent) instead of pure white.** The paper-like quality immediately connotes craft and physical goods without a single piece of copy.
- **Treat collaborators and people as primary editorial content mid-scroll.** Dedicating a full-width section to a named individual (with portrait photography and editorial type treatment) signals values and community without a "Meet the Team" page.
- **Use a three-typeface stack with extreme scale contrast.** One expressive display face (signature/calligraphic), one mid-display editorial face, one geometric sans for all functional text — the contrast between registers does the visual work that color accents would otherwise do.
