# DIFFO — Next.js Folder Architecture

Version 1 · 29 July 2026
Next.js **16.2.12** · React 19.2 · App Router · **JavaScript** · Tailwind v4
Builds on `SITEMAP.md`, `COMPONENTS.md`, `DESIGN_SYSTEM.md`
Specification only — no code.

---

## 0. Verified against this version, not from memory

`AGENTS.md` warns that this Next.js differs from training data. I read the bundled docs in `node_modules/next/dist/docs/` before writing this. **Six findings materially change the architecture below**, and every one of them would have been wrong if assumed:

| Finding | Consequence here |
|---|---|
| **`middleware` is renamed to `proxy`** (`middleware.js` is deprecated) | The root file is `proxy.js`, if we need one at all — §8 argues we don't |
| **`images.qualities` now defaults to `[75]` only**; a `quality` prop outside the array is silently **coerced** | The Wall's compressed tiles require `qualities` to be declared explicitly, or the 1.4MB page budget quietly fails |
| **`images.imageSizes` no longer includes `16`**; `minimumCacheTTL` is now 4 hours | Fine as-is, but worth knowing before someone "fixes" it |
| **Next 16 no longer overrides `scroll-behavior` during navigation** unless `data-scroll-behavior="smooth"` is set on `<html>` | Directly affects the `lenis` integration — §9 |
| **`cacheComponents: true`** enables `use cache` and makes PPR the default; `experimental.ppr` is removed | Deliberately **not** enabled — §7 |
| **Async `params` for `icon`, `opengraph-image`, and `id` for `sitemap`** are breaking changes in 16 | Affects the metadata files in `app/` |

Also confirmed: Turbopack is the default bundler, `next lint` is removed (ESLint flat config only — the project's `eslint.config.mjs` is already correct), `next/legacy/image` and `images.domains` are deprecated, and parallel routes now require `default.js`.

---

## 1. Two decisions that shape everything

### No `src/` directory

Next supports it; this project shouldn't use it. `app/`, `components/`, and `lib/` already exist at root, and `jsconfig.json` maps `@/*` to `./*`. Introducing `src/` means moving every file and rewriting the alias to buy a nesting level that a 15-route site does not need. **Root-level, as it stands.**

### `app/` contains routes and nothing else

No components, no helpers, no data inside `app/`. Next permits colocation via private folders (`_components`), and for a large product with genuinely page-specific UI that is the right call. **This site is the opposite case** — `COMPONENTS.md` describes 44 components of which nearly all are shared across routes. The moment a component lives beside one page it gets used by a second, and then it has no correct home.

So: one `components/` tree, and `app/` is purely the routing layer. A route may use `_components/` for a true one-off, but each instance should be justified in review.

---

## 2. The tree

```
diffo-website/
├── app/                        ROUTES ONLY
│   ├── layout.js               Root layout — fonts, chrome, providers
│   ├── page.js                 /
│   ├── globals.css             Tailwind v4 + all design tokens
│   ├── not-found.js            404
│   ├── error.js                Route error boundary
│   ├── global-error.js         Root error boundary
│   ├── favicon.ico
│   ├── icon.svg                The iris
│   ├── apple-icon.png
│   ├── opengraph-image.js      Default social card
│   ├── sitemap.js
│   ├── robots.js
│   │
│   ├── (programmes)/           Route group — shared pillar layout
│   │   ├── layout.js
│   │   ├── leadership/page.js
│   │   ├── education/page.js
│   │   └── health/page.js
│   │
│   ├── events/
│   │   ├── page.js
│   │   └── [slug]/
│   │       ├── page.js
│   │       └── opengraph-image.js
│   │
│   ├── impact/page.js
│   │
│   ├── join/
│   │   ├── layout.js
│   │   ├── page.js
│   │   ├── volunteer/page.js
│   │   ├── give/page.js
│   │   └── partner/page.js
│   │
│   ├── wall/page.js
│   ├── about/
│   │   ├── page.js
│   │   └── team/page.js
│   ├── partners/page.js
│   ├── contact/page.js
│   │
│   └── (legal)/                Route group — plain text layout
│       ├── layout.js
│       ├── privacy/page.js
│       ├── image-policy/page.js
│       └── accessibility/page.js
│
├── components/                 THE 44 COMPONENTS, BY TIER
│   ├── primitives/
│   ├── layout/
│   ├── media/
│   ├── blocks/
│   ├── collections/
│   ├── forms/
│   └── chrome/
│
├── content/                    ALL COPY AND DATA — the CMS replacement
│   ├── photos.js               The photo manifest (consent, captions, alt)
│   ├── events/
│   ├── team.js
│   ├── partners.js
│   ├── impact.js
│   ├── programmes.js
│   └── site.js
│
├── lib/                        NON-REACT UTILITIES
│   ├── motion.js
│   ├── content.js
│   ├── seo.js
│   └── cn.js
│
├── public/
│   ├── images/                 Originals, once DIFFO supplies them
│   ├── videos/
│   ├── logo/
│   └── fonts/                  Self-hosted, subset
│
├── docs/                       This documentation set
├── references/
│
├── next.config.mjs
├── jsconfig.json
├── eslint.config.mjs
├── postcss.config.mjs
└── package.json
```

---

## 3. `app/` — why each part exists

### Root files

**`layout.js`** — the only place fonts are loaded, the only place global chrome mounts (`SkipLink`, `Nav`, `ProgressRail`, `Footer`, the smooth-scroll provider), and the owner of `<html lang>`. It must stay a **Server Component**; a `'use client'` here would ship the entire site as client JavaScript.

The existing file is create-next-app boilerplate loading Geist from Google Fonts. **Both go** — replaced by `next/font/local` pointing at `public/fonts/` (§10).

**`globals.css`** — Tailwind v4 is CSS-first, so the design tokens from `DESIGN_SYSTEM.md` live here in a `@theme` block, not in a `tailwind.config.js` (which this project correctly does not have). One file, one source of truth for colour, type scale, spacing, radius, shadows, and easing.

The current file's `prefers-color-scheme: dark` block must be **deleted** — `DESIGN_SYSTEM.md` §3.4 specifies no automatic theme response.

**`error.js` / `global-error.js` / `not-found.js`** — three separate boundaries because they fail differently. `not-found.js` is a designed page (`EmptyState` at full section padding with a route back), not a bare heading. These exist because a broken page on a credibility-driven site is worse than a missing one.

**`icon.svg`** — the iris, extracted from the vector logo. Blocked on that asset, like `Hero(iris)`.

**`opengraph-image.js`** — the site's social cards are load-bearing: most traffic arrives from Instagram links (`SITEMAP.md` §5), so the card *is* the first impression far more often than the homepage is. Note the Next 16 breaking change — `params` is now async here.

**`sitemap.js` / `robots.js`** — generated from `content/`, so adding an event updates the sitemap automatically. `sitemap`'s `id` parameter is now async in 16.

### `(programmes)/` — a route group

Parentheses group routes **without appearing in the URL**. This is the mechanism that delivers the Apple structure from `SITEMAP.md` §2: the pillars sit at `/leadership`, `/education`, `/health` — *not* `/programmes/leadership` — while still sharing one layout.

That shared layout carries what all three have in common: the `linear` ProgressRail variant, and the "next pillar" hand-off block that enforces the **no dead ends** rule. Without the group, that layout would have to be duplicated three times or hoisted to root where it doesn't belong.

### `events/[slug]/`

The only dynamic segment on the site, and the growth engine (`SITEMAP.md` §4). Every gathering gets a permanent, shareable URL. Pages are generated at build time from `content/events/` via `generateStaticParams`.

It has its own `opengraph-image.js` because an event link shared to Instagram should preview with that event's photograph, not the site default.

### `join/`

A layout for the four Join routes so the three doors stay visually consistent and — importantly — so no single door can drift into being more prominent than the others (`COMPONENTS.md`, ChoicePanel).

### `(legal)/`

Same route-group trick. `/privacy`, `/image-policy`, `/accessibility` share a plain, text-only layout with the `compact` Footer. They are the only pages on the site with no photography, and grouping them keeps that decision in one file.

`/image-policy` is not boilerplate — identifiable minors appear throughout the photography, and a visible consent and takedown policy is often a hard gate for university partnership offices (`SITEMAP.md`, Journey D).

### Routes deliberately absent

No `app/api/`. No `blog/`. No `[locale]/`. No `search/`. Each is argued against in `SITEMAP.md` §8. Form submissions go to a third-party endpoint or a single Route Handler added only when the destination is known — building an API layer before there is anything to serve is how a 15-page site becomes unmaintainable.

---

## 4. `components/` — seven folders, matching the seven tiers

Folders map exactly onto `COMPONENTS.md` §2, so the inventory and the filesystem never drift apart:

| Folder | Contents |
|---|---|
| `primitives/` | Button, TextLink, IconButton, Icon, Eyebrow, DisplayLine, BilingualPair, Prose, Tag |
| `layout/` | Container, Section, Grid, Bleed, Divider |
| `media/` | Figure, FullBleedFigure, MediaPair, VideoFrame |
| `blocks/` | Hero, Statistic, PullQuote, Voice, Timeline, ChoicePanel, EmptyState, DataTable |
| `collections/` | EventCard, TeamCard, PartnerLogo, CardRow, Gallery, Lightbox, LogoWall |
| `forms/` | Form, Field, ChoiceGroup, AmountSelector, FormStatus |
| `chrome/` | Nav, MobileMenu, Footer, ProgressRail, LoadBar, SkipLink |

**One component per file, named for the component.** No `index.js` barrel files — they defeat tree-shaking and make every import look identical in a diff.

**Dependency direction is one-way:** `chrome` → `blocks` → `collections` → `media` → `layout` → `primitives`. A primitive never imports a block. Violations are the first sign the inventory is wrong.

### Where `'use client'` goes

The site is almost entirely static content, so it should be almost entirely Server Components. **The client boundary goes as deep as possible** — the entire architecture depends on this, and a single misplaced directive in a layout would undo the performance budget.

**The complete list of client components:**

`Nav` (scroll state) · `MobileMenu` · `ProgressRail` · `Figure` (intersection observer for the Focus Pull) · `Gallery` and `Lightbox` · all of `forms/` · the smooth-scroll provider.

**Everything else is a Server Component.** Notably `Hero`, `Statistic`, `Timeline`, `Voice`, and all cards — these look interactive but their motion is CSS-driven and their content is static.

---

## 5. `content/` — the most important folder

The site has no CMS, and it should not have one. Content here is **structured, not article-shaped**: events, team, partners, figures, photographs. Plain JavaScript modules read at build time cost nothing at runtime, need no service, no auth, and no monthly fee — and for an organisation whose funding is the constraint, that matters.

But the real argument is this: **almost all of DIFFO's content is currently blocked.** Across `CREATIVE_DIRECTION.md` §11, `SITEMAP.md` §9, and `HOMEPAGE.md` §9 there are roughly twenty outstanding items. The architecture's job is to make each of them **a single-file edit when it arrives**, rather than a hunt through JSX.

That is why no component contains copy (`COMPONENTS.md` §1, rule 2) and why this folder exists.

| File | Holds | Unblocks |
|---|---|---|
| `photos.js` | The photo manifest — see below | Every `Figure` on the site |
| `events/` | One module per gathering: date, place, photographs, partners, copy | `/events`, `/events/[slug]`, sitemap |
| `team.js` | Names, roles, portraits, one line each | `/about/team`, the Volunteer door |
| `partners.js` | TAMSA, Rotaract, The Voice, Kitabu Na Mimi | `/partners`, `/impact` |
| `impact.js` | The verified headline number, supporting figures, methodology, report links | `/impact`, homepage §12 |
| `programmes.js` | The three pillars: Swahili line, English translation, hero photograph, copy | Pillar pages, homepage §7–9 |
| `site.js` | Nav labels, footer columns, contact details, registration number | Global chrome |

### `photos.js` — the photo manifest

Every photograph gets exactly one entry, and it is the single highest-leverage file in the project. Each record carries: **file, alt text, caption, place, date, people named, pillar, orientation, and consent status.**

Four things this makes possible that are otherwise impossible:

1. **Consent becomes enforceable.** Identifiable minors appear in the Bethsaida and Scrabble photographs. With consent as a data field, the build can **exclude — or fail on — any photograph not cleared.** An ethical requirement that sits above every design goal (`CREATIVE_DIRECTION.md` §9) should not depend on someone remembering.
2. **Captions become mandatory.** `Figure` requires one; an uncaptioned photograph is decoration, a captioned one is testimony. A missing caption in the manifest is a build warning, not a launch-day discovery.
3. **Alt text stops being an afterthought.** It is a required field on a record, written once, reused everywhere the photograph appears.
4. **The Wall gets its filters**, and the homepage gets its orientation-aware hero pair (`HOMEPAGE.md` §4.1) — desktop and mobile sources resolved from data, not hardcoded.

**Long copy:** if DIFFO wants to write extended prose for `/about` or an event, add MDX at that point and no earlier. Adding an MDX pipeline before there is prose to put in it is a cost with no return.

---

## 6. `lib/` — four files, no React

Utilities only. Nothing in `lib/` renders anything.

**`motion.js`** — the easing curve, the duration scale, shared animation variants, reduced-motion detection, and **the Focus-Pull kill switch**. This file exists so that `DESIGN_SYSTEM.md` §12.6 — *if it cannot hold 60fps, it ships disabled* — is **one edit**. If those values were scattered across components, that decision would be unshippable in practice, and it would quietly never happen.

**`content.js`** — readers and selectors over `content/`: get upcoming events, get photographs by pillar, resolve a hero pair, filter by consent. Components never reach into `content/` directly; they receive data as props. This keeps the reusability contract intact and means the content layer can later be swapped for a CMS without touching a component.

**`seo.js`** — metadata builders so every page's title, description, and social card are constructed the same way.

**`cn.js`** — the class merger. `clsx` and `tailwind-merge` are already dependencies and this is what they are for.

**Not creating:** `hooks/` as a top-level (hooks live beside the component that owns them, or in `lib/motion.js`), `types/` (this is JavaScript), `styles/` (`globals.css` is sufficient), `utils/`, `constants/`, `context/`, `services/`. Every one of these is folder sprawl that a 15-route site will never justify, and each makes the next unnecessary folder easier to add.

---

## 7. Rendering strategy

**Every route is statically generated.** No database, no auth, no personalisation, no per-request content. `generateStaticParams` for event pages; everything else is static by default.

**`output: 'export'` is the wrong choice**, despite the site being fully static. A static export disables `next/image` optimisation unless a custom loader is supplied — and for an image-led site on Tanzanian mobile data, image optimisation is the single most valuable thing the framework does. Deploy as a standard Next app on a Node host and keep it.

**`cacheComponents` is deliberately left off.** It enables `use cache` and makes Partial Prerendering the default — genuinely useful for mixing static shells with streaming dynamic content. **This site has no dynamic content.** Enabling it would add a caching model, a new directive, and PPR semantics to reason about, in exchange for nothing. A new flag is not automatically an improvement. Revisit only if a dynamic surface ever appears.

**`unstable_instant`** — same reasoning. It validates instant-navigation caching structure and requires `cacheComponents`. Not applicable.

---

## 8. `proxy.js` — probably not needed

Next 16 renames `middleware` to `proxy`. Worth recording because the old name is what most references still use, and because it is the file everyone reaches for by habit.

**This site likely needs none.** There is no auth, no locale negotiation, no A/B testing, no personalisation. The two things people usually reach for proxy to do have better homes:

- **Security headers** → the `headers()` function in `next.config.mjs`, which runs at build rather than on every request
- **Redirects** → the `redirects()` function in the same file

A proxy running on every request — including static assets, unless carefully matched — is real cost for a site whose binding constraint is speed on slow connections. Add it only when something genuinely needs to run before the route renders.

---

## 9. Configuration

**`next.config.mjs`** — currently empty. Four things belong in it:

1. **`images.qualities`** — must be declared explicitly. The Next 16 default is `[75]` only, and any other `quality` value is **silently coerced**. The Wall's tiles need aggressive compression to stay inside the 1.4MB page budget (`HOMEPAGE.md` §7); without this declaration they would render at 75 and the budget would fail with no error to explain why. **This is the single most consequential line of configuration in the project.**
2. **`images.formats`** — modern formats for the photography-heavy pages.
3. **`headers()`** — security headers, per §8.
4. **`redirects()`** — only if URLs change after launch.

**`jsconfig.json`** — already correct. `@/*` → `./*` gives clean imports from `components/`, `content/`, and `lib/`.

**`eslint.config.mjs`** — already flat config, which Next 16 requires. `next lint` is removed; linting runs through ESLint directly, and `package.json` already reflects this.

**Scroll behaviour and `lenis`** — Next 16 no longer overrides `scroll-behavior` during navigation. **Do not add `data-scroll-behavior="smooth"` to `<html>`**: that restores the old override, which would fight `lenis` for control of scroll position on route change. Lenis must own scroll and scroll restoration. This interaction needs verifying during integration rather than assuming — it is the most likely source of a subtle navigation bug on this stack.

---

## 10. `public/`

| Folder | Notes |
|---|---|
| `images/` | Currently holds Instagram screenshots carrying app UI, letterboxing, and a "5/10" badge. **These cannot ship at full-bleed.** Originals replace them in place; `photos.js` references stay stable. |
| `videos/` | Three files. At most one is used, muted, below the fold, after the image budget is met (`HOMEPAGE.md` §7). |
| `logo/` | Currently a screenshot. Needs the vector, with the iris as an extractable path. |
| `fonts/` | **New.** Bodoni Moda and Inter, variable, WOFF2, subset to Latin + Latin Extended-A, ≤120KB total. Loaded via `next/font/local`. |

**Why self-hosted rather than `next/font/google`:** the existing layout fetches Geist from Google. Self-hosting removes a third-party origin from the critical path, and on a 3G connection that round trip is measurable against a 2.5s LCP target. `next/font/local` keeps the zero-layout-shift guarantee.

---

## 11. Where does new code go?

The decision procedure, so this doesn't need re-litigating:

1. Is it a **URL**? → `app/`, as `page.js` in the right segment. If it shares a layout but not a path prefix, use a route group.
2. Is it **words, numbers, or a photograph reference**? → `content/`. Never inside a component.
3. Is it **reusable UI**? → `components/`, in the matching tier. If it doesn't fit a tier, question whether it should exist.
4. Is it **used on exactly one route and structurally unshareable**? → `app/<route>/_components/`, and justify it.
5. Is it a **function that renders nothing**? → `lib/`.
6. Is it **configuration**? → `next.config.mjs`, or `globals.css` if it's a design token.

**If none of these fit, the thing is probably not needed.** That test is the folder architecture's main job — every one of these projects dies from folder sprawl, not from a missing folder.

---

## 12. Build order

Matching `COMPONENTS.md` §14:

1. `globals.css` with the full token set · `layout.js` rebuilt (fonts, chrome slots, boilerplate removed) · `lib/cn.js` · `lib/motion.js`
2. `components/layout/` and `components/primitives/`
3. `content/site.js` and `content/photos.js` — even mostly empty, so nothing gets hardcoded out of convenience
4. `components/chrome/` and `components/media/`
5. **`(programmes)/education/page.js` end to end.** One complete pillar page before anything else — it exercises the layout system, media, primitives, content layer, and metadata in one route, and exposes what's wrong while it's still cheap to fix. It also has DIFFO's real Swahili line (`KITABU NA MIMI`) and its strongest photograph, so it can be finished rather than stubbed.
6. `app/page.js` — the homepage, once the pillar page has proved the system
7. Remaining routes
8. `forms/` last — `/join/give` is blocked on payment infrastructure

---

## 13. When the blocked content arrives

The point of §5. Each outstanding item has exactly one destination:

| Blocked item | Lands in |
|---|---|
| Verified headline number | `content/impact.js` |
| Participant quote for `Voice` | `content/photos.js` |
| Leadership Swahili line | `content/programmes.js` |
| Mission, vision, founding year | `content/site.js` |
| Team names and roles | `content/team.js` |
| Partner list and permissions | `content/partners.js` |
| Donation units and costs | `content/impact.js` + `AmountSelector` |
| Photo captions, names, consent | `content/photos.js` |
| Original photographs | `public/images/` — filenames unchanged |
| Exact brand Blue | `app/globals.css`, one token |
| Vector logo and iris path | `public/logo/` + `app/icon.svg` |

**No component changes for any of them.** If a piece of content arriving requires editing a component, the architecture has failed and that is the signal to fix it.

---

*Specification only. No code has been written. Next.js conventions above were verified against `node_modules/next/dist/docs/` rather than assumed.*
