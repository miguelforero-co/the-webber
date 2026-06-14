---
industry: B2B SaaS
style: dark typographic, product-as-imagery
source: https://linear.app
analyzed: 2026-06-11
---

# Linear — design analysis

## Overall direction

Linear's marketing site operates on a single organizing principle: the product is the design. Every section uses the actual application UI — screenshots, activity streams, issue detail panels — as its hero image, and the surrounding typography is sparse enough that nothing competes with those interfaces. The near-black background (#08090A) is not a "dark mode trend" choice — it is the correct reading environment for the app screenshots, which are themselves dark-themed. The result is a page where the product and the marketing surface feel like one continuous material. The headline typeface is Inter Variable at weight 510, set at extreme sizes (72px desktop, ~40px mobile), with OpenType features `cv01` and `ss03` active — these are precise, named decisions that most Inter users never make, producing a slightly tighter, more geometric read that distinguishes Linear's Inter from default Inter. The challenge for anyone studying Linear is that the aesthetic is now widely imitated; what follows specifically names the mechanisms, not just the outcomes.

## Hero

**Desktop:** The headline ("The product development system for teams and agents") is set flush-left at 72px Inter Variable weight 510 — two lines, wide measure, left edge aligned to ~60px from viewport left. This is not centered, which is a specific departure from the convention for SaaS hero headlines. Subhead drops immediately below in 32px/400, one line, restrained width, also left-aligned. There is substantial negative space above the headline — roughly 200px of black before the first text — which creates an arrival pause and makes the type feel placed rather than crammed. Below the subhead, the full-width product UI screenshot (three-pane app view: sidebar + issue list + detail panel with AI activity) begins at approximately 500px from the top. This screenshot is not framed in a browser chrome or device mockup — it is presented as raw interface sitting on the page, with a subtle rounded corner (~4px) and a very faint border. A small "New — Coding Sessions →" label floats to the right of the subhead, functioning as a secondary feature announcement without a dedicated CTA button.

**Mobile:** Headline reflows to approximately 4 lines at ~40px, left-aligned, filling nearly the full viewport width. Subhead remains one line. The product screenshot appears cropped below the fold — the sidebar panel is removed in the crop to focus on the issue list and detail view. Nav reduces to logo + "Log in" + pill "Sign up" + hamburger, preserving the conversion CTA while collapsing all navigation items.

## Navigation

Flat transparent bar, near-black background. Desktop: logo left, six text links center (Product, Resources, Customers, Pricing, Now, Contact), a subtle vertical rule divider, then "Log in" ghost text and "Sign up" filled white pill-button right. The divider between nav links and auth links is a categorical signal — these are different action types, and the separator communicates that without a label. "Now" as a nav item is unusual for a SaaS product; it functions as a living changelog destination, treating the company's development cadence as a first-class navigation target. Mobile: logo + auth buttons + hamburger, with the "Sign up" pill persisting visibly before the hamburger — conversion priority preserved.

## Typography system

**Single typeface: Inter Variable**, across all display, body, and UI text. The differentiation within the hierarchy is achieved entirely through optical size, weight, and OpenType feature flags (`cv01`, `ss03`) rather than typeface switching. Display: 72px/510 and 64px/510 for largest headlines; section headlines use 48px/510. Body copy runs at 15px–18px/400 with lineHeight 1.5–1.6. UI labels and nav items sit at 13px–14px/510. The use of weight 510 — a specific optical axis stop available only on variable fonts, between regular and medium — rather than round-number weights (500 or 600) indicates a team that tuned the type visually, not by convention. A secondary typeface, **Berkeley Mono**, appears for code snippets and technical labels (text-24, text-40, text-44) — used sparingly and purposefully, confined to product-demonstration contexts where code is literally present. This restraint is what separates it from decoration.

## Color usage

The page is functionally monochrome: near-black backgrounds (#08090A), near-white and mid-gray text (#F7F8F8, #8A8F98). The only warm accent visible across the main scroll is the amber star icon on a favored issue within the product screenshot — this comes from the app UI, not from the marketing layer. The CTA button is white on dark, not a colored accent — the opposite of the conventional saturated-blue approach. This works because white-on-black contrast carries sufficient visual signal without hue. The critical exception: the terminal CTA section introduces a vivid yellow-green background (approximately #B8FF57) — the only significant hue on the entire page. Its isolation after a near-entirely achromatic scroll makes it land with disproportionate visual impact; the eye has been starved of hue for the entire journey, so this single panel commands full attention as the final conversion moment.

## Spacing & rhythm

The extracted component spacing tokens are micro-level (xs: 1px through xxxxl: 16px) and govern internal component geometry. At the section level, the page uses large vertical gaps — sections are generously separated, each given enough dark space to feel self-contained. Product UI screenshots are presented at near-full width with minimal horizontal margin, creating an immersive, almost-viewport-filling treatment. The repeating section pattern is: sparse text block (1–2 line headline + 1–2 line subhead) → wide product image → sparse text block → wide product image. This produces a page that is simultaneously information-rich (the UI contains real data and interface complexity) and visually quiet (the surrounding typography is minimal). The density lives inside the screenshots, not in the marketing layout.

## Motion

The design vocabulary implies scroll-triggered reveals — fade and translate-Y entrances — consistent with Linear's known implementation. Product screenshots likely animate in as viewport intersections are crossed. The yellow-green CTA panel at the bottom may use a more emphatic entrance to earn its break from the color system. No looping video, no particle animation, no background gradient motion is present — the stillness is deliberate and reflects the brand's positioning around focused execution rather than visual spectacle.

## Footer & secondary sections

The footer is dark, dense, multicolumn — product links, resources, company, legal organized in four to five columns with small-weight Inter. No decorative elements, no oversized social media icons, no gradient bars. The "Changelog" surface ("Now" link) functions as a content section within the main scroll, surfacing feature announcements in the same typographic register as marketing content — blurring the line between marketing and product documentation, reinforcing a "we build in public" brand posture. Social proof uses testimonial quotes from identifiable developers and product teams with company logos — conventional structure executed without decoration.

## What is SPECIFIC to Linear (not just the aesthetic)

The following are the mechanisms behind the look — what to steal as principles, and what to avoid cloning as surface:

- **Left-aligned display type at maximum size with intentional above-fold negative space**: the ~200px of black above the headline is not wasted — it is a typographic arrival beat that makes the type feel placed, not defaulted. Centering the headline, or removing the space, produces a generic dark-SaaS page instead.
- **Product UI screenshot presented without device chrome, at near-full page width**: the app sits directly on the background with only a faint border and 4px radius — no browser window, no laptop mockup, no gradient fade at the bottom. The absence of framing devices forces the interface to read as a real object rather than a marketing prop.
- **OpenType feature precision on Inter (`cv01`, `ss03`) as the brand differentiator within a commodity typeface**: this is the specific mechanism that makes Linear's Inter look different from every other Inter deployment. Most imitators copy the size and weight but miss the feature flags entirely, and the result reads as generic Inter.
- **Weight 510 (not 500 or 600) as the display weight**: only available on variable fonts, this stop produces a slightly more optical, less mechanical stroke contrast than the nearest round-number weight. It is a signal of visual tuning, not technical specification.
- **Berkeley Mono confined exclusively to contexts where code is literally present**: the second typeface appears only in technical product-demonstration contexts — never as a headline accent, never as a decorative pull-quote treatment. Confining it preserves its signal value.
- **Single vivid-hue panel reserved for the terminal conversion CTA after an all-achromatic scroll**: the yellow-green panel works only because nothing else on the page has hue. Deploying this pattern requires committing to strict monochromatism for the entire preceding scroll length — introducing any other color accent earlier neutralizes the effect.
