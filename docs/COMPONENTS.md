# DIFFO — Component Inventory

Version 1 · 29 July 2026
Builds on `DESIGN_SYSTEM.md`, `SITEMAP.md`, `HOMEPAGE.md`
Specification only — no code.

---

## 1. The reusability contract

Eight rules. Every component obeys all eight, and most components that fail in practice fail one of the first two.

**1 · No component sets its own outer margin.**
Spacing between things is owned by `Section` and `Grid`, never by the component itself. This is the single largest cause of unreusable components: the moment a card carries `margin-bottom: 48px`, it can only ever live in one layout.

**2 · Components take slots, never hardcoded copy.**
No English string, no Swahili string, no image path lives inside a component. A component that knows its own words can be used once.

**3 · No component knows what page it is on.**
No `isHomepage`. If behaviour differs by page, that is a variant passed in, or two components.

**4 · One job each. Four variants maximum.**
If a component needs a fifth variant, it is two components wearing one name.

**5 · Every media component reserves its aspect ratio before load.**
CLS 0 is non-negotiable (`HOMEPAGE.md` §7). No component may ship without a declared ratio.

**6 · Motion is configurable, never hardcoded.**
Every animated component accepts a motion setting, so `prefers-reduced-motion` and the Focus-Pull performance kill-switch (`DESIGN_SYSTEM.md` §12.6) can be applied globally rather than hunted down component by component.

**7 · Every interactive component owns a visible focus state, and none may remove it.**
2px Blue, 2px offset. Not a decision made per instance.

**8 · Every component survives bad content.**
A 60-character Swahili line where 20 were expected. A missing photograph. An empty list. A name with no quote. If a component breaks on any of these, it is not finished. Empty and overflow states are designed, not discovered.

---

## 2. The inventory

**44 components, 7 tiers.** Deliberately small — `DESIGN_SYSTEM.md` §0 argues that a system offering thirty options produces inconsistent work. The same logic applies here.

| Tier | Count | Components |
|---|---|---|
| **A · Primitives** | 9 | Button · TextLink · IconButton · Icon · Eyebrow · DisplayLine · BilingualPair · Prose · Tag |
| **B · Layout** | 5 | Container · Section · Grid · Bleed · Divider |
| **C · Media** | 4 | Figure · FullBleedFigure · MediaPair · VideoFrame |
| **D · Content blocks** | 8 | Hero · Statistic · PullQuote · Voice · Timeline · ChoicePanel · EmptyState · DataTable |
| **E · Cards & collections** | 7 | EventCard · TeamCard · PartnerLogo · CardRow · Gallery · Lightbox · LogoWall |
| **F · Forms** | 5 | Form · Field · ChoiceGroup · AmountSelector · FormStatus |
| **G · Global chrome** | 6 | Nav · MobileMenu · Footer · ProgressRail · LoadBar · SkipLink |

Files live in `/components`, grouped by tier. Shared utilities in `/lib`. Both directories currently exist and are empty.

---

## 3. Global chrome

### Nav

**Why it exists.** Six destinations, permanently reachable once the visitor has committed to the page. Its absence at the top of the homepage is as designed as its presence everywhere else.

**Anatomy.** Wordmark (link to `/`) · six text links · one Primary button (`Join`).

**Variants.**
| Variant | Behaviour |
|---|---|
| `hidden-until-scroll` | Homepage only. Absent until 100vh, then fades in over 400ms. Protects the iris moment. |
| `persistent` | Every other page. Present from load. |

**States.** At rest: transparent, no border. Scrolled: Paper background, `shadow-hairline`. Over a dark hero: Paper text, inverted, switching at the hero boundary.

**Motion.** Fade only, 400ms on Focus. **The bar never shrinks, collapses, or hides-on-scroll-down.** Hide-on-scroll is a mobile pattern that reads as fidgety on an editorial site and it costs the visitor their orientation.

**Responsive.** Below 1024px collapses to wordmark + `Join` + menu trigger. `Join` remains visible at all breakpoints — the one permitted sticky CTA (`DESIGN_SYSTEM.md` §8).

**Accessibility.** Landmark region. Current page marked, not merely coloured. Full keyboard traversal. Contrast re-verified in the inverted state.

**Never.** Dropdowns. A mega-menu. A search field. A second button.

---

### MobileMenu

**Why it exists.** Six links on a phone.

**Anatomy.** Full-screen Ink sheet · six links at Display M · `Join` as a Large Primary at the bottom · close IconButton top-right.

**Motion.** Sheet rises 240ms on Focus; links stagger in at 40ms. Closing is 180ms on the Exit curve — leaving is always faster than arriving.

**Accessibility.** Focus trapped while open. `Escape` closes. Background scroll locked. Focus returns to the trigger on close. Under reduced motion the sheet appears without transition.

**Never.** A hamburger that morphs into an X with a spring. A slide-in drawer covering 80% of the screen.

---

### Footer

**Why it exists.** The page must land, not stop — and this is where the traditional NGO front door has been deliberately demoted (`SITEMAP.md` §1).

**Anatomy, in order.**
1. **Wordmark, full width, edge to edge.** At that scale the eye in the logo becomes an actual eye looking back at the reader.
2. Four Caption columns: *Organisation* (About, Team, Partners) · *Take part* (Volunteer, Give, Partner) · *Find us* (Contact, Instagram, location) · *Legal* (Privacy, Image & Consent Policy, Accessibility).
3. Registration number, city, copyright.

**Variants.** `full` (default) · `compact`, for utility pages — wordmark and legal row only.

**Motion.** Standard entrance on the wordmark. Optionally a **single slow blink** of the iris when the footer first enters view — cut if it reads as cute rather than quiet (`HOMEPAGE.md` §16).

**Responsive.** Columns stack to two, then one. The wordmark stays full-bleed at every width; it is the closing image.

**Never.** A newsletter signup. A donate button. A social icon row in circles. Nine columns of links.

---

### ProgressRail

**Why it exists.** The visitor should always know they are inside a three-act structure and how far through it they are.

**Anatomy.** 2px Blue hairline with three tick marks at the act boundaries.

**Variants.** `three-act` (homepage) · `linear` (long pages: pillar pages, `/impact`) · `off`.

**Responsive.** Right edge on desktop, top edge on mobile.

**Motion.** Scroll-linked, linear easing, frame-synced. **Remains active under reduced motion** — it is information, not decoration.

---

### LoadBar

2px Blue hairline at the top of the viewport during route transitions and form submissions. **The site's only loading indicator.** No spinners anywhere (`DESIGN_SYSTEM.md` §8.3) — they read cheap and date badly.

### SkipLink

Hidden until focused, then appears as a Primary button top-left: *Skip to content*. Non-negotiable, first element in the document.

---

## 4. Hero

### Hero

**Why it exists.** Every page needs an opening that orients a stranger in one screen — because most sessions arrive deep-linked from Instagram, not at `/` (`SITEMAP.md` §5).

**Anatomy.** Media layer (Figure or FullBleedFigure) · optional Scrim · Eyebrow · DisplayLine · optional BilingualPair · optional Prose lead · optional action slot · optional scroll cue.

**Variants — four, and no more.**

| Variant | Used on | Composition |
|---|---|---|
| `iris` | `/` only | Full-bleed, iris reveal, three Display XL lines, scroll cue. The signature. |
| `full` | Pillar pages, `/wall` | Full-bleed photograph, type on scrim, one action. |
| `split` | `/events`, `/join`, `/about` | Type left on Paper, contained photograph right. Lighter, faster to load. |
| `plain` | `/impact`, `/contact`, utility | Type only, no photograph. Signals the register change to evidence and function. |

**Configuration.** Media (desktop and mobile sources, separately — see below) · eyebrow · headline with art-directed line breaks · optional bilingual pair · lead · actions · scrim opacity · height (`full` / `three-quarter` / `auto`).

**Art direction — the important one.** Hero accepts **two independent image sources, not one image with a crop rule.** The homepage uses the wide beach gathering on desktop and the girl on the floodlit pitch on mobile — different photographs, chosen for their orientation (`HOMEPAGE.md` §4.1). A component that only crops would waste both.

**Motion.** `iris`: 900ms mask expansion, once per session, skippable, never on back-navigation. All others: standard entrance on the type; **the hero image never focus-pulls** — it is the LCP element and must render sharp immediately.

**Accessibility.** Headline is the page's single `h1`. Scrim contrast verified per image, not assumed. Reduced motion renders the animated end-state exactly.

**Never.** A carousel. A video background. Two competing actions.

---

## 5. Section layout

These four are the spine. Almost every page is a stack of `Section`s containing a `Grid`.

### Section

**Why it exists.** To own all vertical rhythm in one place, so that pacing is a system decision rather than forty individual ones — and so rule 1 of the contract can hold.

**Configuration.**
| Setting | Options |
|---|---|
| `background` | `paper` · `paper-2` · `ink` · `none` (for full-bleed media) |
| `rhythm` | `act` (128/160/200–256px) · `standard` (96/128/160) · `compact` (64/80/96) · `flush` (0) |
| `container` | `bleed` · `wide` · `default` · `text` · `narrow` |
| `divider` | top · bottom · none |

**Built-in rules the component enforces automatically:**
- **Ink backgrounds gain 20% padding.** Dark compresses visually; matching a light section numerically makes it feel tighter than it is (`DESIGN_SYSTEM.md` §13.2).
- **Two adjacent sections may not share both `background` and `rhythm`.** Uniform rhythm reads as a template. Building this as a development-time warning rather than a style guideline is what makes it actually hold under deadline pressure.
- **`flush` sections butt hard** — no padding, ever.

### Container

Five max-widths — `bleed` 100vw · `wide` 1440 · `default` 1200 · `text` 680 · `narrow` 560 — with responsive gutters (20/32/48/64px).

**The rule it exists to enforce:** `text` is never a page-level container. It is a 680px column placed *within* the 1200px container, off-centre. A 680 column centred in 1200 is the layout of a blog, not a magazine.

### Grid

12 / 8 / 4 columns with the gutters from `DESIGN_SYSTEM.md` §4.1.

**Enforces the asymmetry law:** prose defaults to columns 2–7 or 6–12, never 1–12 and never centred. Centring prose in the full container requires an explicit override, which should be rare enough to notice in review.

### Bleed

Wraps a child so it breaks the container margin on **one side only** — `left` or `right`, never `both`. The page's principal editorial gesture, budgeted at roughly **once per page**. A development-time warning when a second appears on the same route.

### Divider

1px Ink-12 hairline. **The site's only separator** — not shadows, not borders, not grey boxes (`DESIGN_SYSTEM.md` §7.1).

---

## 6. Media

### Figure

The workhorse. Most-used component on the site.

**Anatomy.** Ratio-reserved frame · image · optional scrim · optional caption block (place, date, name, quote).

**Configuration.** Source · ratio (`3:2` · `4:5` · `16:9` · `1:1` · `auto`) · radius (`0` for bleed, `8px` contained) · caption · scrim (`none` · `bottom` · `full`) · focus-pull on/off · priority (for LCP images).

**Motion — the Focus Pull.** Enters at 8px blur, resolves to sharp over 600ms as it reaches viewport centre. This is the brand idea as an interaction: scrolling becomes focusing.

**Three hard constraints on it:**
1. **One image animating at a time**, globally.
2. **Never on a priority image** (heroes).
3. **Ships disabled if it cannot hold 60fps** on a mid-range Android. Because it is a component setting rather than per-instance CSS, that kill-switch is one change, not forty.

**Caption is not optional in practice.** An uncaptioned photograph is decoration; a captioned one is testimony (`CREATIVE_DIRECTION.md` §4.1). Missing captions should surface as a build warning.

**Never.** A filter. A duotone. A hover zoom outside a card context.

### FullBleedFigure

Figure at 100vw with `radius-0`, `rhythm: flush`, and a required scrim if type sits over it. Separate from Figure because its layout behaviour is genuinely different, not merely a variant.

### MediaPair

Image and text side by side. **Reversible** — `media-left` or `media-right` — which is what makes the three pillar sections read as three different rooms rather than three copies of one layout (`HOMEPAGE.md` §7–9).

**Configuration.** Media side · column split (`5/7`, `6/6`, `7/5`) · vertical alignment · bleed on the media side · background.

**Responsive.** Always stacks to media-above-text below 768px, regardless of side — reversed stacking on mobile confuses reading order and breaks the DOM/visual match.

**Motion.** Media focus-pulls; text block enters 120ms behind it.

### VideoFrame

Muted, `playsInline`, poster frame required, lazy below the fold, with visible play/pause and captions.

**Deliberately constrained:** at most one instance per page, never above the fold, never as a hero, and only after the page's image budget is met. The three files in `public/videos` are tempting and would cost more than they return (`HOMEPAGE.md` §7).

---

## 7. Cards

`DESIGN_VISION.md` bans generic cards. So there are exactly three, and the definition is inverted:

> **A DIFFO card is not a box.** No border, no fill, no shadow, no padding of its own. A photograph, a hairline, and a type stack — held together by alignment.

### EventCard

**Anatomy.** Figure 3:2 → Divider → Eyebrow (date) → DisplayLine at Display M (title) → Caption (place) → TextLink.

**Variants.** `upcoming` (action: *Join this ›*) · `past` (action: *See the photographs ›*) · `featured` (spans two columns, ratio 16:9).

**States.** Hover: photograph scales 1.03 inside a fixed frame over 600ms; title underline draws. **The card does not lift, tilt, gain a shadow, or move.** The photograph comes forward; the layout stays still.

**Accessibility.** The whole card is one link with one accessible name; the trailing TextLink is decorative and hidden from assistive technology. Nested interactive elements inside a card link are a common and avoidable failure.

**Used on.** `/`, `/events`, pillar pages.

### TeamCard

Figure 4:5 portrait → name (Heading) → role (Caption) → one line in their own words (Body).

**Youth-led is DIFFO's central claim and these faces are the entire proof of it** — so portraits are large, and the "Meet Our Amazing Team" circular-avatar grid is explicitly out.

**Variants.** `full` (with quote) · `compact` (name and role only, for a large team).

### PartnerLogo

Logo on Paper, greyscale at rest, full colour on hover, no frame, no box, generous surrounding space. Fixed optical height rather than fixed width, so logos of different proportions read as the same size — the detail that separates a considered logo wall from a lazy one.

### CardRow

The **only** grid of cards on the site. 2 / 3 / 4 columns, 60ms stagger, maximum four items.

**Requires an `EmptyState`.** A CardRow that can render zero items without one is incomplete.

**Never used for:** the three pillars, impact statistics, values, or mission. Those get full screens with photographs (`DESIGN_SYSTEM.md` §9.4). This is the rule most likely to break under deadline pressure and the one that decides whether the site looks like DIFFO or like every other NGO.

---

## 8. Gallery

### Gallery

**Why it exists.** One photograph is an anecdote; sixty at once is undeniable. The cumulative-evidence argument, as a component.

**Anatomy.** Mosaic of mixed-ratio tiles · 8px gutters · optional Tag filter row · optional Lightbox.

**Variants.**
| Variant | Used on | Behaviour |
|---|---|---|
| `mosaic` | `/wall` | Everything DIFFO has. Filter chips by pillar. Lightbox on. |
| `preview` | `/` | ~40 tiles desktop, 24 mobile. No filters. Links onward to `/wall`. |
| `strip` | `/events/[slug]` | One event's photographs, horizontal scroll on mobile, grid on desktop. |

**Motion — the important instruction.** **Tiles do not animate in.** No stagger, no cascade, no fade-up. The whole mosaic is simply there the moment it enters the viewport, because the volume *is* the effect and revealing it piece by piece would destroy exactly the impression it exists to create.

Hover (or tap) reveals a one-line caption on a bottom scrim over 240ms.

**Performance.** The heaviest component on the site by an order of magnitude. Tiles are served at display size — never full-resolution frames scaled down in the browser — aggressively compressed, and lazy-loaded below the fold. **If the page budget is threatened, tile count comes down before anything else is cut.**

**Accessibility.** Every tile has real alt text. Filters are proper toggle controls with announced state, not styled divs. Grid is keyboard-traversable.

**Never.** Pagination that hides the volume. A masonry library. Infinite scroll.

### Lightbox

Full-screen Ink overlay · image at natural ratio · caption · previous/next/close IconButtons · counter.

Focus trapped. `Escape` closes. Arrow keys navigate. Focus returns to the originating tile. Background scroll locked. Opens at 240ms, closes at 180ms.

**Never.** Autoplay. A slideshow timer. Social share buttons.

### LogoWall

A grid of PartnerLogos with optional one-line relationship notes. Quiet, monochrome, generously spaced — **calm is the credibility signal here, and animation would cheapen it.**

---

## 9. Buttons

### Button

**Three variants. Not five, not six.**

| Variant | Appearance | Use |
|---|---|---|
| `primary` | Solid Blue, Paper label, pill | **One per screen, maximum.** Reserved for the highest-value action on the page. |
| `secondary` | 1px Ink-32 outline, transparent fill, pill | The neutral alternative, and the default in forms. |
| `ghost` | No border, Ink label, pill hit area | Menus and toolbars only. |

**Sizes.** Large 52px · Medium 44px · Small 36px (desktop only — Small on mobile requires an invisible expanded hit area to reach the 44px minimum).

**States.** Hover darkens; active darkens further; focus shows a 2px ring; disabled at 32% opacity; loading swaps the label to text.

**Two rules worth restating because they are the ones people break:**
- **Buttons change colour on hover. They do not move.** No scale, no lift, no shadow. Movement on a button undermines the site's stillness.
- **No spinners.** Loading is a label change, or the LoadBar.

**Never.** Uppercase. A gradient. An icon-only button without an accessible label. Two Primaries on one screen.

### TextLink

**The dominant call to action on this site.** Label + trailing arrow, 1px Ink-32 underline.

Most sections end with one of these, not a button. Reserving solid buttons for genuine transactions is what keeps the site editorial rather than commercial.

**Motion.** On hover the underline redraws left→right over 240ms and the arrow translates 4px. **This is the site's one piece of micro-delight** — it should feel precise, not playful.

**Variants.** `default` · `inverse` (on Ink: Paper label with a Blue underline, per the contrast finding in `DESIGN_SYSTEM.md` §3.3) · `external` (arrow-up-right, opens new tab, announced) · `download` (download icon, announces file type and size).

### IconButton

Square hit area, minimum 44px, `radius-full`, always with an accessible label. Used for menu, close, lightbox controls, and nothing else.

### Icon

A thin wrapper whose entire purpose is enforcing the rules: 1.5px stroke, sizes 16/20/24/32 only, always `currentColor`, never filled, **never inside a circle or badge**.

**The enforcement that matters:** the three pillars have no icons. Leadership is not a lightbulb. Making Icon a component with a constrained set is what stops that decision eroding when someone is in a hurry.

---

## 10. Timeline

### Timeline

**Why it exists.** Three places need chronology and none of them should be a paragraph: `/about` (founding to now), `/impact` (year by year), and pillar pages (how a programme grew).

**Anatomy.** A vertical Ink-12 rule in the left column · year markers hanging in the margin · entries in the reading column, each: year (Eyebrow) → title (Heading) → one Body line under 45 words → optional Figure → optional TextLink.

**Variants.** `story` (prose-led, `/about`) · `milestone` (dense, compact spacing, `/impact`) · `programme` (photograph per entry).

**Vertical always.** No horizontal timeline: they require scroll-jacking, which is banned (`DESIGN_SYSTEM.md` §12.5), and they are unusable on a phone.

**Motion.** Entries use the standard entrance with a 60ms stagger, capped at four visible at once. **The connecting rule does not draw itself in** — a self-drawing line is a decoration that delays the content behind it.

**Responsive.** Below 768px the year moves from the margin to above the title; the rule persists at 20px from the left edge.

**Accessibility.** A real ordered list. Years are content, not decorative labels.

**Never.** A snake/zigzag layout. Alternating left-right entries. Animated connecting lines.

---

## 11. Testimonials

There is **no testimonial slider**. Carousels are banned (`DESIGN_SYSTEM.md` §15) and they hide most of their content by default, which is a strange thing to do with your most persuasive material. Two components instead.

### Voice

**Why it exists.** The homepage's emotional peak (`HOMEPAGE.md` §14) and the strongest single unit on the site: one person, one sentence, at scale.

**Anatomy.** FullBleedFigure · 45% scrim · quote in Display M, Paper, **12–22 characters per line** so it wraps to three or four lines · attribution in Caption: name, age, which gathering.

**Motion.** The image focus-pulls at **700ms — slower than every other image on the site**, so the section physically decelerates. The quote fades in 300ms behind it, **no rise, no stagger**. This is the only place on the site where an element fades without moving, and that stillness is why it lands.

**Variants.** `full` (full-bleed, homepage) · `contained` (within the grid, for pillar pages).

**Requires.** A real quote from a real participant, with consent. This component cannot ship with placeholder copy.

**Never.** Quotation-mark graphics. A circular avatar. A star rating. More than one per page.

### PullQuote

The inline form. Display M, hanging into the left margin at columns 1–7, with a Blue Divider above. Used to break long prose on `/about` and pillar pages.

---

## 12. Forms

`/join/volunteer` is the site's highest-value conversion (`SITEMAP.md` §6). These components decide whether it works.

### Form

**Anatomy.** Optional heading → Fields → Consent → submit Button → FormStatus.

**Variants.** `volunteer` (three fields) · `partner` (five) · `contact` (four).

**Behaviour.**
- Validation **on blur, not on keystroke** — validating as someone types is hostile.
- Errors summarised at the top *and* marked at the field, with focus moved to the summary on failed submit.
- **Success replaces the form**, it does not sit beneath it, and it says what happens next and when.
- Never disables submit while incomplete — an inert button with no explanation is a dead end.

### Field

Label **above** the input, always. 52px height, `radius-lg`, 1px Ink-12 border, Paper fill.

Focus: border → Blue, plus a 2px Blue ring at 2px offset. Error: Alert border, Alert message beneath, with a text explanation — **never colour alone, never a red glow**.

**Types.** `text` · `tel` (correct mobile keypad, and the WhatsApp field must accept international formats) · `email` · `textarea` · `select`.

**Never placeholder-as-label.** It fails accessibility, disappears on input, and looks cheap on a phone.

### ChoiceGroup

Radio or checkbox set rendered as pill Tags rather than default controls — used for *what are you drawn to* on the volunteer form. Keyboard-navigable as a real group, with the native input preserved underneath.

### AmountSelector

For `/join/give`. Three or four preset amounts, each **tied to a concrete thing** — *one Physics textbook for one girl at Bethsaida*, *one sickle-cell screening*, *one canvas kit* — beside a Figure of that exact thing happening. Plus a free-entry field.

**Two hard rules:**
- **No pre-selected amount.** No pre-ticked recurring checkbox. Recurring is offered once, unticked, after the amount is chosen.
- **Dual payment rails**: mobile money (M-Pesa, Tigo Pesa, Airtel Money) and card, presented with equal weight. Card-only excludes DIFFO's domestic base; mobile-money-only excludes the diaspora.

**Blocked:** cannot be built until DIFFO confirms what it can actually accept (`SITEMAP.md` §9).

### FormStatus

Idle · submitting (LoadBar, label change, **no spinner**) · success (replaces the form) · error (retryable, with a human fallback — a WhatsApp number, not just "try again").

---

## 13. Content primitives

| Component | Purpose | Key constraint |
|---|---|---|
| **DisplayLine** | Headlines at Display XL/L/M | Accepts **art-directed line breaks**. Orphans and widows are prevented manually on all ~40 display lines on the site — affordable at that count, and exactly the detail that separates premium from competent. |
| **BilingualPair** | Swahili line + English translation | Swahili always larger and primary; English always Caption at Ink-52 beneath, 12px offset. **Existing as a component is what makes the Swahili-led voice structural rather than a matter of discipline** — nobody can forget the pattern. English is a required field, so a Swahili line can never ship untranslated. |
| **Statistic** | The one honest number | **Does not count up.** A counting animation says *look at this number*; a number simply, enormously present says *this is a fact*. Tabular figures. One per page, enforced. |
| **Eyebrow** | Section labels, dates, categories | 11–12px, +0.12em tracking, uppercase. The only uppercase text on the site. |
| **Prose** | Body copy blocks | Locked to `container-text`. **Warns above 45 words per paragraph** (`CREATIVE_DIRECTION.md` §4.2). |
| **Tag** | Gallery filters, event categories | Pill, `radius-full`, toggleable with announced state. |
| **ChoicePanel** | One of the three doors | Figure + Display M verb + one line + Button. Used on `/` §15 and `/join`. Equal weight always — the moment *Give* is visually larger than the other two, the site becomes a fundraising funnel. |
| **EmptyState** | Designed empty states | Display M line + one TextLink, at full section padding. **Required by CardRow and Gallery.** The events empty state — *Nothing scheduled this month. Join the WhatsApp group and you'll know first ›* — matters more than most populated states: an events page showing three dead dates from last year destroys more credibility than having no events page at all. |
| **DataTable** | `/impact` figures | Tabular lining figures, Ink-12 hairline rules, no zebra striping, no borders. Scrolls horizontally in its own container on mobile — **the page body never scrolls sideways.** Its plainness is the credibility signal. |

---

## 14. Build order

Dependency-ordered, so nothing is built twice.

1. **Tier B + A** — Container, Section, Grid, Divider, Button, TextLink, Icon, Eyebrow, DisplayLine, Prose. Nothing else can be composed without these.
2. **BilingualPair, Figure, FullBleedFigure** — the voice and the workhorse.
3. **Nav, Footer, SkipLink, ProgressRail** — the shell, so real pages can be assembled.
4. **Hero (all four variants), MediaPair, Bleed** — enough to build a complete pillar page end to end. **Build one pillar page fully before anything else**; it exercises most of the system and will expose what's wrong while it is still cheap to fix.
5. **EventCard, CardRow, EmptyState, TeamCard, PartnerLogo, LogoWall.**
6. **Gallery, Lightbox** — heaviest, and the most likely to be cut down on performance grounds. Build against a real mid-range Android.
7. **Voice, PullQuote, Statistic, Timeline, DataTable, ChoicePanel.**
8. **Forms** — last, because `/join/give` is blocked on payment infrastructure and may ship as a placeholder.

---

## 15. Blocked

Components that cannot be completed until DIFFO supplies what's missing:

| Component | Blocked on |
|---|---|
| **Hero** (`iris`) | Vector logo with the iris as an extractable path |
| **Statistic** | A verified headline figure — must not launch on a placeholder |
| **Voice** | A real participant quote, with consent |
| **BilingualPair** | The Leadership Swahili line; ideally an organisation-level line for the hero |
| **AmountSelector** | Payment infrastructure, and the concrete cost of one textbook / one screening |
| **Figure** (everywhere) | Original full-resolution photographs — several current files are Instagram screenshots carrying app UI |
| **All colour** | The exact Blue, sampled from the vector logo rather than estimated from a JPEG |

---

*Specification only. No code has been written.*
