/**
 * The photo manifest — every photograph DIFFO has supplied, one entry each.
 * Spec: ARCHITECTURE.md §5.
 *
 * This is the single highest-leverage content file in the project. Every
 * `Figure` on the site reads from here rather than a hardcoded path, which
 * is what makes four things possible:
 *
 *   1. Consent becomes trackable. `consent: "pending"` on every record here
 *      is a plain statement of fact: no signed release exists for any of
 *      these yet, several show identifiable people (including, in the
 *      Bethsaida and Scrabble photographs, minors), and CREATIVE_DIRECTION.md
 *      §9 treats that as an ethical requirement sitting above every design
 *      goal. This field makes that status visible in the code rather than
 *      only in a document, so it cannot be quietly forgotten.
 *   2. Captions are mandatory and centralised — write once, correct
 *      everywhere it's reused (the Bethsaida photo appears full-size on the
 *      Education pillar and again, smaller, in the Wall).
 *   3. Alt text is a required field on a record, not an afterthought typed
 *      into a component at 11pm.
 *   4. `focalPoint` is stored once per photo rather than re-guessed at every
 *      call site — see the note on `edu-textbooks` below.
 *
 * CAPTIONS ARE FACTUAL, NOT ATTRIBUTED. Every caption describes a place and
 * an activity — never a person's name, and never words put in anyone's
 * mouth. Two names/quotes HOMEPAGE.md's own section designs call for are
 * genuinely unavailable (the woman in `face-canvas`, section 4; the
 * participant quote for section 14) and are listed as open blockers in that
 * document, not fabricated here.
 *
 * `wallEligible` marks every photograph as part of "every photograph DIFFO
 * has" for the Wall (HOMEPAGE.md §13) — currently 23 files, DIFFO's full
 * real inventory today. The Wall's spec figure of "roughly 40" describes the
 * target at scale, not a shortfall in this manifest; more entries are added
 * here as DIFFO supplies more photographs, with no code change required
 * (ARCHITECTURE.md §5's whole premise).
 */

export const photos = [
  {
    id: "hero-desktop",
    src: "/images/Screenshot_20260729_044441_Instagram.jpg",
    width: 4320,
    height: 3280,
    alt: "Young people painting at wooden easels on a beach at dusk in Dar es Salaam, the Indian Ocean and cargo ships behind them.",
    caption: "Coco Beach paint night, the whole group at their easels.",
    consent: "pending",
    wallEligible: true,
  },
  {
    id: "hero-mobile",
    src: "/images/IMG-20260207-WA0037.jpg",
    width: 810,
    height: 1080,
    alt: "A young woman on a floodlit football pitch at dusk, arms outstretched with medals hanging from each hand, one foot resting on a ball.",
    caption: "A tournament medal round, Dar es Salaam.",
    consent: "pending",
    wallEligible: true,
  },
  {
    id: "face-canvas",
    src: "/images/Screenshot_20260729_044624_Instagram.jpg",
    width: 1080,
    height: 1362,
    alt: "A young woman smiling directly at the camera, holding up a finished canvas painting of a palm tree against an orange sunset.",
    // HOMEPAGE.md §4 wanted her name and one line in her own words. Both are
    // blocked (§9, item 6: "the page's first face cannot be anonymous") —
    // meaning the fix is to get her name and words, not to invent a
    // plausible-sounding substitute. Until then, this caption states only
    // what is actually known: the place and the activity.
    caption: "Coco Beach, paint night.",
    consent: "pending",
    wallEligible: true,
  },
  {
    id: "room-wide",
    src: "/images/Screenshot_20260729_044332_Instagram.jpg",
    width: 1080,
    height: 1457,
    alt: "A group painting at easels under a wooden shelter beside the ocean at dusk, hanging plants and a lit lamp overhead.",
    caption: "Paint night at a beach bar, Dar es Salaam.",
    consent: "pending",
    wallEligible: true,
    // Deliberately a different frame from `hero-desktop`, even though
    // HOMEPAGE.md §5 describes Section 5's photo only generically as "the
    // wide beach gathering photograph." Reusing the exact hero image again,
    // two screens later, would repeat the first thing a visitor saw before
    // they'd finished their first scroll.
  },
  {
    id: "leadership-handshake",
    src: "/images/Screenshot_20260729_044600_Instagram.jpg",
    width: 1080,
    height: 1255,
    alt: "Two DIFFO volunteers and two students, hands joined together mid-exercise in a decorated school hall, one student smiling.",
    caption: "A leadership exercise in a school hall.",
    consent: "pending",
    wallEligible: true,
  },
  {
    id: "edu-textbooks",
    src: "/images/Screenshot_20260729_044543_Instagram.jpg",
    width: 1080,
    height: 1242,
    alt: "Thirty girls in blue school uniforms at Bethsaida Orphans' Girls Secondary School holding new Physics and Chemistry textbooks, stacked DIFFO-labelled boxes at their feet.",
    caption: "Textbooks delivered to Bethsaida Orphans' Girls Secondary School (#KitabuNaMimi).",
    consent: "pending",
    wallEligible: true,
    // This source file is an Instagram screenshot carrying the app's own
    // header bar across roughly the top tenth of the frame, exactly the
    // defect ARCHITECTURE.md §10 and CREATIVE_DIRECTION.md §11 flag as
    // unusable at full-bleed. It is used here anyway, contained (not
    // full-bleed) and cropped low, because it is the only visual evidence
    // of the #KitabuNaMimi delivery DIFFO has supplied. `focalPoint` biases
    // the crop toward the bottom of the frame, pushing the app header out
    // of the visible window rather than hiding it with more scrim than the
    // photograph can survive. The original, uncropped file is still the
    // right long-term fix (ARCHITECTURE.md §13).
    focalPoint: "center 85%",
  },
  {
    // A separate, tighter crop of the same delivery, not a duplicate
    // placement of `edu-textbooks` — this is what genuinely fixes the
    // repeated-image audit finding for the "Give" door on the homepage,
    // rather than swapping in an unrelated photo just to avoid repetition:
    // the Give door's copy is specifically about funding these textbooks,
    // so the photo should still be these textbooks, just not the identical
    // wide shot shown two sections earlier. Cropped by hand from the same
    // source frame to foreground the stacked, labelled boxes themselves.
    id: "edu-textbook-boxes-detail",
    src: "/images/edu-textbook-boxes-detail.jpg",
    width: 420,
    height: 500,
    alt: "A close view of stacked, DIFFO-labelled cardboard boxes of textbooks on a school stage, with students holding Physics and Biology textbooks behind them.",
    caption: "Two hundred textbooks, boxed and ready.",
    consent: "pending",
    wallEligible: false,
  },
  {
    id: "health-donor",
    src: "/images/Screenshot_20260729_044847_Instagram.jpg",
    width: 4320,
    height: 3488,
    alt: "A young man reclining in a donation chair, grinning as he holds up the bag of blood he has just given.",
    caption: "A donor holds up the blood he has just given, Heroes Among Us blood drive.",
    consent: "pending",
    wallEligible: true,
  },
  {
    id: "door-volunteer",
    src: "/images/Screenshot_20260729_045813_Instagram.jpg",
    width: 1080,
    height: 1276,
    alt: "Eleven young people posed together on a floodlit football pitch at night, one holding a trophy.",
    caption: "The team, after a tournament.",
    consent: "pending",
    wallEligible: true,
  },
  {
    id: "door-partner",
    src: "/images/Screenshot_20260729_044754_Instagram.jpg",
    width: 4320,
    height: 3496,
    alt: "Volunteers and donors seated around a long registration table at a blood drive, medical students association banners visible.",
    caption: "Heroes Among Us blood drive, with TAMSA and Rotaract.",
    consent: "pending",
    wallEligible: true,
  },

  // --- Wall-only: no other section names these, but they are DIFFO's real
  //     inventory and belong in "every photograph DIFFO has." -------------
  {
    id: "football-medal",
    src: "/images/IMG-20260207-WA0020.jpg",
    width: 810,
    height: 1080,
    alt: "Two young men standing on a football pitch at night, one wearing a medal.",
    caption: "A football tournament, medal round.",
    consent: "pending",
    wallEligible: true,
  },
  {
    id: "scrabble",
    src: "/images/IMG-20260207-WA0044.jpg",
    width: 828,
    height: 1080,
    alt: "A group of young people gathered around an outdoor table playing Scrabble, seen from above.",
    caption: "An outdoor Scrabble game.",
    consent: "pending",
    wallEligible: true,
  },
  {
    id: "football-match",
    src: "/images/IMG-20260207-WA0054.jpg",
    width: 810,
    height: 1080,
    alt: "Young footballers mid-match on a coastal pitch, palm trees and low buildings behind them.",
    caption: "A five-a-side match on the coast.",
    consent: "pending",
    wallEligible: true,
  },
  {
    id: "paint-night-blue-hour",
    src: "/images/Screenshot_20260729_044342_Instagram.jpg",
    width: 1080,
    height: 1454,
    alt: "Painters at easels under string lighting, the ocean turning dark blue behind them at dusk.",
    caption: "Paint night, blue hour.",
    consent: "pending",
    wallEligible: true,
  },
  {
    id: "blood-drive-registration",
    src: "/images/Screenshot_20260729_044504_Instagram.jpg",
    width: 4320,
    height: 2916,
    alt: "A volunteer registers a donor at an outdoor blood drive table.",
    caption: "Heroes Among Us blood drive: registration.",
    consent: "pending",
    wallEligible: true,
  },
  {
    id: "blood-drive-checkup",
    src: "/images/Screenshot_20260729_044513_Instagram.jpg",
    width: 4320,
    height: 2932,
    alt: "A volunteer checks a donor's blood pressure before donation.",
    caption: "Heroes Among Us blood drive: a check-up before donating.",
    consent: "pending",
    wallEligible: true,
  },
  {
    id: "paint-finished-1",
    src: "/images/Screenshot_20260729_044618_Instagram.jpg",
    width: 1080,
    height: 1368,
    alt: "A young woman smiling, holding a finished canvas of an orange sunset with silhouetted palm trees and a boat.",
    caption: "Paint night, a finished canvas.",
    consent: "pending",
    wallEligible: true,
  },
  {
    id: "night-canvas",
    src: "/images/Screenshot_20260729_044644_Instagram.jpg",
    width: 1080,
    height: 1350,
    alt: "A young man at night, blue light across his face, holding a finished canvas of a cliff and sea.",
    caption: "Paint night, a finished canvas, after dark.",
    consent: "pending",
    wallEligible: true,
    // The photograph HOMEPAGE.md §14 (The Voice) reserves for the page's
    // emotional climax. That section is not built — it needs a real
    // participant quote, with consent, which HOMEPAGE.md §9 lists as an
    // open blocker and which "cannot be written for them." The photograph
    // itself is fine to show; only the invented words would not be. It
    // appears in the Wall only, for now.
  },
  {
    id: "paint-finished-2",
    src: "/images/Screenshot_20260729_044700_Instagram.jpg",
    width: 1080,
    height: 1350,
    alt: "A young woman smiling over her shoulder, holding a finished canvas of a purple and blue night sky over water.",
    caption: "Paint night, a finished canvas, wooden dock.",
    consent: "pending",
    wallEligible: true,
  },
  {
    id: "paint-finished-3",
    src: "/images/Screenshot_20260729_044711_Instagram.jpg",
    width: 1080,
    height: 1277,
    alt: "A man in a pink shirt smiling, holding up a finished canvas painted with a tree in gold, red and blue.",
    caption: "Paint night, a finished canvas.",
    consent: "pending",
    wallEligible: true,
  },
  {
    id: "blood-drive-scene-1",
    src: "/images/Screenshot_20260729_044738_Instagram.jpg",
    width: 1080,
    height: 1350,
    alt: "Volunteers at an outdoor blood drive, one checking a donor's arm.",
    caption: "Heroes Among Us blood drive.",
    consent: "pending",
    wallEligible: true,
  },
  {
    id: "photo-frame-campaign",
    src: "/images/Screenshot_20260729_044803_Instagram.jpg",
    width: 1080,
    height: 879,
    alt: "A young woman smiling behind a red printed photo frame reading 'Changia Damu Okoa Maisha' (give blood, save a life).",
    caption: "Changia damu, okoa maisha: give blood, save a life.",
    consent: "pending",
    wallEligible: true,
  },
  {
    id: "blood-drive-donor",
    src: "/images/Screenshot_20260729_044827_Instagram.jpg",
    width: 1080,
    height: 956,
    alt: "A young man holding up a bag of donated blood, moments after giving.",
    caption: "A blood donor, moments after giving.",
    consent: "pending",
    wallEligible: true,
  },
  {
    id: "volunteer-portrait",
    src: "/images/Screenshot_20260729_045003_Instagram.jpg",
    width: 1080,
    height: 1358,
    alt: "A young man in a white DIFFO polo shirt, smiling, holding a printed Instagram photo-frame prop.",
    caption: "A DIFFO volunteer.",
    consent: "pending",
    wallEligible: true,
  },

  // --- Added 2026-07-31: DIFFO's next batch of supplied photography. -------
  {
    id: "blood-drive-photo-frame",
    src: "/images/Screenshot_20260731_054726_Instagram.jpg",
    width: 4316,
    height: 3468,
    alt: "A young man holding a printed photo-frame prop reading 'Mimi ni Mchangiaji Damu Huru, Wewe Je?' in front of a TAMSA blood drive banner.",
    caption: "A donor at the TAMSA blood drive, changia damu okoa maisha.",
    consent: "pending",
    wallEligible: true,
  },
  {
    id: "football-team-pitch",
    src: "/images/Screenshot_20260731_054747_Instagram.jpg",
    width: 1080,
    height: 1077,
    alt: "A large group of young people posing together on an indoor five-a-side football pitch after a match, some standing, some seated.",
    caption: "The team, after a match at Oysterbay Soccer Pitch.",
    consent: "pending",
    wallEligible: true,
  },
  {
    id: "discussion-circle",
    src: "/images/Screenshot_20260731_054838_Instagram.jpg",
    width: 4320,
    height: 3276,
    alt: "Young people seated in a large circle of chairs indoors, in conversation, under a banner reading 'Real Life Talk'.",
    caption: "A Real Life Talk discussion circle.",
    consent: "pending",
    wallEligible: true,
  },
  {
    // Source graphic's photo layer and text-overlay layer are mirrored
    // relative to each other (a compositing error in the original supplied
    // file, not introduced here) — the banner text behind her reads
    // correctly while "The Inside Story" logo and caption do not, in either
    // orientation. Kept as supplied rather than "fixed" into a version where
    // the other layer would just break instead.
    id: "inside-story-epharma",
    src: "/images/Screenshot_20260731_055107_Instagram.jpg",
    width: 1080,
    height: 1085,
    alt: "A young woman in a floral headband speaking into a microphone at a podium, an Apps and Girls 'Tech is Female' banner behind her.",
    caption: "The Inside Story, with the founder of ePharma.",
    consent: "pending",
    wallEligible: true,
  },
  {
    id: "inside-story-george-claud",
    src: "/images/Screenshot_20260731_055148_Instagram.jpg",
    width: 1080,
    height: 1350,
    alt: "A young man in a black feather-print sweatshirt, smiling and gesturing, on a promotional poster for The Inside Story featuring George Claud, motivational speaker.",
    caption: "The Inside Story, with motivational speaker George Claud.",
    consent: "pending",
    wallEligible: true,
  },
  {
    id: "inside-story-julieth-sewava",
    src: "/images/Screenshot_20260731_055204_Instagram.jpg",
    width: 1080,
    height: 1085,
    alt: "A portrait of a young woman with braided hair, smiling, on a promotional poster for The Inside Story featuring Julieth Sewava.",
    caption: "The Inside Story, with Julieth Sewava.",
    consent: "pending",
    wallEligible: true,
  },
  {
    id: "inside-story-rsp-outreach",
    src: "/images/Screenshot_20260731_055258_Instagram.jpg",
    width: 1080,
    height: 1358,
    alt: "Children in red 'BeLove' charity T-shirts posing outdoors with young volunteers under a tree, part of a community outreach day.",
    caption: "The Inside Story: a Royal Service for the People outreach day.",
    consent: "pending",
    wallEligible: true,
  },
  /* ------------------------------------------------------------------------
     Kitabu na Mimi at Chamakweza — the second documented delivery.
     Supplied by DIFFO, November 2026 (WhatsApp exports, already web-sized:
     1080px on the long edge). A duplicate frame (WA00141, identical to
     WA0014) was dropped. DIFFO donated 580 books here in collaboration with
     FOCAYO and Feza Schools (confirmed by DIFFO; FOCAYO's logo is on the
     table signs). The PRIME Maggot banner in the background is a third party's
     and is not referenced at all.
     ------------------------------------------------------------------------ */
  {
    id: "chamakweza-books-and-students",
    src: "/images/chamakweza/chamakweza-books-and-students.jpg",
    width: 1080,
    height: 810,
    alt: "Students at Chamakweza crowd behind a long row of desks stacked with new textbooks, DIFFO signs taped to the front of each desk.",
    caption: "Kitabu na Mimi at Chamakweza: 580 books, laid out for the students.",
    consent: "pending",
    wallEligible: true,
  },
  {
    id: "chamakweza-textbooks",
    src: "/images/chamakweza/chamakweza-textbooks.jpg",
    width: 1080,
    height: 810,
    alt: "A desk piled with new secondary-school textbooks, part of the 580 donated at Chamakweza: Physics, Chemistry, Mathematics, Biology, Computer Science, English and Kiswahili, with a DIFFO sign on the front.",
    caption: "Physics, Chemistry, Maths, Biology, Computer Science, Kiswahili.",
    consent: "pending",
    wallEligible: true,
  },
  {
    id: "chamakweza-group",
    src: "/images/chamakweza/chamakweza-group.jpg",
    width: 1080,
    height: 810,
    alt: "DIFFO volunteers in white polo shirts standing in a line with teachers, the students of Chamakweza gathered behind them under a large tree.",
    caption: "The DIFFO team with teachers and students at Chamakweza.",
    consent: "pending",
    wallEligible: true,
  },
  {
    id: "chamakweza-certificate",
    src: "/images/chamakweza/chamakweza-certificate.jpg",
    width: 1080,
    height: 608,
    alt: "DIFFO volunteers, teachers and students standing together outdoors while two of them hold up a framed certificate.",
    caption: "A certificate, presented on the day.",
    consent: "pending",
    wallEligible: true,
  },
  {
    id: "chamakweza-team-celebrate",
    src: "/images/chamakweza/chamakweza-team-celebrate.jpg",
    width: 1080,
    height: 810,
    alt: "Six DIFFO volunteers in matching white polo shirts, arms around each other and grinning, in front of desks stacked with textbooks.",
    caption: "The team, after the books were handed over.",
    consent: "pending",
    wallEligible: true,
  },
  {
    id: "chamakweza-volunteers-trio",
    src: "/images/chamakweza/chamakweza-volunteers-trio.jpg",
    width: 810,
    height: 1080,
    alt: "Three smiling DIFFO volunteers under the leaves of a cashew tree, students seated in the shade behind them.",
    caption: "Under the cashew tree at Chamakweza.",
    consent: "pending",
    wallEligible: true,
  },
  {
    id: "chamakweza-student-and-volunteer",
    src: "/images/chamakweza/chamakweza-student-and-volunteer.jpg",
    width: 810,
    height: 1080,
    alt: "A laughing DIFFO volunteer with her arm around a smiling student in a grey polo shirt, other students around them in an open field.",
    caption: "Not just a delivery: a day spent together.",
    consent: "pending",
    wallEligible: true,
  },
  {
    id: "chamakweza-students",
    src: "/images/chamakweza/chamakweza-students.jpg",
    width: 810,
    height: 1080,
    alt: "A DIFFO volunteer posing with four students, three of them in white and pink hijabs, under a cloudy sky.",
    caption: "Students and a volunteer at Chamakweza.",
    consent: "pending",
    wallEligible: true,
  },
  {
    id: "chamakweza-portrait-drawing",
    src: "/images/chamakweza/chamakweza-portrait-drawing.jpg",
    width: 608,
    height: 1080,
    alt: "A smiling student in a hijab holding up a pencil portrait drawing, standing beside a young man holding a clipboard.",
    caption: "A pencil portrait, shown off on the day.",
    consent: "pending",
    wallEligible: true,
  },
  {
    id: "chamakweza-team",
    src: "/images/chamakweza/chamakweza-team.jpg",
    width: 810,
    height: 1080,
    alt: "Five DIFFO volunteers standing side by side in white polo shirts in front of a large tree, one giving a double thumbs-up.",
    caption: "Part of the Chamakweza team.",
    consent: "pending",
    wallEligible: true,
  },
];

/** Every photograph currently eligible for the Wall — today, all of them. */
export const wallPhotos = photos.filter((photo) => photo.wallEligible);
