# VLM-as-Judge for UI Design: Research Findings
**Date:** 2026-06-11  
**Resolves:** `system/research/2026-06-11-foundation.md §4` — "VLM-as-judge for UI" gap  
**Scope:** State of the art 2024-2026 · 14 sources fetched · adversarial verification applied  
**Purpose:** Inform Pass B scoring in `.claude/skills/critique/SKILL.md`; supply ready-to-paste 0-4 rubric per dimension.

---

## 1. State of the Art: Published Benchmarks and Systems

### 1.1 MLLM-as-a-UI-Judge (arXiv 2510.08783)
The most directly relevant paper. Benchmarks GPT-4o, Claude, and Llama across 30 interfaces on **nine UI factors** in three clusters:

| Cluster | Dimensions |
|---|---|
| Cognitive | Ease of Use, Clarity, Visual Hierarchy |
| Perceptual | Memorability, Trust, Intuitive |
| Emotional | Aesthetic Pleasure, Interest, Comfort |

**Scale used:** 7-point Likert (1=strongly disagree, 7=strongly agree).  
**Key findings:**
- Trust and Visual Hierarchy showed "reasonably well alignment" with human judgments (>75% ±1 accuracy).
- Aesthetic Pleasure, Interest, and Comfort are **consistently underestimated** by all MLLMs.
- Ease of Use is **consistently overestimated**.
- Exact accuracy (no ±1 tolerance): Claude 48%, GPT-4o 40% — near-random on fine-grained calls.
- Pairwise comparisons with small score differences → near-random performance.

**Takeaway:** MLLMs are usable proxies for structural/hierarchy dimensions; they are unreliable proxies for emotional/delight dimensions. The WOW gate cannot be delegated to a stock VLM call.

### 1.2 AesEval-Bench: Graphic Design Aesthetics (arXiv 2603.01083)
Introduces a benchmark spanning **four dimensions, twelve indicators**:

| Dimension | Indicators |
|---|---|
| Layout | Balance, Layering (visual hierarchy), Whitespace, Alignment |
| Font | Hierarchy, Legibility |
| Color | Harmony, Contrast, Appeal, Psychology |
| Graphics | Quality (resolution), Relevance |

**Evaluation tasks:** Aesthetic judgment (binary yes/no), Region selection (which quadrant is flawed), Precise localization (bounding box of the flaw).  
**Performance gaps:**
- Best model (GPT-5) scores 0.73 on aesthetic judgment — still 27% error on binary calls.
- Spatial localization (where is the flaw?): GPT-5 IoU = 0.20 — 80% below perfect. Models can tell you *that* something is wrong; they cannot reliably say *where*.
- Fine-tuning on 3,000 synthetic samples yields +17pp on localization, suggesting the gap is data, not architecture.

**Takeaway:** For design critique, use VLMs for dimension-level verdicts; do not rely on them to pinpoint pixel regions without targeted fine-tuning or manual crop routing.

### 1.3 MM-CRITIC (arXiv 2511.09067)
Evaluates multimodal critique across three modes: basic critique, correction critique, and comparison critique. Key finding: "expert-informed ground answers into scoring rubrics guide GPT-4o in annotating responses, generating reference critiques as anchors for trustworthy judgments." Confirms that rubric anchors + reference answers materially improve judge consistency.

### 1.4 Visual Prompting with Iterative Refinement for Design Critique (arXiv 2412.16829)
Proposes a multi-agent pipeline where Gemini-1.5-Pro and GPT-4o **iteratively refine bounding boxes** via zoomed-in patches. Human experts preferred pipeline output over baseline in evaluation. Gap to human performance closed by ~50%. The key insight: a single-pass critique of a full-screen screenshot misses detail-level issues that become visible once the model is given the cropped region.

### 1.5 Prometheus-Vision (arXiv 2401.06591)
A VLM trained specifically as a fine-grained judge. Protocol:
- **5-point scale** per criterion.
- Each rubric = "(1) description of the criteria + (2) description of each scoring decision."
- A reference answer "that would achieve a score of 5" is provided as the top anchor.
- Unique rubrics per instance (not generic "helpfulness") improve accuracy; average ROUGE-L between rubrics = 0.31 (diversity enforced).

**Takeaway:** The most effective judge rubrics are criterion-specific, include a gold-standard reference at the top anchor, and score dimensions independently (analytic, not holistic).

### 1.6 GenArena: Pairwise vs. Pointwise for Visual Tasks (arXiv 2602.06013)
Direct comparison of pairwise (A/B) vs. absolute scoring for visual generation evaluation:
- Switching from pointwise to pairwise triggered "an immediate and substantial accuracy boost": Qwen3-VL 8B went from 49.1% to 60.5%.
- Consistency (Krippendorff's α) improved from 0.52 to 0.66+.
- Protocol: query judge twice with **reversed image order**; only consistent preferences count. Conflicting → tie.

**Caveat from separate research:** Pairwise comparisons flip in 35% of cases when a distractor feature is introduced; absolute scoring flips in only 9%. Pairwise is more discriminative but more fragile to irrelevant visual noise.

**Takeaway for our pipeline:** Use pairwise (project's own reference vs. current build) for the WOW/Distinctiveness dimension where absolute scoring is insensitive. Use absolute anchored rubrics for structural dimensions (hierarchy, spacing) where robustness matters.

---

## 2. VLM Failure Modes When Judging Design

### 2.1 Typography Blindness (arXiv 2603.08497 — "Reading ≠ Seeing")
The most consequential failure for design critique. VLMs can transcribe text near-perfectly but are **largely typography-blind**:

| Property | Typical VLM Accuracy |
|---|---|
| Color | 89-100% |
| Font family | 22-81% |
| Font size | 22-52% |
| Font style (bold/italic/weight) | 23-34% (near random baseline of 25%) |

Root cause: typographic properties are never annotated in pretraining data. Larger models do not consistently outperform smaller ones; the gap is data, not scale. The **Stroop effect** applies: when text spells a conflicting font name (e.g., the word "bold" rendered in a light weight), models collapse to near-random, revealing OCR dominance over visual analysis.

**Mitigation:** LoRA fine-tuning on 3,000 synthetic samples adds +22pp on size, +16pp on family. Font style is architecturally resistant (+1.6pp max) — treat it as unreliable in stock VLMs. For critique pipelines without fine-tuning, ask the model to reason about visible stroke weight ratios and cap-height comparisons rather than naming font properties.

### 2.2 Spatial Localization Failure
From AesEval-Bench: even the best model (GPT-5) scores IoU = 0.20 on bounding-box localization of design flaws. Models can assert "the color harmony is poor" but cannot reliably indicate which element.

**Mitigation:** Two-stage critique — (1) full-screen pass for dimension-level verdicts; (2) auto-crop the flagged region (based on grid or component map) and re-submit the crop for confirmation and precise feedback. The iterative refinement approach (arXiv 2412.16829) validates this.

### 2.3 Description Bias (Describing vs. Judging)
From the cross-cultural art critique study (arXiv 2601.07984): models exhibit **template-based praise** — mentioning quality terms generically without specificity. Example: asserting "strong visual hierarchy" without explaining *what* achieves it or *where* it fails. This produces verbose outputs with low discriminative power.

Closely related: **verbosity bias** — LLM judges consistently give higher scores to outputs that are longer, regardless of informational value (confirmed in rubric-based eval literature).

**Mitigation:**
1. Chain-of-thought prompting before scoring: force the model to write observable evidence first, then assign the score.
2. Require each score to cite a specific screen element (e.g., "the H1 at 64px vs body at 16px = 4:1 ratio" not "good hierarchy").
3. Anchor text at each score level should use **observable behavioral verbs**: "is visible", "creates", "competes with", "cannot be distinguished from" — not adjectives like "excellent" or "poor".

### 2.4 Multi-Image / Comparison Failures (arXiv 2601.07812)
When comparing two screenshots (e.g., desktop vs. mobile, or current vs. reference), VLMs behave as single-image systems. Performance degrades sharply as the number of objects to track across images grows. Cross-image attention collapses in deeper network layers.

**Mitigation for mobile parity check:** Do not submit desktop + mobile as a two-image prompt. Run two separate single-image critiques against the same rubric, then compare scores programmatically. Flag any dimension where the mobile score is more than 1 point below desktop.

### 2.5 Emotional/Delight Dimensions Are Unreliable
From MLLM-as-a-UI-Judge: "Interesting," "Comfort," and "Aesthetic Pleasure" show the worst alignment with human judgment. The WOW gate depends on exactly these dimensions.

**Mitigation:** The WOW gate (Pass D) must remain a human pass. VLM scores on these dimensions can surface candidates for review but cannot replace the final human call. A VLM scoring 6/7 on "Aesthetic Pleasure" is insufficient evidence; a human eye is required.

### 2.6 Laziness Bias in Comparative Judgment
From GenArena: when an explicit tie option was available, VLM judges defaulted to "tie" in ~40% of cases where humans identified clear winners. Models avoid complex comparative reasoning.

**Mitigation:** Force-choice prompts with no tie option. Use the swap-and-average technique (run A>B and B>A, keep only consistent results; disagreements become a finding, not a tie).

---

## 3. Synthesized 0-4 Anchored Rubric

**Protocol:** Analytic scoring (each dimension independent). 0-4 scale. Each level requires citing a specific, observable element in the screenshot. The critique prompt should instruct the model: "Write the observable evidence first, then assign the score." Reference images are named in `SOURCES.md` — comparative anchor for Distinctiveness is always project-specific.

**Scale meaning:**
- **4** — Exceeds standard; would be a positive reference for the next project.
- **3** — Meets standard; nothing to fix on this dimension.
- **2** — Acceptable but weak; addressable before checkpoint 3.
- **1** — Fails on this dimension; fix before checkpoint 2.
- **0** — Blocking; this violates a contract commitment or produces unusable output.

---

### Dimension 1 — Visual Hierarchy

**What is being judged:** Does the eye travel the intended path? Is there one dominant element per section with no competitors at the same visual weight?

| Score | Observable Anchor |
|---|---|
| 4 | One element per section is unmistakably dominant (size, weight, or contrast advantage ≥ 2× over next element). Eye path through the section matches the intended sequence in `direction.md`. Secondary elements are clearly subordinate and do not create a competing focal point. |
| 3 | Clear primary element exists. Secondary elements are subordinate. Scanning the section in 3 seconds produces the correct reading order. Minor ambiguity in tertiary tier but does not disrupt flow. |
| 2 | A dominant element exists but one or more secondary elements are close enough in visual weight to create momentary competition (e.g., a subtitle and a CTA at comparable sizes within 40px of each other). The intended hierarchy is recoverable but not effortless. |
| 1 | Two or more elements compete for the primary position. The eye has no obvious entry point. Scanning the section does not produce a consistent reading order across test passes. |
| 0 | No discernible hierarchy. All elements render at comparable visual weight. Section is a flat list. Or: hierarchy directly contradicts `direction.md` (e.g., price is more prominent than value proposition when the brief says otherwise). |

**VLM instruction note:** Ask "What is the single largest or highest-contrast element in this section? What is second? Is there anything that competes with the first?" — do not ask "Is the hierarchy good?"

---

### Dimension 2 — Typographic Craft

**What is being judged:** Scale steps honored, line lengths within 45-75ch, no widows/orphans, real contrast between typographic levels, weight/style distinctions visible.

**VLM limitation note:** Do not ask the model to name fonts or identify font weights by name. Ask it to measure observable ratios (estimated pixel height of H1 vs body, visible stroke width differences). For font style (bold, italic), treat VLM output as unreliable — cross-check with DOM inspection or screenshot metadata if critical.

| Score | Observable Anchor |
|---|---|
| 4 | At least three visibly distinct size levels (estimated ratio H1:body ≥ 3:1). Body line length visually appears within 45-75ch (no full-width text blocks). No isolated single words at line ends (widows) visible in body paragraphs. Heading weight visibly heavier than body (stroke width difference is apparent). |
| 3 | Two or three distinct levels, ratios readable but not dramatic. Line lengths look comfortable. One or two minor widows present but do not disrupt reading. Weight contrast between heading and body is present and readable. |
| 2 | Only two visually distinguishable type levels. Body text appears either too compressed (line length > 80ch estimated) or too narrow (< 35ch) in at least one viewport. Widows present in multiple locations. Weight difference between heading and body is subtle. |
| 1 | Heading and body appear nearly the same size (estimated ratio < 1.5:1). Line lengths are uncomfortable (full-width on wide viewport). Multiple widows and orphans. No visible weight difference between type levels. |
| 0 | Single type size throughout. Or: body text is smaller than navigation items. Or: type is unreadable (insufficient contrast, overlaps, or clips). |

---

### Dimension 3 — Color Deployment

**What is being judged:** Dominance strategy from `direction.md` honored. Accent color used sparingly enough to retain meaning. Palette is not generic (no default AI blues/purples on white unless intentional per brief).

| Score | Observable Anchor |
|---|---|
| 4 | One color (or neutral) clearly dominates ≥ 70% of the visible surface. Accent appears in 1-2 locations per viewport; it stops the eye and cannot be confused with a decorative element. Palette is identifiable as specific to this project — covering the logo, the color story still holds. |
| 3 | Dominant color is apparent. Accent used in ≤ 3 locations per viewport. Palette reads as intentional; no immediately generic color choice visible. |
| 2 | Dominant color exists but accent appears in 4+ locations, diluting its signal. Or: two colors compete for dominance with roughly equal surface area. Palette is coherent but not distinctive. |
| 1 | No dominant color; palette reads as "website gray + one accent + white." Accent used decoratively throughout (borders, dividers, icons all same accent) — meaning is lost. |
| 0 | Default purple/violet/teal gradients on white without explicit brief justification. Or: color contrast ratio for body text < 4.5:1 (WCAG AA). Or: palette directly violates `direction.md` color spec. |

---

### Dimension 4 — Spacing Rhythm

**What is being judged:** Consistent mathematical rhythm in vertical and horizontal spacing. Compression and breath appear where `direction.md` planned them. No arbitrary margins.

| Score | Observable Anchor |
|---|---|
| 4 | Section padding is consistent (top/bottom appear equal within ≈10px). Component spacing within sections follows a visible step scale (gaps between similar elements appear to share a common unit — e.g., all appear to be multiples of the same base). Breath sections (intentional white space) are clearly more spacious than content sections. Dense sections feel intentionally compressed, not accidentally crowded. |
| 3 | Consistent spacing visible in most sections; one or two components have spacing that breaks the rhythm slightly (e.g., a card with tighter padding than its siblings). Breath and compression are directionally correct per `direction.md`. |
| 2 | Spacing is present but inconsistent — similar components have visually different gaps (estimated ±40% variance). White space appears accidental rather than structured. Tight sections feel crowded rather than compressed. |
| 1 | No apparent spacing system. Elements crowd each other or float with arbitrary gaps. Sections have inconsistent top/bottom padding (one looks double another's). |
| 0 | Elements are clipping each other or text is touching container edges. Or: spacing directly produces illegible overlap. |

---

### Dimension 5 — Distinctiveness / WOW

**What is being judged:** If the logo were covered, would this be identifiable as belonging to this project? Is there ONE memorable, opinionated element a designer would screenshot? Does it pass the "correct but unremarkable" test (it must fail this test to score ≥ 3).

**Protocol note:** This dimension uses comparative anchoring against the project's named references in `SOURCES.md`. The judge prompt should include: "Compare against [reference A] and [reference B] cited in direction.md. Does this site's level of visual ambition match or exceed those references in at least one element?"

**VLM limitation:** Stock VLMs are unreliable on this dimension (confirmed: MLLMs consistently underestimate Aesthetic Pleasure and Interest). Use VLM score as a first filter only. Any score of 3+ from VLM should be confirmed by the human WOW gate (Pass D). Any score of 2 or below from VLM is a confirmed finding.

| Score | Observable Anchor |
|---|---|
| 4 | One element in the hero or a key section is immediately recognizable as a deliberate, opinionated choice that is not a template default — unusual typographic scale, unexpected color application, unconventional layout device, or custom illustration. A designer would stop scrolling. Covering the logo, the design still communicates a specific point of view. |
| 3 | The design has at least one visibly non-default choice (a color, a proportion, a texture, an interaction) that distinguishes it from a generic template. It is not immediately screenshotable, but it would not be mistaken for a competitor's generic site. |
| 2 | The design is competent and free of slop tells but visually neutral. No single element is memorable. A designer would describe it as "clean" or "professional" — not as "interesting." Covering the logo, the site could belong to any brand in the category. |
| 1 | The design defaults to category-standard patterns throughout (hero with centered headline + CTA, standard card grid, default sans-serif, neutral gray palette). Zero opinionated decisions visible. |
| 0 | Contains active slop tells from `library/slop-tells.md` (default AI purple gradients, emoji icons, cookie-cutter component stacking). Positive identification of a generic template pattern. |

---

### Dimension 6 — Mobile Parity

**What is being judged:** Same standards at 390px — not "acceptable degradation." Hierarchy, type craft, spacing rhythm, and color deployment must each hold at mobile. This is a per-dimension multiplier, not a separate aesthetic judgment.

**VLM limitation note:** Do not submit desktop + mobile as a two-image prompt (multi-image comparison failure). Run separate single-image critiques for each viewport at the same rubric. Mobile parity score = minimum of (mobile dimension scores) vs. (desktop dimension scores).

| Score | Observable Anchor |
|---|---|
| 4 | All five dimensions above score ≥ 3 on the mobile screenshot. No content is hidden, truncated, or reflowed in a way that loses meaning. Touch targets appear ≥ 44px tall for interactive elements. Type remains readable (body appears ≥ 16px). |
| 3 | All five dimensions score ≥ 2 on mobile. One or two elements have minor degradation (e.g., hero tighter than desktop) but the hierarchy, type contrast, and spacing rhythm are all still present and intentional. |
| 2 | One dimension drops to 1 on mobile. Common failure: spacing collapses to near-zero padding, or the typographic scale flattens (heading and body too close in size on small viewport). Content reads but the design ambition is lower than desktop. |
| 1 | Two or more dimensions score 1 on mobile. The design appears to be a desktop-first afterthought — elements overlap, text clips, or the layout breaks at 390px. |
| 0 | Layout breaks (horizontal overflow, overlapping elements, unreadable text). Or: mobile screenshot is missing (critique cannot be completed, equivalent to a blocking finding). |

---

## 4. Implementation Guidance for Pass B

### Prompt structure for VLM scoring pass

```
You are a senior UI designer reviewing a screenshot of [project name].
Context: [paste direction.md summary in ≤ 150 words]
References: [list SOURCES.md named references]

For each dimension below, do the following in order:
1. Describe the specific, named element in the screenshot that is most relevant to this dimension (e.g., "The H1 reads approximately 56px, body reads approximately 18px").
2. Compare it against the anchor descriptions.
3. Assign a score 0-4.
4. Write one sentence of fix instruction if score < 3.

Do not use the words "good", "excellent", "poor", or "nice". Use observable verbs only.

Dimensions: [paste rubric table for each dimension]
```

### Resolution and crop protocol

Full-page screenshots at 1440px (desktop) and 390px (mobile) are the minimum. For Dimension 2 (Typographic Craft), always submit a 2x crop of the hero text block and a 2x crop of a body text paragraph as supplemental images — this partially compensates for the VLM typography blindness documented above.

### Pairwise override for Dimension 5

For the Distinctiveness/WOW dimension, run a forced-choice pairwise prompt with the current build vs. the project's primary named reference:

```
You are shown two screenshots [A] and [B].
Which one would a design-focused developer be more likely to save to their inspiration folder? 
Answer A or B with a one-sentence reason citing a specific visual element.
Do not say "it depends" or "both have strengths."
```

Run this twice with A/B swapped. Consistent answer = score signal. Inconsistent = true tie, escalate to human WOW gate.

### Scoring aggregation

| Condition | Action |
|---|---|
| Any dimension = 0 | Blocking finding; halt; return to build with fix list |
| Two or more dimensions = 1 | Major; fix before checkpoint 3 |
| Dimension 5 (WOW) ≤ 2 | Trigger human Pass D regardless of other scores |
| All dimensions ≥ 3 and WOW ≥ 3 | Advance to Pass C (mechanics) |
| All dimensions = 4 | Rare; flag as reference candidate for `library/decisions-log.md` |

---

## 5. Claims Adversarially Checked

The following claims had adversarial pressure applied (searched for contradicting evidence):

| Claim | Verdict | Counter-evidence considered |
|---|---|---|
| Pairwise > absolute for visual tasks | **Conditional true** — true for visual generation, but absolute scoring is more robust to distractors (35% flip rate pairwise vs 9% absolute). Recommendation: use both per dimension. | GenArena vs. robustness findings reconciled into hybrid protocol above. |
| VLMs are near-random on font style | **True** — confirmed by two independent papers (arXiv 2503.23768 and 2603.08497). 23-34% accuracy on a 25% random baseline. | No contradicting evidence found. Fine-tuning helps size/family, not style. |
| VLMs underestimate aesthetic/delight dimensions | **True** — confirmed by MLLM-as-a-UI-Judge (arXiv 2510.08783). | Models also overestimate Ease of Use, suggesting directional biases not random noise. |
| Zoomed crops improve critique quality | **True with caveat** — validated by iterative refinement paper (arXiv 2412.16829). Caveat: overly tight crops lose context; surrounding context is needed for some findings. | Addressed in protocol: 2x crop of text blocks, not pixel-tight crops. |
| Larger VLMs are not consistently better at typography | **True** — 7B outperforms 32B in Qwen2.5 family on typography tasks. | Confirmed: the problem is pretraining data gaps, not model size. |

---

## Sources

1. [MLLM as a UI Judge (arXiv 2510.08783)](https://arxiv.org/html/2510.08783v1)
2. [AesEval-Bench: VLM Graphic Design Aesthetics (arXiv 2603.01083)](https://arxiv.org/html/2603.01083v1)
3. [Visual Prompting with Iterative Refinement for Design Critique (arXiv 2412.16829)](https://arxiv.org/pdf/2412.16829)
4. [MM-CRITIC: Holistic Evaluation of LMMs as Multimodal Critique (arXiv 2511.09067)](https://arxiv.org/pdf/2511.09067)
5. [Prometheus-Vision: VLM as a Judge (arXiv 2401.06591)](https://arxiv.org/html/2401.06591v1)
6. [Reading ≠ Seeing: Typography Gap in VLMs (arXiv 2603.08497)](https://arxiv.org/html/2603.08497)
7. [Texture or Semantics? Font Recognition in VLMs (arXiv 2503.23768)](https://arxiv.org/html/2503.23768v3)
8. [More Images, More Problems: VLM Multi-Image Failure Modes (arXiv 2601.07812)](https://arxiv.org/html/2601.07812)
9. [GenArena: Pairwise vs. Pointwise for Visual Generation (arXiv 2602.06013)](https://arxiv.org/html/2602.06013)
10. [Cross-Cultural Expert-Level Art Critique with VLMs (arXiv 2601.07984)](https://arxiv.org/html/2601.07984)
11. [RULERS: Locked Rubrics and Evidence-Anchored Scoring (arXiv 2601.08654)](https://arxiv.org/pdf/2601.08654)
12. [Rubric-Based Evals & LLM-as-a-Judge (Medium / Adnan Masood)](https://medium.com/@adnanmasood/rubric-based-evals-llm-as-a-judge-methodologies-and-empirical-validation-in-domain-context-71936b989e80)
13. [Recommending Usability Improvements with MLLMs (arXiv 2604.25420)](https://arxiv.org/html/2604.25420)
14. [MobileVLM: Intra- and Inter-UI Understanding (arXiv 2409.14818)](https://arxiv.org/html/2409.14818v2)
