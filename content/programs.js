/**
 * DIFFO's six named programs — transcribed from the "PROGRAMS" and "FOCUS
 * AREAS" sections of DIFFO ORG PROFILE.docx, not inferred from photography.
 *
 * `pillar` maps each program to the site's existing three pillars
 * (Leadership/Education/Health) for the nav-page and Events content built
 * from this file. Two of the six — The Inside Story and Let's Talk show —
 * are tagged `leadership` because the document pairs them as the
 * initiatives that "recognized several youth and their talents," which is
 * youth-empowerment content rather than a health or education activity;
 * that is an editorial grouping decision, not a label the document itself
 * uses, and is noted here for exactly that reason.
 *
 * `photoId` links to `content/photos.js` only where the existing photography
 * actually documents that program — Kitabu na Mimi (the Bethsaida delivery)
 * and Blood donation (the Heroes Among Us drive) both do. The other four are
 * real, named, ongoing programs with no corresponding photograph in the
 * current manifest; they are listed without one rather than paired with an
 * unrelated image to fill the gap.
 */

export const programs = [
  {
    id: "kitabu-na-mimi",
    name: "Kitabu na Mimi",
    pillar: "education",
    description:
      "Promoting quality education by getting real textbooks into students' hands, then staying for the day: deliveries so far include Physics and Chemistry textbooks for Bethsaida Orphans' Girls Secondary School and 580 books for Chamakweza, donated in collaboration with FOCAYO and Feza Schools.",
    photoId: "edu-textbooks",
  },
  {
    id: "blood-donation",
    name: "Blood Donation",
    pillar: "health",
    description:
      "Community blood drives run alongside the Tanzania Medical Students' Association, Rotaract and The Voice: registration, screening, and donation in one afternoon.",
    photoId: "health-donor",
  },
  {
    id: "mental-health-awareness",
    name: "Mental Health Awareness Program",
    pillar: "health",
    description:
      "Campaigning and interacting with experts and youth through interviews and talks, creating a window that has made it easier for young people to share the challenges they face around mental health.",
  },
  {
    id: "mwanachuo-series",
    name: "Mwanachuo Series",
    pillar: "health",
    description:
      "Reminding and educating youth about HIV/AIDS and other STIs. Reproductive health information aimed squarely at the age group most affected.",
  },
  {
    id: "the-inside-story",
    name: "The Inside Story",
    pillar: "leadership",
    description:
      "A platform recognising young people and their talents (musicians, programmers, founders of their own movements) and the journeys that got them there.",
  },
  {
    id: "lets-talk-show",
    name: "Let's Talk Show",
    pillar: "leadership",
    description:
      "Podcasts and live talks that have opened space for youth voices, recognising talent and giving young people room to be heard, on their own terms.",
  },
];

export function programsByPillar(pillar) {
  return programs.filter((p) => p.pillar === pillar);
}
