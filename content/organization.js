/**
 * Organisational content — mission, vision, values, history, leadership and
 * the one verified achievement DIFFO has.
 *
 * Source: "DIFFO ORG PROFILE.docx," supplied directly by the organisation.
 * Everything below is transcribed or lightly reformatted from that
 * document, not paraphrased into different claims — CREATIVE_DIRECTION.md
 * §11 and SITEMAP.md §9 listed most of this as an open blocker before the
 * document existed; it now doesn't need to be.
 *
 * Two things this file deliberately does NOT contain, and why:
 *
 *   1. A verified headline number for HOMEPAGE.md §12 (The Number). The
 *      docx contains no count of people reached, textbooks delivered, or
 *      similar — only qualitative history and one named award. A number
 *      still cannot be invented to fill that section (HOMEPAGE.md §12:
 *      "must not launch with a placeholder"), so it remains omitted.
 *   2. A resolved answer on the three-vs-four-pillar question
 *      (CREATIVE_DIRECTION.md §1). The Vision statement below names
 *      "leadership, health and Education" — matching this site's existing
 *      three pillars — but the document's own FOCUS AREAS section names a
 *      *different* third area, "Social cause," instead of Leadership. Both
 *      are transcribed faithfully below rather than silently reconciled.
 *      This site keeps Leadership/Education/Health (matching the Vision
 *      statement and the existing navigation) and folds the Social Cause
 *      material into Leadership's content, since youth empowerment and
 *      "helping the society" is what both are actually describing — but
 *      that is an editorial judgment call, not a fact from the document,
 *      and is written here so it stays visible as one.
 */

export const vision =
  "To see a competent and effective youth who are able to embark in the continuous journey of helping the society through leadership, health and Education.";

/** Five points, transcribed in the document's own order. */
export const mission = [
  "To ensure equality of men and women with regard to social, economic and political representation and participation.",
  "To create awareness on various health issues through campaigning against diseases that affect youth.",
  "To foster out the spirit of enthusiasm among youth through proper leadership skills.",
  "Enhancement of gender roles and standards for women and men by eliminating restricting standards.",
  "To immaculate a favorable environment for the youth person to live in through material support such as charity.",
];

export const history =
  "Different Focus Organization was established in 2019. It has been expanding progressively over the last years, associating closely with youths courageous enough to pursue their visions (music artists, computer programmers, and founders of movement organizations), creating room to motivate younger individuals to engage in life-changing journeys.";

export const values = {
  practiced: ["Participation", "Solidarity", "Creativity", "Honesty and Respect", "Transparency and Accountability"],
  guidingPrinciples: [
    "Facilitating activeness and open participation.",
    "Promoting togetherness and good coordination.",
    "Prioritizing solutions when encountering challenges.",
  ],
  beliefs: [
    "In the potential of youths to be the source of positive change in the society.",
    "In equal opportunity to all people regardless of their age, class, gender, religion and race.",
    "In great achievements through social harmony, promoted by self-motivated individuals free from communal bias.",
  ],
};

/**
 * Focus areas, transcribed as named in the document — including "Social
 * cause," which sits alongside this site's Leadership/Education/Health
 * structure rather than replacing it. See the file-level note above.
 */
export const focusAreas = [
  {
    name: "Education",
    description: "Promoting quality education via the Kitabu na Mimi program.",
  },
  {
    name: "Health",
    description: "Mainly mental health and reproductive health.",
  },
  {
    name: "Social cause",
    description:
      "Aiding those in special groups, children and women, including support to orphanages through food, clothing and stationery.",
  },
];

/** SDG alignment, as stated in the document. */
export const sdgFocus =
  "Promoting the aims and purpose of the SDGs, especially on good health and well-being, quality education, and gender equality.";

export const founder = {
  name: "Aisha Ally Mohammed",
  role: "Founder",
};

export const chairperson = {
  name: "Evans Phillip William",
  role: "Former Chairperson (2019-2025)",
  qualification: "BSc. Chemical and Processing Engineering",
};

export const newChairperson = {
  name: "Sami Edward Ikongo",
  role: "Chairperson (2025-present)",
  qualification: "BSc. Medicine",
};
/** Named leadership, as stated in the document. Used on /impact's "Verified" register, not /leadership: that page is about the pillar, not the org chart. */
export const leadershipTeam = [founder, chairperson, newChairperson];

/**
 * The one verified, citable achievement the document contains — real,
 * specific, and safe to state as fact, unlike an invented statistic.
 */
export const achievement = {
  title: "Best Organization of the Year",
  award: "Endeavour Supremes Awards",
  year: 2020,
};
