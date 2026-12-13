/* ============================================================
   LearnKit — shared course data
   Video IDs are real YouTube videos (Khan Academy / CrashCourse)
   used here as stand-ins for LearnKit's own future build-along
   videos in this prototype.
   ============================================================ */

const LK_SUBJECTS = {
  math: {
    name: "Mathematics",
    short: "Maths",
    color: "blue",
    blurb: "Algebra, geometry and trigonometry taught the way SEE papers actually ask them.",
    topics: [
      {
        id: "math-trig",
        grade: 9,
        chapter: "Unit 5 — Trigonometry",
        title: "Introduction to Trigonometric Ratios",
        description: "Sine, cosine and tangent explained from scratch using right triangles — the foundation for every trig question on the SEE paper.",
        videoId: "Jsiy4TxgIME",
        free: true
      },
      {
        id: "math-algebra",
        grade: 9,
        chapter: "Unit 2 — Algebra",
        title: "Solving Linear Equations",
        description: "Step-by-step method for isolating a variable in one-step and multi-step equations.",
        videoId: "fnuIT7EhAvs",
        free: false
      },
      {
        id: "math-mensuration",
        grade: 10,
        chapter: "Unit 7 — Mensuration",
        title: "Area and Perimeter: The Basics",
        description: "Area and perimeter of squares, rectangles and triangles, with the reasoning behind each formula.",
        videoId: "LoaBd-sPzkU",
        free: false
      }
    ]
  },

  science: {
    name: "Science",
    short: "Science",
    color: "teal",
    blurb: "Physics, chemistry and biology concepts tied to a build you can film and submit.",
    topics: [
      {
        id: "sci-newton",
        grade: 9,
        chapter: "Unit 3 — Force and Motion",
        title: "Newton's First Law of Motion",
        description: "Why objects at rest stay at rest — the law behind the balloon car build in our experiment guides.",
        videoId: "Q0T2zjmvvA0",
        free: true
      },
      {
        id: "sci-reactions",
        grade: 10,
        chapter: "Unit 6 — Chemical Reactions",
        title: "Balancing Chemical Equations",
        description: "A clear method for balancing equations so both sides obey the law of conservation of mass.",
        videoId: "TUuABq95BBM",
        free: false
      },
      {
        id: "sci-digestion",
        grade: 10,
        chapter: "Unit 9 — Human Body Systems",
        title: "The Digestive System",
        description: "A full walk-through of digestion, from mouth to large intestine, and why surface area matters so much.",
        videoId: "s06XzaKqELk",
        free: false
      }
    ]
  },

  social: {
    name: "Social Studies",
    short: "Social",
    color: "orange",
    blurb: "Civics, geography and economics, connected to how Nepal is actually governed and run.",
    topics: [
      {
        id: "soc-democracy",
        grade: 10,
        chapter: "Unit 1 — Governance and Democracy",
        title: "What Makes a Government Democratic?",
        description: "An introduction to how democratic systems are structured and why checks and balances matter.",
        videoId: "lrk4oY7UxpQ",
        free: true
      },
      {
        id: "soc-maps",
        grade: 9,
        chapter: "Unit 2 — Map Reading",
        title: "Reading Maps: Scale, Keys and Grids",
        description: "Core map-reading skills — scale, legends and grid references — used throughout the geography syllabus.",
        videoId: "lQ2V-VgCJgI",
        free: false
      },
      {
        id: "soc-economics",
        grade: 10,
        chapter: "Unit 5 — Economics",
        title: "Supply, Demand and Market Equilibrium",
        description: "How prices are set in a market, and what happens when supply and demand shift.",
        videoId: "8JYP_wU1JTU",
        free: false
      }
    ]
  }
};

// Load any topics an admin has added locally (prototype-only, device-local)
function lkAllTopics(subjectKey) {
  const base = LK_SUBJECTS[subjectKey].topics.slice();
  try {
    const extra = JSON.parse(localStorage.getItem('lk_extra_topics') || '{}');
    if (extra[subjectKey]) base.push(...extra[subjectKey]);
  } catch (e) { /* ignore */ }
  return base;
}
