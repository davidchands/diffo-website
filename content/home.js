/**
 * Homepage copy for the redesign.
 *
 * Kept in content/, not in components, per COMPONENTS.md §1 rule 2. Every
 * factual line here is drawn from material DIFFO supplied (org profile,
 * campaign lines, captions) — the founding year, the 200 textbooks, the
 * 2020 award and the named partners are all verified in content/site.js
 * and content/organization.js. No statistic, quote or name is invented.
 *
 * Lines marked INDICATIVE are new connective copy written for the redesign
 * and still need DIFFO's own review of the voice before launch.
 */

export const heroCopy = {
  words: ["Chances.", "Choices.", "Changes."],
  eyebrow: "Different Focus Organization · Dar es Salaam · Since 2019",
  // INDICATIVE
  lead: "A youth-led movement putting chances in front of young Tanzanians through leadership, health and education.",
  primary: { href: "/join", label: "Give" },
  secondary: { href: "/join", label: "Volunteer" },
  scrollLabel: "Scroll to explore · DIFFO · ",
};

export const statementCopy = {
  eyebrow: "Who we are",
  // INDICATIVE — built from the existing homepage statement.
  text: "We don’t take the *center* *stage.* We are young Tanzanians, putting *chances* in front of other young Tanzanians. Leadership, health and education, not as departments, but as things that actually happen, every week.",
};

export const experiencesCopy = {
  heading: "DIFFO doesn’t run programmes. It runs",
  emphasis: "experiences.",
  body: "A paint night on the beach. A blood drive in a tent. A tournament under floodlights. A game of Scrabble on a Saturday.",
  marquee: ["Paint nights", "Blood drives", "Tournaments", "Board games", "Textbook drives", "Mentoring"],
};

/** Verified figures only — see the file note above. */
export const proofCopy = {
  eyebrow: "On the record",
  items: [
    { value: 2019, label: "Founded in Dar es Salaam, 23 March" },
    { value: 200, label: "Textbooks delivered to Bethsaida Orphans’ Girls Secondary School" },
    { value: 2020, label: "Best Organization of the Year, Endeavour Supremes Awards" },
    { value: 3, label: "Pillars: leadership, health and education" },
  ],
};

export const pillarsCopy = {
  eyebrow: "What we do",
  heading: "Three ways to look at a",
  emphasis: "different future.",
  pillars: [
    {
      href: "/leadership",
      tone: "ink",
      eyebrow: "Leadership",
      title: "Lead now.",
      body: "Mentors and students, working through exercises together in Dar es Salaam schools.",
      cta: "Explore leadership",
      photo: "leadership-handshake",
    },
    {
      href: "/education",
      tone: "sand",
      eyebrow: "Education",
      // INDICATIVE — a general statement of what DIFFO does in education.
      // The specific deliveries (Bethsaida, Chamakweza) are told on
      // /education, one click away.
      title: "Books in hands. Then a day to remember.",
      body: "We get the right textbooks into Tanzanian schools that need them, then stay for the games, the questions and the conversations that make learning stick.",
      cta: "Explore education",
      photo: "chamakweza-books-and-students",
    },
    {
      href: "/health",
      tone: "iris",
      eyebrow: "Health",
      title: "Changia damu, okoa maisha",
      subtitle: "Give blood, save a life",
      body: "A blood drive with TAMSA and Rotaract, with sickle-cell screening included.",
      cta: "Explore health",
      photo: "health-donor",
    },
  ],
};

export const filmCopy = {
  video: "paint-night",
  left: "Watch a",
  right: "Saturday.",
};

export const wallCopy = {
  eyebrow: "The wall",
  heading: "This is what a chance",
  emphasis: "looks like.",
};

export const giveCopy = {
  eyebrow: "Get involved",
  heading: "Two hundred textbooks funded one delivery.",
  emphasis: "Fund the next.",
  // INDICATIVE
  body: "Give your time, fund a specific thing, or bring your institution alongside TAMSA, Rotaract and The Voice.",
  primary: { href: "/join", label: "Give to DIFFO" },
  doors: [
    {
      verb: "Give your Saturday.",
      body: "Turn up, meet the team, and find out where you fit.",
      action: "Volunteer",
      href: "/join",
      photo: "door-volunteer",
    },
    {
      verb: "Fund a specific thing.",
      body: "Two hundred textbooks funded one delivery. The next one needs the same again.",
      action: "Give",
      href: "/join",
      photo: "chamakweza-textbooks",
    },
    {
      verb: "Bring your institution.",
      body: "TAMSA, Rotaract and The Voice already work alongside us.",
      action: "Partner",
      href: "/join",
      photo: "door-partner",
    },
  ],
};
