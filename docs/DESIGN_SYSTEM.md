# DIFFO — Design System

Version 1 · 29 July 2026
Companion to `docs/CREATIVE_DIRECTION.md` and `docs/SITEMAP.md`
Specification only — no implementation.

---

## 0. What makes this feel premium

Before any values, the governing idea — because a design system is mostly a set of refusals.

Premium is not gloss. It is not gradients, glassmorphism, drop shadows, or a lot of motion. On a photography-led editorial site, premium comes from exactly five things:

1. **Scale contrast.** A headline at 160px next to a caption at 13px. Timid type is the most common failure of nonprofit design.
2. **Whitespace used as a material.** The air *before* a headline is what makes it land.
3. **Extreme colour restraint.** Two neutrals and one accent. Everything chromatic comes from the photographs.
4. **One physics.** A single easing curve, a single radius logic, a single grid. The site feels made by one hand.
5. **Almost no shadow.** Elevation from whitespace and scale, separation from hairlines.

Every table below is downstream of those five. The system is deliberately small: **9 type styles, 13 spacing steps, 8 colours, 3 buttons, 3 card types, 1 easing curve, 3 shadows.** A system that offers thirty options produces inconsistent work; one that offers three produces a house style.

---

## 1. Typography

### 1.1 The two families

The logo is a high-contrast Didone with an eye for its O. The type system rhymes with it: one Didone that carries all the personality, one grotesque that carries all the information.

| Role | Recommendation | Why |
|---|---|---|
| **Display** | **Bodoni Moda** (variable, open licence) | It *is* a Didone — same construction as the wordmark, not an approximation. Free, variable, well-built. Deliberately not Playfair Display, which is the default choice everywhere and would make the site read as templated. |
| **Text** | **Inter** (variable, open licence) | Exceptional at 15–19px on mid-range Android, true tabular figures for the Impact tables, vast language coverage. Its neutrality is the point — the Bodoni carries the character, so the text face must not compete. |
| *Licensed upgrade* | GT Sectra / Canela / Reckless + Söhne or ABC Diatype | If budget appears. Same roles, more distinction. |

**Hard rule: Bodoni Moda is never set below 32px.** Its hairline serifs collapse at small sizes on low-DPI Android screens and it becomes illegible mush. Anything under 32px — including small headings, all UI, all body, all captions — is Inter. This single rule prevents the most likely craft failure in the build.

**Never** a third family. **Never** a script, handwriting, or slab face.

### 1.2 The scale

Fluid between the mobile and desktop values shown. Nine styles, and no more.

| Style | Family | Size (mobile → desktop) | Leading | Tracking | Weight | Use |
|---|---|---|---|---|---|---|
| **Statistic** | Bodoni Moda | 96 → 280px | 0.85 | −0.04em | 400 | The one honest number. Once per page maximum. |
| **Display XL** | Bodoni Moda | 56 → 160px | 0.92 | −0.03em | 400 | Act openers: Chances / Choices / Changes. Homepage hero. |
| **Display L** | Bodoni Moda | 40 → 96px | 0.96 | −0.025em | 400 | Page and section openers. |
| **Display M** | Bodoni Moda | 32 → 64px | 1.00 | −0.02em | 400 | Sub-sections, pull quotes, card titles at large scale. |
| **Heading** | Inter | 22 → 28px | 1.25 | −0.015em | 600 | Anything under 32px that needs hierarchy. Never Bodoni. |
| **Lead** | Inter | 20 → 24px | 1.45 | −0.01em | 400 | Standfirst under a display line. One per section. |
| **Body** | Inter | 17 → 19px | 1.65 | 0 | 400 | Everything. |
| **Caption** | Inter | 13 → 14px | 1.50 | +0.01em | 400 | Photo captions, English translations, metadata, form help. |
| **Eyebrow** | Inter | 11 → 12px | 1.40 | +0.12em | 600, uppercase | Section labels, dates, categories. Used sparingly. |

**Weights available: 400, 500, 600 in Inter. 400 only in Bodoni Moda.** Never bold a Didone — its stroke contrast already does the work, and a bold Bodoni reads as a cheap wedding invitation. Never use 700+ anywhere on the site.

### 1.3 Measure and wrapping

| Style | Target measure | Why |
|---|---|---|
| Display XL / L | **12–22 characters** | Must wrap to 2–3 lines. A display headline on one long line is the single clearest tell of an amateur layout. |
| Display M / Heading | 30–40 characters | |
| Lead | 45–55 characters | |
| Body | **60–70 characters** | Never wider. On the widest container, body sits in a 680px column offset within the grid, never spanning the full width. |
| Caption | 40–60 characters | |

Headline line breaks are **art-directed**, not left to the browser, at desktop widths. Orphans and widows are manually prevented on every Display line on the site — there are fewer than forty of them, so this is affordable, and it is exactly the kind of detail that separates premium from competent.

### 1.4 The bilingual pair

DIFFO's voice leads in Swahili (`CREATIVE_DIRECTION.md` §4.6). The typographic expression of that is fixed:

> **CHANGIA DAMU, OKOA MAISHA** — Display L, Ink
> *Give blood, save a life* — Caption, Ink-52, set directly beneath at 12px offset

The Swahili is always the larger, primary line. The English is always Caption weight in muted ink. This pairing is a component, used identically everywhere it appears, and it is one of the most distinctive things on the site.

### 1.5 Numerals

- **Tabular, lining figures** in all Impact tables and any aligned numeric column.
- **Proportional** in running text.
- The Statistic style uses Bodoni Moda's lining figures — check the "1" and "7" optically at 280px and kern by hand if needed.

### 1.6 Font delivery

A performance constraint, because the primary audience is on Tanzanian mobile data:

- Self-hosted, **variable**, WOFF2 only.
- Subset to Latin + Latin Extended-A. Drop Cyrillic, Greek, and all unused ranges.
- **Budget: 2 files, ≤ 120KB total.** Preload the two axes actually used above the fold.
- Fallback stack must be metric-adjusted so the swap causes no visible reflow.

---

## 2. Spacing

### 2.1 The scale

Base unit **4px**. Thirteen steps. Nothing off-scale, ever.

| Token | Value | Typical use |
|---|---|---|
| `space-1` | 4px | Icon-to-label nudges |
| `space-2` | 8px | Inside tight components |
| `space-3` | 12px | Form field internal padding |
| `space-4` | 16px | Default small gap; mobile gutter |
| `space-5` | 24px | Paragraph spacing; desktop grid gutter |
| `space-6` | 32px | Component internal padding |
| `space-7` | 48px | Between related blocks |
| `space-8` | 64px | Between sub-sections |
| `space-9` | 96px | Section padding, mobile |
| `space-10` | 128px | Section padding, tablet |
| `space-11` | 160px | Section padding, desktop |
| `space-12` | 200px | Act opener padding |
| `space-13` | 256px | Maximum breath. Used perhaps four times on the whole site. |

**Vertical rhythm is 8px.** Every vertical measurement resolves to a multiple of 8.

### 2.2 The asymmetry rule

The one spacing principle that does most of the work:

> **Space above a heading is at least twice the space below it.**

A Display L with 128px above and 48px below reads as *arrival*. The same heading with 88px on both sides reads as a document. This single ratio is most of what people perceive as editorial polish.

Corollary: **a heading belongs to the content beneath it, not the content above it.** Spacing must make that ownership visible.

---

## 3. Colour

### 3.1 The palette — eight values

| Token | Value | Role |
|---|---|---|
| **Ink** | `#0A0A0B` | Primary text, dark sections. Not pure black, so photographs remain the darkest thing on screen. |
| **Ink-72** | Ink at 72% | Secondary text, lead paragraphs on paper. |
| **Ink-52** | Ink at 52% | Captions, metadata, English translation lines. |
| **Ink-32** | Ink at 32% | Disabled states, placeholder text. |
| **Ink-12** | Ink at 12% | **Hairline rules — the site's only separator.** |
| **Paper** | `#FAF9F7` | Default background. Warm off-white, chosen to sit with the sunset photography; clinical white would fight it. |
| **Paper-2** | `#F2F0EC` | Subtle section alternation. Used rarely. |
| **Blue** | `#1A1AE6` *(pending vector)* | The iris. Accent only. |

Plus one functional colour, used only inside forms: **Alert** `#C0261F` for validation errors. It appears nowhere else on the site.

**That is the entire palette.** All other colour on DIFFO's website comes from DIFFO's photographs — orange canvases, green pitch, teal ocean, the red blood-drive banner. The system's job is to get out of their way.

### 3.2 Rules for Blue

1. **Never a background wash. Never a gradient.** `DESIGN_VISION.md` bans blue gradients explicitly; this system bans blue backgrounds larger than a button.
2. **One blue element per screen.** Its power is entirely its scarcity. A screen with a blue button, a blue link, a blue rule and a blue icon has no accent at all.
3. Permitted uses: the primary button, text links, focus rings, the scroll-progress hairline, the iris mark, and the English translation line where a muted grey feels too dead.
4. The value must be sampled from the **vector logo**, not from the JPEG screenshot currently in `public/logo`. `#1A1AE6` is an estimate and will change.

### 3.3 Contrast — verified pairs

| Foreground | Background | Ratio | Verdict |
|---|---|---|---|
| Ink | Paper | ~19:1 | AAA |
| Ink-72 | Paper | ~11:1 | AAA |
| Ink-52 | Paper | ~6.5:1 | AA body, AAA large |
| **Blue** | **Paper** | **~8.6:1** | **AAA** — safe for body-size links |
| **Blue** | **Ink** | **~2.2:1** | **Fails.** Never use. |
| Paper | Ink | ~19:1 | AAA |

**Consequence, and it is a real design decision:** on dark sections, links are **Paper with a Blue underline**, never Blue text. The underline carries the brand; the text carries the contrast.

Ink-32 is decorative and disabled-state only — it never carries meaning.

### 3.4 Light and dark

**There is no theme toggle and no `prefers-color-scheme` response.** This is a brand surface, not an application. The site alternates Paper and Ink **by section, art-directed** — an ink section is a compositional decision made by the designer for pacing, in the way a magazine uses a black spread. Letting the user invert that would destroy the pacing and double the QA surface for no benefit.

### 3.5 Scrims

Text over photography always sits on a scrim, never on bare image and never with a text-shadow (text-shadow on a photograph is the single cheapest-looking effect in web design).

- **Bottom scrim:** Ink from 70% to 0%, over the bottom 45% of the frame.
- **Full scrim:** flat Ink at 35%, for full-bleed hero frames carrying centred type.
- Text on a scrim is always Paper, never Ink.

---

## 4. Grid

### 4.1 Columns

| Breakpoint | Width | Columns | Gutter | Margin |
|---|---|---|---|---|
| Mobile | < 640px | 4 | 16px | 20px |
| Tablet | 640–1023px | 8 | 20px | 32px |
| Desktop | 1024–1439px | 12 | 24px | 48px |
| Wide | ≥ 1440px | 12 | 24px | 64px |

### 4.2 The asymmetry law

> **Prose is never centred in the full container.**

Default placements on the 12-column desktop grid:

- **Body text:** columns 2–7, or 6–12. Never 1–12, never 4–9 (centred).
- **Display headlines:** columns 1–9 or 2–10 — they hang left and run long.
- **Captions:** offset from their image by one column, not aligned flush.
- **Full-bleed photography:** breaks the container entirely.

**Single-side bleed:** a contained photograph may bleed past the container margin on **one** side only, never both. This is the system's principal editorial gesture and should appear roughly once per page — enough to feel intentional, rare enough to stay special.

---

## 5. Containers

| Token | Max width | Use |
|---|---|---|
| `container-bleed` | 100vw | Full-bleed photography, act openers, ink sections |
| `container-wide` | 1440px | Galleries, the Wall, wide photo pairs |
| `container-default` | 1200px | Standard page container |
| `container-text` | 680px | Reading measure — all body copy lives here |
| `container-narrow` | 560px | Forms, single-column asks, the Join doors |

**Rule:** `container-text` is not a page-level container. It is a column placed *within* the 1200px container, off-centre per §4.2. A 680px column centred in a 1200px container is the layout of a blog, not a magazine.

---

## 6. Border radius

Radius is a function of **role**, not of size. That is the whole rule, and it makes every decision obvious.

| Token | Value | Applies to | Why |
|---|---|---|---|
| `radius-0` | 0 | Full-bleed images, section edges, tables, hairlines | Content you *look at* has square corners. Editorial gravity. |
| `radius-sm` | 4px | Tags, badges, inline chips | |
| `radius-md` | 8px | Contained images, video, the Wall tiles | Just enough to feel considered, not enough to feel soft. |
| `radius-lg` | 12px | Input fields, small containers | |
| `radius-xl` | 16px | Modals, sheets, large containers | |
| `radius-full` | 999px | **Buttons, pills, avatars, the iris** | Chrome you *touch* is fully round. |

**The logic:** the mark is an eye — a circle. Interactive elements are circular in spirit; content is rectangular. A visitor will never articulate this, but it is why the site holds together.

**Nesting:** inner radius = outer radius − padding. A 16px container with 8px padding holds an 8px child. Concentric corners are one of those details that reads as expensive without anyone knowing why.

---

## 7. Shadows

### 7.1 The philosophy

**95% of this site has no shadow at all.** Elevation is communicated by whitespace and scale; separation is communicated by a 1px Ink-12 hairline. The hairline is DIFFO's divider — not the shadow, not the border, not the grey box.

Shadows exist only for elements that genuinely float above the page *temporarily*. There are three, and they are the complete set.

| Token | Specification | Only for |
|---|---|---|
| `shadow-hairline` | 1px Ink at 8%, downward, no blur | Sticky nav once the page has scrolled |
| `shadow-menu` | Layer 1: Ink 4%, y 1px, blur 2px · Layer 2: Ink 6%, y 2px, blur 8px | Dropdowns, tooltips, date pickers |
| `shadow-modal` | Layer 1: Ink 10%, y 4px, blur 24px · Layer 2: Ink 12%, y 24px, blur 64px | Modals and mobile sheets only |

Shadow colour is always tinted with **Ink**, never pure black (which greys out and looks dirty on warm Paper) and never Blue.

### 7.2 Never shadowed

Buttons · cards · images · sections · form fields at rest · anything in the page flow.

If something needs a shadow to be distinguishable from its background, the layout is wrong. Fix the spacing.

---

## 8. Buttons

### 8.1 The three variants

There are three. Not five, not "primary/secondary/tertiary/ghost/link/danger".

**Primary** — solid Blue, Paper label, pill.
The site's single call to action. **Maximum one per screen.** Used on `/join`, the three Join doors, and event registration. Nowhere else.

**Secondary** — 1px Ink-32 outline, Ink label, transparent fill, pill.
Neutral alternative alongside a Primary, and the standard button in forms.

**Text link with arrow** — Ink label, 1px Ink-32 underline, a 16px arrow glyph trailing.
**This is the dominant CTA form on the site.** Apple's "Learn more ›" pattern. Most sections end with one of these, not a button. Reserving solid buttons for genuine transactions is what keeps the site editorial rather than commercial.

### 8.2 Specification

| Size | Height | Padding (v / h) | Type style |
|---|---|---|---|
| Large | 52px | 16 / 32 | Inter 17px / 500 |
| Medium | 44px | 12 / 24 | Inter 16px / 500 |
| Small | 36px | 8 / 18 | Inter 15px / 500 |

All buttons: `radius-full`. **No shadow. No gradient. No border on Primary. No uppercase.** Icons sit 8px from the label at 20px, optically aligned (typically a 1px upward nudge).

Minimum touch target is **44 × 44px** — so Small is desktop-only, and any Small control on mobile gets an invisible expanded hit area.

### 8.3 States

| State | Primary | Secondary | Text link |
|---|---|---|---|
| Hover | Blue darkens 8% | Border → Ink-52, fill → Ink at 4% | Underline redraws left→right, 240ms; arrow moves 4px right |
| Active | Blue darkens 14% | Fill → Ink at 8% | Arrow returns to 0 |
| Focus | 2px Ink ring, 2px offset | 2px Blue ring, 2px offset | 2px Blue ring, 2px offset |
| Disabled | 32% opacity, no pointer | 32% opacity | n/a |
| Loading | Label swaps to "Sending…" | — | — |

**No scale, no lift, no shadow on hover.** Buttons change colour; they do not move. Movement on a button is a 2014 gesture and it undermines the site's stillness.

**No spinners anywhere on the site.** Loading is expressed by a label change, or by the 2px Blue progress hairline at the top of the viewport. Spinners read cheap and they date badly.

Hover states apply only on fine-pointer devices — a phone must never render a stuck hover state.

---

## 9. Cards

`DESIGN_VISION.md` bans generic cards. This system therefore permits cards for **exactly three content types**, and redefines what a card is.

### 9.1 The editorial card

> **A DIFFO card is not a box.** It has no border, no fill, no shadow, and no padding of its own. It is a photograph, a hairline, and a type stack — held together by alignment, not by a container.

Every card: image at `radius-md`, 1px Ink-12 hairline beneath the metadata block, type left-aligned to the image edge.

### 9.2 The three types

| Type | Image ratio | Content stack |
|---|---|---|
| **Event** | 3:2 | Eyebrow (date) · Display M (title) · Caption (place) · Text link ("Join this ›" or "See the photographs ›") |
| **Team** | 4:5 portrait | Heading (name) · Caption (role) · Body, one line, in their own words |
| **Partner** | Free | Logo only, greyscale, on Paper, no frame, generous surrounding space |

### 9.3 Hover

Image scales to 1.03 inside a fixed frame with hidden overflow, 600ms on the Focus curve. Title underline draws. **The card itself does not move, lift, tilt, or gain a shadow.** The photograph comes forward; the layout stays still.

### 9.4 Never a card

The three pillars. Impact statistics. Values. Mission. Anything that a conventional NGO site would put in a row of three boxes with icons. Those get **full screens with photographs** (`SITEMAP.md` §4). This is the rule most likely to be violated under deadline pressure, and it is the one that decides whether the site looks like DIFFO or like every other NGO.

---

## 10. Icons

`lucide-react` is already a dependency and is the right choice — consistent 24px grid, clean geometry, tree-shakeable.

### 10.1 Rules

- **1.5px stroke.** Never filled, never duotone.
- Sizes: **16 / 20 / 24 / 32px** only. Default 24px.
- Always inherit text colour. Icons are never Blue unless the text they accompany is.
- **Never inside a circle, badge, or coloured tile.** Icons-in-circles is banned in `CREATIVE_DIRECTION.md` §8 and it is the visual signature of the template NGO site.
- Optically aligned to the baseline — usually a 1–2px upward nudge.

### 10.2 Functional only

The permitted set is roughly: arrow-right, arrow-up-right (external), chevron, menu, close, play, share, download, check, alert, and the social marks.

**No decorative or illustrative icons. In particular, the three pillars get no icons** — Leadership is not a lightbulb, Health is not a heart, Education is not a graduation cap. They get photographs of the actual thing happening. This rule is what enforces "photography-first" when someone is in a hurry.

### 10.3 The one bespoke mark

**The iris**, extracted from the logo as a vector path. It is the site's only proprietary graphic, and it appears as: the favicon, the scroll-progress indicator, the list bullet in place of a disc, and the opening animation (`CREATIVE_DIRECTION.md`, Moment 1). Nowhere else. It is a signature, not a pattern.

---

## 11. Motion principles

Five principles. Everything in §12 descends from them.

**1. Motion clarifies. It never decorates.**
Every animation must answer *what did the visitor understand better because of this?* If there's no answer, delete it.

**2. One physics.**
A single easing curve across the entire site. This is the least visible and most powerful consistency decision available — it is why some sites feel authored and others feel assembled.

**3. Focus, not flourish.**
The brand is *Different Focus*. Things **resolve** — they come into focus, they settle. Nothing bounces, springs, spins, flips, or overshoots. An elastic ease anywhere on this site is off-brand in the literal sense.

**4. Motion is subordinate to performance.**
The primary audience is on a mid-range Android on Tanzanian mobile data. If an effect drops frames on that device, it is deleted — not optimised later, not shipped with a note. This has already been applied once: the Focus Pull is explicitly conditional (§12.6).

**5. Reduced motion is a designed state, not a disabled one.**
`prefers-reduced-motion` must produce a composition that is still beautiful and still complete — not the same page with the life removed.

---

## 12. Animation rules

### 12.1 Easing — one curve

| Name | Control points | Use |
|---|---|---|
| **Focus** | 0.16, 1, 0.3, 1 | **Everything.** Fast departure, long graceful settle. |
| Exit | 0.4, 0, 1, 1 | Elements leaving the screen only |
| Linear | — | Progress indicators and scroll-linked values only |

**Banned:** default `ease` / `ease-in-out`, springs, bounce, elastic, `steps()`. If a Framer Motion spring appears in the build, it is a bug.

### 12.2 Durations

| Token | Duration | Use |
|---|---|---|
| Micro | 150ms | Colour change on hover |
| Short | 240ms | Underline draw, icon translation |
| Medium | 400ms | Standard entrance |
| Long | 600ms | Image reveal, card hover scale |
| Signature | 700–900ms | The four signature moments only |

Nothing exceeds 900ms. Nothing under 150ms (it reads as a glitch rather than a transition).

### 12.3 The standard entrance

**Ninety per cent of the site's motion is this one thing:**

Opacity 0 → 1, plus a 20px upward translation. 500ms on Focus. Triggered when the element is 15% into the viewport. **Fires once** — never re-animating on scroll-up, which is the fastest way to make a page feel restless.

Stagger between sibling items: **60ms, maximum four items.** Beyond four, the last item arrives so late it feels broken.

### 12.4 Properties

**Animate only:** `transform`, `opacity`, and `filter` (with the caution in §12.6).
**Never animate:** width, height, top, left, margin, padding, or any property that triggers layout.

**Maximum two elements animating concurrently in the viewport.**

### 12.5 Scroll

- `lenis` at lerp ≈ 0.09. Present but barely perceptible — heavy smoothing that fights the trackpad is the fastest way to feel cheap.
- **No scroll-jacking.** No pinned sections except the three act openers.
- Scroll-linked values (the progress hairline) are linear and frame-synced.
- Parallax: **none.** It is the single most overused effect in this category and it conflicts with principle 3.

### 12.6 The four signature moments — budgets

| Moment | Budget |
|---|---|
| **The Iris** | 900ms, once per session, skippable on any input, never blocks the LCP image, never repeats on back-navigation |
| **Focus Pull** | 8px blur maximum, 600ms, **one image animating at a time**. A blur filter on multiple full-bleed images will destroy scroll performance on the target device. Must be validated on real hardware; **if it cannot hold 60fps, it ships disabled.** |
| **Act transitions** | 700ms, three occurrences on the homepage only |
| **The Wall** | 240ms hover reveal, no entrance animation on the tiles themselves — the volume is the effect |

### 12.7 Reduced motion

| Element | Reduced-motion state |
|---|---|
| The Iris | Instant reveal, first photograph already sharp |
| Focus Pull | Off — all images render sharp |
| Standard entrance | Opacity 1, no translation, no stagger |
| Card hover | Underline only, no image scale |
| Lenis | Off — native scroll |
| **Progress hairline** | **Still updates.** It is information, not decoration. |

### 12.8 Performance budget

Motion is part of the page weight budget, not exempt from it:

- LCP under **2.5s on 3G**, which is the binding constraint on the whole design
- CLS **0** — every image reserves its aspect ratio before load
- No animation may push the main thread past 16ms per frame on a mid-range Android
- Total JS for motion (framer-motion + lenis) monitored as a line item; if the Focus Pull is dropped, re-evaluate whether framer-motion is still earning its weight

---

## 13. Section spacing

The rhythm of the page — the thing most responsible for whether the site reads as premium or as a document.

### 13.1 Standard vertical padding

| Section type | Mobile | Tablet | Desktop |
|---|---|---|---|
| **Act opener** | 128px | 160px | 200–256px |
| **Standard section** | 96px | 128px | 160px |
| **Compact section** (tables, partners, forms) | 64px | 80px | 96px |
| **Full-bleed photography** | 0 | 0 | 0 |

Inside a section: 48px between related blocks, 64px between sub-sections.

### 13.2 The rhythm rules

**1. Never two consecutive sections with identical vertical padding.**
Uniform rhythm reads as a template. Alternate: a 160px section, then a full-bleed 0, then a 96px compact, then a 200px act opener. Pace is composed, exactly as in a magazine.

**2. Full-bleed photography butts hard.**
No padding above or below. The abrupt edge against a spacious type section is the site's strongest compositional contrast, and adding 40px of Paper around a photograph destroys it.

**3. Air before an act opener.**
Every act opener gets a minimum of 20vh of clear space above its first line. This is where the Statistic and the Display XL earn their scale.

**4. The last section before the footer gets +64px.**
The page needs to land, not stop.

**5. Ink sections gain 20% padding.**
Dark backgrounds visually compress; matching a light section's padding numerically makes an ink section feel tighter than it is.

---

## 14. Appendix — forms and focus

`/join/volunteer` is the site's highest-value conversion (`SITEMAP.md` §6) and depends on these.

**Fields:** 52px height, `radius-lg`, 1px Ink-12 border, Paper fill, 16px internal padding, Inter 17px. Focus: border → Blue, plus a 2px Blue ring at 2px offset.

**Labels above fields, always.** Never placeholder-as-label — it fails accessibility, disappears on input, and looks cheap on mobile.

**Errors:** Alert colour, Caption size, beneath the field, with a text explanation. Never colour alone; never a red glow.

**The volunteer form is three fields.** Name, WhatsApp number, what you're drawn to. Every additional field costs sign-ups.

**Focus ring, site-wide:** 2px Blue, 2px offset, `radius-full` on pill elements and matching radius elsewhere. It is never removed. It is visible on Paper and on Ink (on Ink it gains a 1px Paper inner ring to stay legible).

---

## 15. Never

A consolidated list, because refusals are the system.

Gradients of any kind · blue backgrounds larger than a button · drop shadows on cards, buttons, or images · glassmorphism or blur-behind panels · icons in circles · a third typeface · Bodoni below 32px · bold Didone · uppercase body text · letter-spaced body text · centred prose in a full container · text-shadow over photography · spinners · scroll-jacking · parallax · spring or bounce easing · hover lift on buttons · animated counters · carousels · a theme toggle · pure black · pure white · placeholder-as-label · any value not in these tables.

---

## 16. Blocked

1. **Exact Blue** — must be sampled from the vector logo. `#1A1AE6` is estimated from a JPEG screenshot and every contrast figure in §3.3 depends on it.
2. **Vector logo** with the iris as an extractable path (§10.3, and Moment 1 cannot be built without it).
3. **Type licences** if the licensed upgrade path in §1.1 is taken.
4. **Real-device validation** of the Focus Pull on a mid-range Android before it is committed to (§12.6).

---

*Specification only. No code written.*
