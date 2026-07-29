# DIFFO — Homepage Design

Version 1 · 29 July 2026
Builds on `CREATIVE_DIRECTION.md`, `SITEMAP.md`, `DESIGN_SYSTEM.md`
Design specification — no code.

---

## 1. What this page is

The homepage does not inform. **It argues.**

Its structure is DIFFO's own tagline used as a three-act script — *a young person is given a **chance** → they make a **choice** → something **changes*** — and its job is to move a stranger from indifference to intent in roughly ninety seconds of scrolling.

**Sixteen sections. Target length ≈ 15 viewport heights on desktop, ≈ 22 on mobile.** That is long for a homepage and short for a story. Anything beyond it is padding and should be cut before build.

**A note on the copy below:** all English lines are *indicative* — written to establish register and length, not to be shipped. All Swahili lines are marked either as DIFFO's own real campaign language (usable now) or as **[Swahili needed]**. I have not invented Swahili copy. Writing an organisation's native-language voice for it is precisely the wrong thing for an outsider to do, and it is the one part of this site DIFFO must author itself.

---

## 2. Global scroll behaviour

**Smoothing.** `lenis` at lerp ≈ 0.09. Present, barely perceptible. It should feel like weight, not like lag.

**No scroll-jacking. No pinning. No parallax.** `DESIGN_SYSTEM.md` §12.5 permits pinning on the three act openers — **we are not spending that permission.** The act openers use air instead of pinning, which is the more confident choice and keeps the page honest on a trackpad. That allowance should be revoked from the system.

**The navigation** is absent until the visitor has scrolled past the hero (100vh), then fades in over 400ms and stays, gaining `shadow-hairline`. Hiding it lets the iris moment land uninterrupted; bringing it back permanently means a visitor who has decided is never more than one click from acting.

**The progress hairline.** 2px Blue, right edge on desktop, top edge on mobile. It carries **three tick marks** at the act boundaries, so the visitor can always see they are inside a three-part structure and how far through it they are. This is the page's only persistent piece of chrome besides the nav, and it is information — so it remains active under reduced motion.

**Entrances fire once.** Nothing re-animates on scroll-up. A page that replays itself feels restless and cheap.

**Focus Pull budget.** Only sections 4, 5, 7, 8, 9 and 14 carry the focus-pull reveal, and **only one image animates at a time**. The hero is explicitly excluded — it is the LCP image and must render sharp and immediately.

---

## 3. The emotional progression

The curve the page is engineered to produce. The peak is deliberately placed **late and quiet**, not at the hero.

| # | Section | Emotional state | Temperature |
|---|---|---|---|
| 1 | Iris + Hero | Held breath, then composure | Cool, still |
| 2 | The Statement | Orientation, slight surprise at the tone | Cool |
| 3 | *Chances* | Anticipation | Cool |
| 4 | The Face | **Recognition** — a peer, not a beneficiary | Warming |
| 5 | The Room | Reframing — "this is not what I expected" | Warm |
| 6 | *Choices* | Attention sharpening | Warm |
| 7–9 | Leadership · Education · Health | Belief accumulating through specifics | Warm, steady |
| 10 | What's next | Immediacy — "this is happening on Saturday" | Bright |
| 11 | *Changes* | Expectation of proof | Cooling |
| 12 | The Number | Conviction | Cool, hard |
| 13 | The Wall | Undeniability | Rising |
| 14 | The Voice | **Emotional peak** — quiet, intimate, one person | Warm, hushed |
| 15 | Three doors | Agency, momentum | Bright, clear |
| 16 | Footer | Closure | Still |

The important structural decision: **the emotional climax is section 14, immediately before the ask, and it is the quietest moment on the page.** Loud endings produce admiration; quiet ones produce action. And placing proof (12–13) *before* intimacy (14) means the visitor's feeling arrives already justified — they have permission to be moved.

---

## 4. The sections

---

### 1 · The Iris → Hero

**Why it exists.** A visitor must feel something before they will consider doing anything, and DIFFO's mark is an eye. The page therefore opens the way an eye opens. It is the site's signature and it costs less than one second.

**On screen.**
Black. A circular mask — the iris path from the logo — expands from centre. It reveals the hero photograph, full-bleed, already sharp. The wordmark resolves in the lower left. Then three lines, Display XL, Paper on a 35% Ink scrim:

> **Chances.**
> **Choices.**
> **Changes.**

Beneath, Caption: *Different Focus Tanzania. Youth-led, Dar es Salaam, since [year].*
Bottom centre: the iris glyph at 20px, drifting 6px on a slow loop — the only ambient motion on the page.

**Art direction — two different photographs, not one crop:**
- **Desktop (landscape):** `044441` — the wide paint-and-sip. Thirty young people at wooden easels, Indian Ocean behind them, cargo ships on the horizon, balloons tied to a post. It is cinematic, unmistakably Tanzanian, and *nobody expects an NGO homepage to open on a beach art class*. The surprise is the strategy.
- **Mobile (portrait):** `WA0037` — the girl on the floodlit pitch at blue hour, arms wide, six medals hanging from each hand like wings, foot on the ball. It is portrait-native and it is a hero pose. Cropping the landscape frame for phones would waste both images.

**Animation.**
Iris expansion 900ms on Focus. Wordmark opacity 0→1 at 400ms delay. The three lines stagger in at 60ms intervals beginning at 600ms, each opacity 0→1 with 20px rise. Total: **1.4s to full composition.** Skippable by any input — tap, scroll, key. Once per session; never on back-navigation.

**Scroll.** Static. The photograph does not move, scale, or parallax. On scroll-out it simply leaves.

**Feeling.** Composure. The opposite of the NGO homepage that arrives shouting with a carousel and a donate button. *Oh — this is serious.*

---

### 2 · The Statement

**Why it exists.** A stranger needs to know what they are looking at within one screen, and **most sessions will not start here** — they arrive deep-linked from Instagram (`SITEMAP.md` §5), so orientation cannot be assumed anywhere. This is also the page's tonal thesis: it establishes the voice before any claim is made.

**On screen.** Ink section. No photograph. Type only, in `container-text` at columns 2–7 — deliberately off-centre. Display M, Paper:

> *We are young Tanzanians. We put chances in front of other young Tanzanians, and then we get out of the way.* — indicative

Beneath, Body at Ink-inverse-72, two sentences maximum. One text link: *What we do ›*

**Animation.** Standard entrance only — opacity + 20px rise, 500ms, at 15% intersection. Nothing else. After the iris, the restraint is the point.

**Scroll.** Standard. 160px padding, +20% for the ink background per `DESIGN_SYSTEM.md` §13.2.

**Feeling.** Clarity, and a small jolt at the tone. "We get out of the way" is not how NGOs talk about themselves.

---

### 3 · Act opener — *Chances*

**Why it exists.** It announces the structure. From here the visitor knows they are inside a three-part argument, and the progress hairline confirms it.

**On screen.** Paper. 140vh tall. **Chances** in Display XL, Bodoni Moda, Ink, hanging left at columns 1–9. Above it, 30vh of nothing at all. Beneath, Eyebrow: *Act one*.

**Animation.** The word arrives with the standard entrance. That is all. No pin, no scale, no drift.

**Scroll.** The emptiness is the design. On a fast scroll it passes as a beat of silence; on a slow one it reads as a chapter title. Both are correct.

**Feeling.** A held breath. Air is the most expensive thing on a webpage and spending it here signals confidence.

---

### 4 · The Face

**Why it exists.** This is beat two of the emotional arc: **recognition**. One person, at life size, looking back. The single most important instruction for this section is that the visitor must read her as a **peer, not a beneficiary** — and that is achieved by scale, by her expression, and by the caption carrying her name.

**On screen.** Full-bleed, edge to edge, zero padding above and below. `044624` — the young woman in the teal shirt, hair braided back, holding up the palm-tree canvas she just painted, smiling directly into the lens. Bottom-left, on a bottom scrim: her name, Caption. Beside it, in her own words, one line, Body.

*(The warmer of the two candidate portraits. `044644` — the boy under blue light at night with his cliff painting — is held back for section 14, where its quietness is worth more.)*

**Animation.** Focus pull: enters at 8px blur, resolves to sharp over 600ms as it reaches viewport centre. The caption fades in 200ms after the image is sharp — so the face arrives before the words, which is the order in which humans actually meet people.

**Scroll.** Full-bleed sections butt hard against their neighbours. No padding. The abrupt edge against the airy act opener above is the page's strongest compositional contrast.

**Feeling.** Warmth without pity. She is competent, pleased with herself, and holding something she made.

---

### 5 · The Room

**Why it exists.** To deliver the single clearest insight from DIFFO's own photographs, and the one that reframes the whole organisation:

> **DIFFO doesn't run programmes. It runs rooms.**

A paint-and-sip on a beach. A blood drive in a tent. A tournament under floodlights. Scrabble on a Sunday. The visitor needs this frame before the pillars arrive, or the pillars will read as departments.

**On screen.** Split composition. Left, columns 1–7: the wide beach gathering photograph, **bleeding past the left container margin** — the page's one single-side bleed (`DESIGN_SYSTEM.md` §4.2), used here and nowhere else. Right, columns 8–12: Display M carrying the line above, a short Body paragraph under 45 words, and Caption metadata naming the four gathering types.

**Animation.** Image focus-pulls to sharp. Text block enters 120ms behind it. No stagger between the text lines — they arrive as one block, because it is one thought.

**Scroll.** Standard 160px. The single-side bleed makes this section feel wider than the container, which after a full-bleed and an empty act opener re-establishes the grid without feeling like a return to a document.

**Feeling.** Surprise, then reframing. *These aren't projects. These are parties with a purpose.*

---

### 6 · Act opener — *Choices*

Identical treatment to section 3. **Choices**, Display XL, hanging left. Eyebrow: *Act two*. 140vh.

One deliberate variation: this opener is set on **Ink**, not Paper. The three act openers alternate Paper → Ink → Paper, which prevents the structure reading as a template and gives the middle act — the densest part of the page — a different atmosphere.

---

### 7–9 · The three pillars

**Why they exist.** These are DIFFO's products (`SITEMAP.md` §1). The homepage introduces each and hands off to its full page. **Explicitly not cards** — `DESIGN_SYSTEM.md` §9.4 forbids it, and a row of three boxes with icons is the exact visual signature of the template NGO site this project is refusing.

Each pillar gets **one full screen**, and each has a *different composition* so that three consecutive sections never read as three copies of one layout.

---

**7 · Leadership** — full-bleed photograph with type overlaid, centred, on a full 35% scrim.
Photograph: `044600` — the mentorship session in the school hall. Two DIFFO volunteers, two students, hands held, mid-exercise, someone laughing, pink and white fabric draped behind them.
Type: **[Swahili needed]** in Display L, English translation in Caption beneath, one Body sentence, text link *Leadership ›*.

**8 · Education** — contained photograph right (columns 7–12), type left (columns 1–5). Paper background.
Photograph: `044543` — thirty girls in blue uniforms at Bethsaida Orphans' Girls Secondary School, holding Physics and Chemistry textbooks, DIFFO-labelled boxes stacked at their feet, hand-painted "Welcome Guests" mural behind.
Type: **KITABU NA MIMI** — Display L *(DIFFO's real campaign line, usable now)*; *A book and me* — Caption; one Body sentence naming the school; text link *Education ›*.

**9 · Health** — type left (columns 1–5), contained photograph right, **Ink background** — inverting section 8's arrangement and its colour.
Photograph: `044847` — the young man reclining in the donation chair, holding up the filled blood bag, grinning. It is the most quietly triumphant image DIFFO owns.
Type: **CHANGIA DAMU, OKOA MAISHA** — Display L, Paper *(real campaign line)*; *Give blood, save a life* — Caption; one Body sentence naming TAMSA and Rotaract; text link *Health ›* — Paper with a Blue underline, per the contrast rule in `DESIGN_SYSTEM.md` §3.3.

**Animation, all three.** Focus pull on the photograph. Text block enters 120ms behind. The Swahili line arrives first; the English translation follows 80ms later at a lower opacity — a small, repeated gesture that makes the bilingual pairing feel authored rather than mechanical.

**Scroll.** Padding varies deliberately across the three — 160px, 0 (full-bleed), 160px — so the rhythm never settles into a beat (`DESIGN_SYSTEM.md` §13.2, rule 1).

**Feeling.** Belief, accumulating. Not through adjectives but through proper nouns: Bethsaida. TAMSA. Rotaract. Physics and Chemistry. Belief comes from specifics.

---

### 10 · What's next

**Why it exists.** Everything above is past tense. This section is the page's only present tense, and for the primary audience — young people in Dar — it is the most important thing on the homepage. It also feeds the site's highest-ranked conversion (`SITEMAP.md` §6).

**On screen.** Paper, compact section (96px). Eyebrow: *What's next*. Then **two or three event cards** — the editorial card from `DESIGN_SYSTEM.md` §9: photograph at 3:2, hairline, date, title, place, and *Join this ›*.

**This is the only card grid on the entire homepage**, and it is permitted because events are genuinely list-shaped.

**The empty state is designed, not improvised.** If nothing is scheduled, the section becomes a single line — *Nothing scheduled this month. Join the WhatsApp group and you'll know first ›* — set at Display M with the same generous padding. It must never look abandoned; an events strip showing three dead dates from last year destroys more credibility than having no events at all.

**Animation.** Cards enter with a 60ms stagger, maximum three. Hover: image scales 1.03 inside a fixed frame over 600ms; title underline draws. **The card itself does not lift, tilt, or gain a shadow.**

**Feeling.** Immediacy. *This is not a history. This is happening on Saturday.*

---

### 11 · Act opener — *Changes*

**Changes**, Display XL, hanging left. Eyebrow: *Act three*. Paper. 140vh.

The register shifts here and the visitor should feel it: from this point the page gets **tighter, plainer and more factual**. Acts one and two were photography and feeling; act three is evidence and action. That tonal gear-change is what makes the closing ask feel earned rather than sprung.

---

### 12 · The Number

**Why it exists.** One verified fact, at enormous scale. Not four animated counters in a row — `DESIGN_SYSTEM.md` §15 bans those, and they are the most common credibility failure in this category. **One** number DIFFO can stand behind is more persuasive than five it has estimated.

**On screen.** Ink section. The figure in **Statistic** style — Bodoni Moda, up to 280px, leading 0.85, tabular figures — Paper on Ink. Beneath, in Caption at 52% opacity, exactly what it counts and over what period. Beside it, three supporting figures in Body, small, plain, unanimated. One text link: *All of it, with the methodology ›* → `/impact`.

**Animation. The number does not count up.** It arrives with the standard entrance — opacity and rise — at full value. A counting animation says *look at this number*; a number that is simply, enormously present says *this is a fact*. The second is more confident and it is more honest.

**Feeling.** Conviction, arriving cold. The temperature drop after the warmth of acts one and two is intentional.

**Blocked:** this section cannot be built without a verified figure. A fabricated statistic on an NGO site is a genuine legal and reputational liability, and this section must not launch with a placeholder.

---

### 13 · The Wall

**Why it exists.** One photograph is an anecdote. Sixty at once is undeniable. This is the cumulative-evidence argument (`CREATIVE_DIRECTION.md`, Moment 4) — the closing exhibit before the ask.

**On screen.** Full-bleed, edge to edge, a dense mosaic of every photograph DIFFO has — mixed aspect ratios, tight 8px gutters, no captions visible at rest. Roughly 40 tiles on desktop, 24 on mobile. Overlaid bottom-centre, a single text link: *See all of it ›* → `/wall`.

**Animation.** **The tiles do not animate in.** No stagger, no cascade, no fade-up — the whole mosaic is simply *there* the moment it enters the viewport. The volume is the effect, and revealing it piece by piece would destroy exactly the impression it exists to create.

Hover reveals a one-line caption on a bottom scrim over 240ms: *Bethsaida Orphans' Girls Secondary School, textbooks delivered* · *Coco Beach, forty canvases* · *Blood drive with TAMSA, sickle-cell screening*.

**Scroll.** Full-bleed, butts hard both sides.

**Feeling.** Scale. The moment the visitor stops evaluating and starts believing.

**Performance note.** Forty images is the page's heaviest section by an order of magnitude. Tiles are small, aggressively compressed, lazy-loaded below the fold, and served at display size — not full-resolution frames scaled down in the browser. If the page budget is threatened, tile count comes down before anything else on the page is cut.

---

### 14 · The Voice — *the emotional peak*

**Why it exists.** After proof, one person. The page's climax is deliberately its quietest moment: a single quote, at scale, over a single portrait. Everything before it has earned the visitor the right to be moved, so the feeling arrives justified rather than solicited.

**On screen.** Full-bleed. `044644` — the boy at night, blue rim light across his face, holding the cliff-and-sea painting he made, looking directly at the lens with the faintest smile. Held back from section 4 for exactly this.

Over it, on a 45% scrim, in Display M, Paper, **12–22 characters per line**: one sentence in a participant's own words. Beneath: name, age, and which gathering, in Caption.

**Animation.** Focus pull, 700ms — slightly slower than every other image on the page, so the section physically decelerates. The quote fades in 300ms behind the image, no rise, no stagger. **This is the only place on the page where an element fades without moving**, and the stillness is why the section lands.

**Scroll.** Full-bleed, hard edges, and the longest single section on the page — the visitor should have to spend time here.

**Feeling.** Intimacy. Quiet. The one section a visitor might still be thinking about the next day.

**Blocked:** requires a real quote from a real participant, with consent. It cannot be written for them.

---

### 15 · Three doors

**Why it exists.** The conversion moment. Three audiences, three actions, **equal weight, no pre-selection, no dark patterns** (`SITEMAP.md` §4).

**On screen.** Paper. Three panels, equal width on desktop, stacked on mobile. Each: a photograph, a Display M verb, one Body line, one action.

| Door | Photograph | Line |
|---|---|---|
| **Volunteer** | `045813` — the team on the floodlit pitch at night, eleven of them, one holding a trophy | *Give your Saturday.* |
| **Give** | `044543` detail — the stacked DIFFO-labelled textbook boxes | *Fund a specific thing.* |
| **Partner** | `044754` — the blood drive in progress, TAMSA banner visible | *Bring your institution.* |

**The Volunteer door carries the team photograph on purpose.** It is the page's only view of DIFFO's own people, and placing it at the moment of decision makes the argument implicitly: *these are the people who did all of this, they are your age, and there is room.* Youth-led is DIFFO's central claim, and this is where the proof does the most work.

**Buttons.** Each door ends in a **Secondary** button, not a Primary. The single Primary on the page is reserved for the highest-ranked conversion — *Volunteer* — and its scarcity is what gives it force (`DESIGN_SYSTEM.md` §8.1, one Primary per screen).

**Animation.** Three panels, 60ms stagger. Hover: photograph scales 1.03 in a fixed frame; button fills. No lift.

**Feeling.** Agency and momentum. *This is happening, and I could be in it.* Never obligation.

---

### 16 · Footer — the eye closes

**Why it exists.** The page must land, not stop.

**On screen.** Ink. The **DIFFO wordmark set full width**, edge to edge, as the last thing on the page — the eye at the end of the word becoming, at that scale, an actual eye looking back at the reader. Beneath it, in Caption, four quiet columns: About · Team · Partners · Contact · Instagram · Privacy · Image & Consent Policy · Accessibility. Registration number and location.

**Animation.** The wordmark enters with the standard entrance. Optionally — and only if it can be made subtle enough to be nearly unnoticed — the iris performs a **single slow blink**, once, when the footer first enters view. If in testing it reads as cute rather than quiet, it is cut. Erring toward cutting it.

**Feeling.** Closure, and a small echo of the opening. The page began with an eye opening and ends with one looking back.

---

## 5. Mobile

Not an adaptation — the primary canvas. The core audience is on mid-range Android.

| Change | Detail |
|---|---|
| **Hero photograph** | `WA0037` (portrait) replaces `044441`. A different frame, not a crop. |
| **Progress hairline** | Moves from right edge to top edge, tick marks retained. |
| **Navigation** | Wordmark + `Join` + menu. `Join` stays visible at all times — the one permitted sticky CTA. |
| **Split sections (5, 8, 9)** | Stack to photograph-above-type. Photograph keeps its single-side bleed at section 5. |
| **Act openers** | 100vh instead of 140vh. Air still generous, but 140vh on a phone is a lot of thumb. |
| **The Wall** | 24 tiles, not 40. Captions on tap, not hover. |
| **Three doors** | Stack. Volunteer first — it is the highest-ranked conversion. |
| **Section padding** | 96px standard, per the mobile column of `DESIGN_SYSTEM.md` §13.1. |
| **Focus pull** | First to be disabled if the device cannot hold 60fps. |

---

## 6. Reduced motion

The page must remain complete and beautiful, not merely functional (`DESIGN_SYSTEM.md` §12.7).

- **The Iris:** does not expand. The hero renders whole and sharp, with the three lines already set. The composition is identical to the animated end-state — a visitor with reduced motion sees the same page, just without the ninety-nine hundredths of a second.
- **Focus pull:** off. Every photograph sharp.
- **Entrances:** opacity 1, no translation, no stagger.
- **The Wall:** unchanged — it never animated.
- **The Number:** unchanged — it never counted.
- **Lenis:** off, native scroll.
- **Footer blink:** off.
- **Progress hairline:** **still active.** It is information.

That five of the sixteen sections are already identical under reduced motion is a sign the page is built on composition rather than on movement.

---

## 7. Performance

The binding constraint on every decision above: **the primary audience is on Tanzanian mobile data.** A page that takes eight seconds is a page that audience never sees.

| Target | Value |
|---|---|
| LCP (hero photograph) on 3G | **< 2.5s** |
| CLS | **0** — every image reserves its ratio before load |
| Images loaded above the fold | **1** |
| Total homepage image payload | **< 1.4MB** across all sixteen sections |
| Concurrent animations in viewport | **≤ 2** |

**No video hero.** The three files in `public/videos` are tempting and would cost more than they return here. Video appears at most once, muted, below the fold, lazy-loaded behind a poster frame — and only after the image budget is met.

---

## 8. Success test

A stranger who scrolls this page once should, a day later, still be able to name **one photograph**, **one number**, and **one thing they could do about it**.

And a nineteen-year-old in Dar es Salaam should reach the bottom thinking *these are my people* — not *this was made for donors abroad*.

Measured by: **scroll depth past section 6.** If visitors are not reaching act two, the argument is failing and no amount of polish above it will help.

---

## 9. Blocked on DIFFO

Homepage-specific, in addition to `CREATIVE_DIRECTION.md` §11 and `SITEMAP.md` §9:

1. **The verified headline number** (§12). This section cannot launch on a placeholder.
2. **A real participant quote, with consent** (§14).
3. **The Swahili line for Leadership** (§7). Education and Health already have DIFFO's own campaign lines; Leadership does not.
4. **An organisation-level Swahili line** — worth considering for the hero. DIFFO's Swahili is currently campaign-level only, and an org-level line would strengthen the site's most distinctive asset.
5. **Founding year**, for the hero caption.
6. **The name and words of the woman in `044624`** (§4) — the page's first face cannot be anonymous.
7. **Original full-resolution files** for every photograph named above. Several are currently Instagram screenshots carrying app UI, and none of them can go full-bleed as they are.
8. **Confirmation of upcoming events** at launch, or the empty state ships (§10).

---

*Design specification only. No code has been written.*
