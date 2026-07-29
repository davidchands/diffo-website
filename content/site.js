/**
 * Site-level content: navigation labels, wordmark, global chrome copy.
 *
 * No component on this site contains copy (COMPONENTS.md §1, rule 2).
 * A component that knows its own words can be used once — and, more
 * practically, most of DIFFO's content is still outstanding, so the
 * architecture's job is to make each item a single-file edit when it
 * arrives rather than a hunt through JSX (ARCHITECTURE.md §5).
 *
 * SCOPE NOTE: only the navigation slice is populated. Footer columns,
 * contact details and registration number belong here too, and are
 * deferred with the components that consume them.
 */

export const site = {
  name: "DIFFO",
  fullName: "Different Focus Tanzania",
  tagline: "Chances, Choices, Changes",
};

/**
 * Primary navigation — six destinations, no dropdowns (SITEMAP.md §2).
 *
 * The three pillars sit directly in the bar rather than behind a
 * "Programmes" menu. That is the Apple pattern, and it is the clearest
 * signal that DIFFO leads with its work rather than with its org chart.
 *
 * If Gender is resolved as a fourth pillar rather than a thread running
 * through the other three, it is added here and the bar carries seven —
 * still workable, still fewer than Apple's eleven.
 */
export const navLinks = [
  { href: "/leadership", label: "Leadership" },
  { href: "/education", label: "Education" },
  { href: "/health", label: "Health" },
  { href: "/events", label: "Events" },
  { href: "/impact", label: "Impact" },
];

/**
 * The single call to action. Kept separate from navLinks because it is not
 * a peer of them: it is the only element in the bar rendered in Iris blue,
 * and its scarcity is what gives it force (DESIGN_SYSTEM.md §3.2).
 */
export const navAction = { href: "/join", label: "Join" };

/** Labels for controls that have no visible text. */
export const navLabels = {
  primary: "Primary",
  // Distinct from `primary` on purpose: the mobile sheet carries its own
  // navigation landmark, and two landmarks sharing a name is a duplicate
  // for anyone navigating by landmark.
  menu: "Menu",
  home: "DIFFO — home",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  skipToContent: "Skip to content",
};

/**
 * Footer navigation — the demoted tier (SITEMAP.md §1). Everything a
 * traditional NGO site puts in its primary bar lives here instead: About,
 * Team, Partners, Contact. This is the argument that DIFFO leads with its
 * work, made structurally rather than stated.
 *
 * Several of these routes (`/about`, `/partners`, `/contact`, `/privacy`,
 * `/image-policy`, `/accessibility`) are not built yet — matching how `Nav`
 * already links to `/leadership` and the other pillar pages before those
 * exist. The href is the destination the site's architecture commits to
 * (SITEMAP.md §3); building the page is separate, later work.
 */
export const footerNav = [
  {
    heading: "Organisation",
    links: [
      { href: "/about", label: "About" },
      { href: "/about/team", label: "Team" },
      { href: "/partners", label: "Partners" },
    ],
  },
  {
    heading: "Take part",
    links: [
      { href: "/join/volunteer", label: "Volunteer" },
      { href: "/join/give", label: "Give" },
      { href: "/join/partner", label: "Partner" },
    ],
  },
  {
    heading: "Find us",
    links: [
      { href: "/contact", label: "Contact" },
      // Sourced directly from DIFFO's own supplied material — the handle
      // is visible in the Instagram screenshots in public/images (the
      // account name reads "differentfocustanzania"), not invented.
      {
        href: "https://www.instagram.com/differentfocustanzania/",
        label: "Instagram",
        external: true,
      },
    ],
  },
  {
    heading: "Legal",
    links: [
      { href: "/privacy", label: "Privacy" },
      { href: "/image-policy", label: "Image & Consent Policy" },
      { href: "/accessibility", label: "Accessibility" },
    ],
  },
];

/**
 * Location is documented in `PROJECT_BRIEF.md`'s description of DIFFO and
 * confirmed by the photography (Dar es Salaam throughout). Registration
 * number is a real blocker — `SITEMAP.md` §9 lists it as an open item — and
 * is deliberately absent rather than invented.
 */
export const location = "Dar es Salaam, Tanzania";

