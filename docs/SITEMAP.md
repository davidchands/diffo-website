# DIFFO — Sitemap, Journeys & Conversion Architecture

Version 1 · 29 July 2026
Companion to `docs/CREATIVE_DIRECTION.md`

---

## 1. The structural thesis

A traditional NGO website is an **org chart with a URL**. Its navigation mirrors how the organisation files its paperwork — About Us, What We Do, Where We Work, Get Involved, Resources — and the visitor is expected to translate a filing system into a reason to care. It is a cabinet.

Apple does the opposite. Apple's navigation contains **no "About Us"**. It contains the things Apple makes. You cannot reach Apple's leadership team, history, or values from the primary bar — those live in the footer, three clicks down, because Apple understands that nobody arrives wanting to meet the company. They arrive wanting the thing.

That is the single most important structural decision in this document:

> **DIFFO's navigation contains what happens, not who DIFFO is.**

### The Apple three-tier pattern, translated

Apple gives every product exactly three surfaces, and never confuses them:

| Apple | Its job | Its design register | DIFFO equivalent |
|---|---|---|---|
| **Overview** (`/macbook-air`) | Make you want it | Cinematic, huge type, full-bleed | **Programme pages** — Leadership, Education, Health |
| **Tech Specs** | Let you verify it | Dense, plain, almost ugly — *deliberately* | **Impact** — numbers, money, method, reports |
| **Buy** | Let you act | Functional, fast, zero seduction | **Join** — Volunteer, Give, Partner |

The insight most people miss is the middle row. Apple's specs page is intentionally unglamorous, because at the verification stage **glamour reads as evasion**. An NGO that animates its financials looks like it is hiding something. DIFFO's Impact page should be the plainest page on the site, and that plainness is a design decision, not an absence of one.

### Two more Apple laws worth stealing

**One product, one page.** Apple does not build a "Mac" hub linking to eight thin sub-pages. It builds one long, complete, cinematic page per product. DIFFO's three pillars get three long pages — not three hubs with children. Depth over breadth. **If a section feels like it needs a sub-page, it needs better editing instead.**

**No dead ends.** Every Apple product page ends by handing you to another product. Circulation is continuous. No page on this site terminates without offering the next thing.

### What we are refusing

| Standard NGO structure | Why it dies here |
|---|---|
| `About Us` in primary nav | Leads with the organisation, not the work. Demoted to footer. |
| `What We Do` hub → thin programme children | A directory of directories. Replaced by three complete pages. |
| `Our Team`, `Board`, `Governance` as top-level | Nobody arrives to meet the board. Folded into About and Impact. |
| `News & Blog` | A blog with no owner dies in four months and dates the whole site. Not at launch (§9). |
| `Where We Work` | DIFFO works in one country. It's a sentence, not a page. |
| `Resources` / `Publications` | A dumping ground. Reports live where they're needed: Impact. |
| A permanent sticky `DONATE` bar | Solicitation posture. Contradicts the whole emotional strategy. |
| `Get Involved` mega-menu with nine children | Choice paralysis at the exact moment of intent. Three doors, no more. |

---

## 2. Navigation

**Primary bar — six items.** Recommended:

```
[DIFFO wordmark]    Leadership   Education   Health   Events   Impact   [ Join ]
```

- The three pillars sit **directly in the bar**, not behind a "Programmes" dropdown. This is the Apple pattern (Apple exposes MacBook, iPad, iPhone — not a "Products" menu) and it is the clearest possible signal that DIFFO leads with work.
- **Join** is the only element in DIFFO Blue. It is the site's single visual call to action, and its scarcity is what gives it force.
- The bar is **hidden on the homepage until first scroll**, so the opening iris moment (see `CREATIVE_DIRECTION.md` §5) lands uninterrupted.
- No dropdowns anywhere. No mega-menu. Six destinations, six clicks.

**If Gender becomes a fourth pillar** (unresolved — see `CREATIVE_DIRECTION.md` §1), it joins the bar as a seventh item. That is still fewer than Apple's eleven and remains workable. My recommendation is that Gender runs *through* the three pillars rather than beside them, because a fourth pillar dilutes the rhythm and the photographic evidence supports gender as a thread, not a separate programme.

**Footer — the demoted tier.** About · Team · Partners · Contact · Instagram · Privacy · Image & Consent Policy · Accessibility. This is where an NGO site normally puts its front door. Putting it last is the argument.

**Mobile.** The bar collapses to wordmark + `Join` + menu. `Join` stays visible at all times on mobile — it is the one exception to the no-sticky-CTA rule, because on a phone the footer is a long way away and a single blue word is not a solicitation bar.

---

## 3. The complete sitemap

Domain TBC (`.or.tz` is the correct Tanzanian NGO namespace). Language routing decision pending — see §9.

```
/                                   Home — the three-act argument
│
├── /leadership                     Programme page  ─┐
├── /education                      Programme page   ├─ Tier 1 · "Overview"
├── /health                         Programme page  ─┘
│
├── /events                         Upcoming + past — the Store
│   └── /events/[slug]              One page per gathering        ← growth engine
│       e.g. /events/kitabu-na-mimi-bethsaida
│            /events/heroes-among-us-blood-drive
│            /events/coco-beach-paint-night
│
├── /impact                         Tier 2 · "Tech Specs" — evidence & accountability
│
├── /join                           Tier 3 · "Buy" — router
│   ├── /join/volunteer
│   ├── /join/give
│   └── /join/partner
│
├── /wall                           The photographic archive
│
├── /about                          Story · founding · why (footer-level)
│   └── /about/team                 Faces, names, roles
│
├── /partners                       Institutional credibility
├── /contact
│
└── Utility
    ├── /privacy
    ├── /image-policy               Consent, minors, takedown  ← non-negotiable
    ├── /accessibility
    └── /404
```

**Scale discipline: 15 permanent URLs, 11 unique templates.** Event pages are the only category that grows. Every future request to "add a page" should first be tested against *can this be a section of an existing page?* — because the moment DIFFO has 40 pages it has an NGO website again.

---

## 4. Why every page exists

Each entry answers: who it is for, what it must do, what it must never become, and what counts as success.

---

### `/` — Home

**Exists because** a visitor arriving cold needs to feel something before they will consider doing anything. This page does not inform; it argues.

**Structure** — the three-act scroll from `CREATIVE_DIRECTION.md`: the iris opens → **Chances** (who these young people are) → **Choices** (what DIFFO puts in front of them) → **Changes** (what came of it) → three doors.

**For** everyone, but tuned for the cold visitor who has never heard the name.

**Must never become** a dashboard of tiles, a carousel, or a menu of links dressed as a page. The homepage is not a table of contents.

**Conversion goal** — *Primary:* progress to a programme page or `/join`. *Secondary:* Instagram follow. *Signal:* scroll depth past act two (if visitors don't reach "Changes," the argument is failing).

**Apple parallel:** apple.com — a stack of doorways, each one complete in itself, no explanation of what Apple is.

---

### `/leadership` · `/education` · `/health` — Programme pages

**Exist because** these are DIFFO's products. Each is one long, complete, cinematic page — the full argument for one pillar, ending in one specific action.

**Each contains, in order:** a full-bleed opening photograph and a Swahili line · what DIFFO believes about this pillar, in under 45 words · what actually happens, shown through two or three real gatherings · one number · one person's words · the specific ask for *this* pillar · a hand-off to the next pillar.

**For** the visitor who has self-selected a concern. A medical student clicks Health. A teacher clicks Education. Self-selection is the highest-intent signal on the site, and these pages must reward it immediately.

**Must never become** a hub linking to sub-pages, or three copies of one template with the nouns swapped. Health has blood bags and sickle-cell kits. Education has textbooks and school halls. Leadership has held hands and a whiteboard. They should feel like three different rooms.

**Conversion goal** — *Primary:* pillar-specific action (Health → next blood drive; Education → fund a textbook; Leadership → volunteer as a facilitator). *Secondary:* onward to `/events` or `/impact`. *Signal:* click-through on the in-page action.

**Apple parallel:** `/macbook-air` — one page, complete, ending in Buy.

---

### `/events` — The Store

**Exists because** of the single clearest finding from DIFFO's photographs: **DIFFO does not run programmes, it runs gatherings.** A paint-and-sip. A blood drive. A tournament. A book delivery. This is the only place on the site where a visitor can obtain something concrete, which makes it the functional equivalent of Apple's Store — except the currency is showing up.

**Two states, one page.** *Upcoming* sits above the fold, formatted like a programme of events rather than a blog feed — date, place, what happens, one action. *Past* sits below, and is pure evidence, carrying the photography.

**For** young Africans in Dar (the primary audience — for them this is the most important page on the site) and for local volunteers.

**Must never become** a news feed, or a page that looks abandoned. **If there is no upcoming event, the page must say so plainly and offer the next best thing** ("Nothing scheduled this month — join the WhatsApp group and you'll know first"). An events page showing three dead dates from last year destroys more credibility than having no events page at all.

**Conversion goal** — *Primary:* event registration / WhatsApp join. *Secondary:* share. *Signal:* registrations per event, and share rate.

---

### `/events/[slug]` — Individual event page

**Exists because** it is the most shareable and most linkable artefact DIFFO produces, and because **most of DIFFO's traffic will arrive from an Instagram link, on a phone, to a deep page** — never to the homepage.

Each gathering gets a permanent URL, its own photographs, its own captions, its own partner credits, and its own action. Before the event it is a sign-up. After, it becomes a record — and the accumulated records become the proof that everything else on the site claims.

**Must never become** a thin auto-generated stub. If a gathering doesn't merit a page with real photographs and a real caption, it belongs as a line on `/events`, not a URL.

**Conversion goal** — *Before:* registration. *After:* onward to the relevant pillar or `/join`. *Signal:* the share-to-registration ratio — this page is where organic growth happens or doesn't.

**Apple parallel:** an Apple Event page — a specific moment, permanently addressable.

---

### `/impact` — Evidence & accountability

**Exists because** donors, universities and institutional partners will not act on photography alone, and because the fastest way to lose a serious funder is to be beautiful about money.

**Contains:** one headline verified number at enormous scale, then a deliberate register-change into plainness — programme figures, money in and out, methodology (how a number is counted and what it excludes), named partners, the downloadable annual report, and legal registration details.

**For** donors, grant officers, university partnership offices, and journalists.

**Must never become** a row of four animated counters. Must never contain an estimate presented as a fact — **a fabricated statistic on an NGO site is a genuine legal and reputational liability**, and it is the single most common failure mode of this page type.

**Design note:** this is the plainest page on the site, on purpose. Near-black on off-white, tables, no full-bleed photography, minimal motion. That restraint *is* the credibility signal.

**Conversion goal** — *Primary:* `/join/give` or `/join/partner`. *Secondary:* report download (a strong institutional-intent signal worth tracking). *Signal:* downloads, and time on page above two minutes.

**Apple parallel:** Tech Specs — dense, plain, and trusted precisely because it isn't trying.

---

### `/join` — The router

**Exists because** visitors arrive with intent but without a category. This page's only job is to ask, in one screen, *which of these are you?* and route in a single click.

Three doors, equal visual weight, no pre-selection, no dark patterns:

**Volunteer** — *Give your Saturday.*
**Give** — *Fund a specific thing.*
**Partner** — *Bring your institution.*

**Must never become** a donation page wearing a neutral name. All three doors are equal. The moment Give is larger than the other two, the site becomes a fundraising funnel and the peer-to-peer emotional strategy collapses.

**Conversion goal** — routing efficiency. *Signal:* bounce rate — anything above 20% means the doors aren't legible.

---

### `/join/volunteer`

**Exists because** volunteering is DIFFO's highest-value conversion and its lowest-friction one. Volunteers become members, members become organisers, organisers become the youth-led organisation itself. **This is the succession pipeline, not a form.**

**Must answer, above the fold:** What would I actually do? When and where? How much time? What if I've never done this? Who do I talk to?

**The form is three fields.** Name, WhatsApp number, what you're drawn to. Nothing else. Every additional field costs sign-ups, and DIFFO can ask the rest in conversation.

**Channel note:** in Tanzania the correct channel is **WhatsApp, not email**. An email-only form will quietly halve this page's performance among the primary audience.

**Conversion goal** — *Primary:* form completion → WhatsApp group. *Signal:* completions, and the drop-off between page view and first field.

---

### `/join/give`

**Exists because** donors give to *things*, not to *organisations*. The page's spine is a small number of concrete units, each beside the photograph of that exact thing happening: one Physics textbook for one girl at Bethsaida · one sickle-cell screening · one canvas kit.

**Must have dual payment rails.** Mobile money (M-Pesa, Tigo Pesa, Airtel Money) for Tanzanian and regional givers; card for the diaspora and international donors. A card-only page excludes the domestic base; a mobile-money-only page excludes the international one. **Whether DIFFO can currently accept either is an open blocker (§9).**

**Must never** pre-select a large amount, use a guilt line, or add a recurring-gift checkbox that is ticked by default.

**Conversion goal** — *Primary:* completed gift. *Secondary:* recurring opt-in, offered once, unticked. *Signal:* completion rate and average gift, tracked separately for domestic and international.

---

### `/join/partner`

**Exists because** DIFFO's blood-drive banner already carries TAMSA, Rotaract and The Voice. **DIFFO can demonstrably convene institutions**, and that is the strongest single argument available to a university or NGO considering partnership. This page's job is to make that legible and easy to act on.

Calm, well-typeset, low on animation. States what DIFFO brings (young people who show up, local delivery, an existing coalition), what it needs, and who to contact — a named human, not a generic inbox.

**Conversion goal** — *Primary:* enquiry sent. *Signal:* qualified enquiries per quarter. Low volume, high value; do not optimise this page for traffic.

---

### `/wall` — The photographic archive

**Exists because** one photograph is an anecdote and sixty at once is undeniable. This is the cumulative-evidence argument (`CREATIVE_DIRECTION.md`, Moment 4) given its own address so it can be linked, shared, and returned to.

Every photograph DIFFO has, captioned with place, date and — with consent — name. Filterable by pillar. No pagination that hides the volume; volume is the point.

**Must never become** a Flickr dump with filenames for captions. An uncaptioned archive is decoration.

**Conversion goal** — *Primary:* dwell time and onward click to `/events` or `/join`. *Signal:* it will likely be the highest time-on-page on the site; treat that as intended, not as a bounce risk.

---

### `/about` and `/about/team`

**Exist because** serious visitors eventually want to know who is behind this — but *eventually* is the operative word. Demoting these to footer level is the site's clearest anti-NGO statement.

`/about` is the origin story: founding year, founders, the problem in one sentence, why "different focus". `/about/team` is portraits at generous scale with names, roles and one line each in their own words — because **youth-led is DIFFO's central claim and the faces are the entire proof of it.**

**Must never become** "Meet Our Amazing Team" with circular avatars and job titles nobody reads.

**Conversion goal** — trust, not action. *Secondary:* `/join/volunteer` (people join organisations whose people they've seen). *Signal:* onward click-through.

---

### `/partners`

**Exists because** institutional credibility needs somewhere to live that isn't buried in `/impact`. A quiet, monochrome, generously spaced logo wall with one line on each relationship. Calm equals credible here; animation would cheapen it.

**Conversion goal** — supports `/join/partner`. *Signal:* onward click.

---

### `/contact`

**Exists because** the alternative is a `mailto:` in a footer, and partners will not chase one. WhatsApp, email, Instagram, physical location, and a named person per enquiry type.

---

### `/image-policy` — Consent, minors and takedown

**Exists because** identifiable young people — several of them minors, in the Bethsaida and Scrabble photographs — appear throughout this site. This page states how consent was obtained, how a subject or guardian can request removal, and who to contact.

This is not a legal formality bolted on at the end. **It is an ethical requirement that sits above every design goal in this project**, and publishing it openly is itself a credibility signal to universities and institutional funders, who will look for it.

---

## 5. User journeys

### The arrival reality that shapes all of them

DIFFO's audience is on Instagram. Which means:

> **Most sessions will begin on a deep page, on a mid-range Android phone, on mobile data, from a link in a story — not on the homepage.**

Three structural consequences, and they are non-negotiable:

1. **Every page is a landing page.** Any page must orient a stranger within one screen: where am I, what is DIFFO, why should I stay.
2. **Every page carries its own conversion path.** No page may rely on the visitor navigating to `/join` under their own steam.
3. **Weight is a design constraint.** A page that takes eight seconds on Tanzanian mobile data is a page the primary audience never sees, which makes performance a *creative* decision, not a technical one.

---

### Journey A — Amina, 19, student in Dar es Salaam
*The primary audience. She is not a beneficiary; she is a future organiser.*

Sees a friend's story from the beach paint night → taps through to `/events/coco-beach-paint-night` on her phone. Recognises two people in the photographs. Scrolls the whole set. Hits "there's another one on the 12th."

**Friction to eliminate:** an email-only form. She will not fill it in. WhatsApp, one tap, three fields.

**Path:** `/events/[slug]` → registration → WhatsApp group → attends → appears in the next event's photographs → returns to `/join/volunteer` on her own.

**Conversion:** registration, then volunteer sign-up eight weeks later.
**Real goal:** she runs an event herself within a year. Every design decision on `/events` and `/join/volunteer` should be measured against that, not against traffic.

---

### Journey B — Dr. Mwakasege, 34, medical resident
*Wants to contribute a skill, not money.*

Sees the Heroes Among Us banner with TAMSA's logo → searches DIFFO → lands on `/` → skips the emotional arc (professionals scan) → nav straight to **Health**.

**What must be there:** what happened at the last drive, how many screened, who the clinical partners were, and what a volunteer clinician would actually do.

**Path:** `/` → `/health` → `/impact` (verification) → `/join/volunteer`.
**Friction to eliminate:** a volunteer form that assumes everyone is an unskilled 19-year-old. One field — "what are you drawn to" — solves it.
**Conversion:** skilled-volunteer registration. High value, low volume.

---

### Journey C — Sarah, 52, donor in London
*Diaspora or interested outsider. Sceptical, and right to be.*

Instagram ad or a friend's share → `/` on desktop → the emotional arc works on her; she reaches act three → clicks **Impact**, because she is not going to give on the strength of photographs.

**The decisive moment is `/impact`.** If it shows four animated counters and a stock-photo mission statement, she leaves. If it shows a verified headline number, plain tables, stated methodology, named partners and a downloadable report, she goes to `/join/give`.

**Then the second decisive moment:** she needs to see her money as a *thing*. "TZS X buys one Physics textbook for one girl at Bethsaida," beside the photograph of that delivery.

**Path:** `/` → `/impact` → `/join/give` → gift → (ideally) recurring.
**Friction to eliminate:** card payment that fails for an international card. A single failed transaction is a permanently lost donor.
**Conversion:** completed gift; recurring opt-in offered once, unticked.

---

### Journey D — Partnerships officer, European university
*Institutional. Evaluating a student-exchange or research partner.*

Arrives via a colleague or a search → goes directly to `/about` and `/impact`, in that order, ignoring the entire emotional layer. Looking for: legal registration, governance, financial transparency, safeguarding, existing institutional partners, and evidence of continuity.

**What decides it:** the `/partners` logo wall (proof DIFFO already works with institutions), the downloadable report, and — critically — **`/image-policy`**. A visible, credible consent and safeguarding policy is often a hard gate for university partnership offices. Its absence ends the conversation before it starts.

**Path:** `/about` → `/impact` → report download → `/partners` → `/join/partner`.
**Conversion:** enquiry. Multi-month cycle; the site's job is to survive due diligence, not to close.

---

### Journey E — Emmanuel, 24, NGO programme officer in Arusha
*Peer organisation. Wants to run something similar.*

`/wall` and `/events/[slug]` are what he reads — the operational detail. He may never convert on anything, and that is fine: peers become co-deliverers, and DIFFO's coalition (TAMSA, Rotaract, The Voice) is exactly how it already grows.

**Path:** `/wall` → `/events/[slug]` → `/join/partner`.
**Conversion:** low-frequency, high-leverage. Do not optimise for him; do not obstruct him.

---

### Journey F — The five-second visitor
*The majority. Arrives, decides, leaves.*

Every page must survive five seconds with **one photograph, one sentence, one action.** If a page's top screen cannot be understood without scrolling, it fails this journey — and this journey is most of the traffic.

---

## 6. Conversion architecture

### The hierarchy, honestly ranked

DIFFO is a youth-led Tanzanian organisation, not an international fundraising machine. Ranking donations first would be copying a template that doesn't fit.

| Rank | Conversion | Why it ranks here |
|---|---|---|
| **1** | **Event attendance** | The actual unit of DIFFO's work. Everything else is downstream of a room full of people. |
| **2** | **Volunteer sign-up (WhatsApp)** | The succession pipeline. Volunteers become organisers become the organisation. |
| **3** | **Partnership enquiry** | Rare, high-leverage, compounding. One university relationship outweighs a year of small gifts. |
| **4** | **Donation** | Real and needed, but a youth-led org's donor base grows out of its community, not ahead of it. |
| **5** | **Instagram follow** | The distribution engine. The site feeds the channel; the channel feeds the site. |

**A note on that ranking:** most agencies would put donations at the top because they are the easiest thing to measure. For DIFFO that would be a mistake — it would push every page toward solicitation, which is precisely the emotional register `CREATIVE_DIRECTION.md` §3 forbids. Donations are ranked fourth deliberately, and the ranking should be revisited only when DIFFO says its funding, not its capacity, is the binding constraint.

### Per-page conversion map

| Page | Primary | Secondary | Measured by |
|---|---|---|---|
| `/` | Progress into the site | Instagram follow | Scroll past act two |
| `/leadership` | Facilitator volunteer | → `/events` | In-page action clicks |
| `/education` | Fund a textbook | → `/events` | In-page action clicks |
| `/health` | Join next drive | → `/impact` | In-page action clicks |
| `/events` | Registration | Share | Registrations per event |
| `/events/[slug]` | Registration (pre) / onward (post) | Share | **Share-to-registration ratio** |
| `/impact` | → `/join/give` or `/partner` | Report download | Downloads; >2min dwell |
| `/join` | Correct routing | — | Bounce below 20% |
| `/join/volunteer` | Form completion | — | Completions; field drop-off |
| `/join/give` | Completed gift | Recurring opt-in | Completion rate; avg gift |
| `/join/partner` | Enquiry sent | — | Qualified enquiries/quarter |
| `/wall` | Dwell + onward click | Share | Time on page; exit destination |
| `/about` · `/team` | Trust | → volunteer | Onward click-through |
| `/partners` | Supports partner enquiry | — | Onward click |

### Micro-conversions worth instrumenting

Report download · WhatsApp group join · event page share · return visit within 30 days · scroll depth past act two on `/` · Instagram follow.

### Vanity metrics to ignore

Total pageviews · time-on-site as an aggregate · bounce rate on `/wall` and `/events/[slug]` (a five-second visitor who came from Instagram, saw the photographs and left satisfied is **not** a failure — deep-link traffic makes site-wide bounce rate structurally meaningless here).

---

## 7. Structural rules

1. **Every page is a landing page.** Deep-link traffic from Instagram is the norm, not the exception.
2. **Every page has one primary action.** Not zero, not three.
3. **No dead ends.** Every page hands off to a next thing.
4. **Six nav items. No dropdowns.**
5. **One blue element per screen.** The accent's power is its scarcity.
6. **No page deeper than two clicks from home.** Nothing on this site is three levels down.
7. **Mobile composition first.** Desktop is the variant.
8. **Empty states are designed, not accidental** — especially `/events` with nothing upcoming.
9. **Adding a page requires removing one**, or proving it cannot be a section.

---

## 8. Deliberately absent

| Not building | Why |
|---|---|
| **Blog / News** | Dies without a named owner and a cadence. Event pages carry recency; Instagram carries frequency. Revisit at six months only if someone owns it. |
| **Where We Work** | One country. It's a sentence. |
| **Annual Reports archive** | Two links on `/impact`. Not a section. |
| **FAQ** | An FAQ is usually evidence that the pages didn't answer their own questions. Fix the pages. |
| **Search** | Fifteen pages. Search would be an admission that the navigation failed. |
| **Newsletter modal** | Interruption is the opposite of the emotional strategy. WhatsApp on `/join/volunteer` does the job better. |
| **Careers** | Until there is a paid role to fill. |
| **Login / member portal** | Enormous cost, no current audience. WhatsApp is the member portal. |
| **Language switcher on every page** | Only if the bilingual decision (§9) says full parity. Half-translated sites read as broken. |

---

## 9. Open decisions

Blocking, in rough order of urgency:

1. **Three pillars or four?** Gender as thread or pillar. Determines nav count and whether a fourth page exists. *(Recommendation: thread.)*
2. **Bilingual strategy.** Full Swahili/English parity at `/sw/*`, or English structure with Swahili as the leading editorial voice? Full parity roughly doubles content cost and must be decided before any copy is written. *(Recommendation: English structure, Swahili-led voice, per `CREATIVE_DIRECTION.md` §4.6.)*
3. **Can DIFFO take money today?** Mobile money merchant account, card processing, or neither? `/join/give` cannot be designed without knowing. If neither exists, that page is a placeholder and the launch conversion hierarchy shifts to events and volunteers.
4. **Is there a real WhatsApp group and someone to run it?** The entire volunteer funnel depends on a human answering.
5. **Are there upcoming events to list at launch?** If not, `/events` launches in its designed empty state — which must be built, not improvised.
6. **Does an annual report or audited financial statement exist?** `/impact` is load-bearing for donors and universities; without documents it becomes photographs and a promise.
7. **Domain and registration number.**
8. **Who owns the site after launch?** Named person. An unmaintained site is worse than a well-run Instagram account, and if the answer is nobody, the honest recommendation is a smaller site.

---

*No code has been written. Everything above is structure and rationale, pending the decisions in §9 and the assets in `CREATIVE_DIRECTION.md` §11.*
