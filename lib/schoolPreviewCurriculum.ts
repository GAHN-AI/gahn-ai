/**
 * Grade-free, frontend-only sample subject library for School Help.
 * Example topics do not replace a school's own curriculum, and no teaching is live.
 */
export const SCHOOL_SUBJECTS = [
  "Math",
  "English",
  "Science",
  "History",
  "Geography",
  "Civics & Government",
  "Economics",
  "Computer Science",
  "World Languages",
  "Arts & Music",
  "Health & Physical Education",
  "Reading & Study Skills"
] as const;

export type SchoolSubject = (typeof SCHOOL_SUBJECTS)[number];
export type SchoolUnit = { title: string; topics: readonly string[] };
export type SubjectLibraryEntry = { summary: string; units: readonly SchoolUnit[] };

export const SCHOOL_SUBJECT_LIBRARY: Record<SchoolSubject, SubjectLibraryEntry> = {
  "Math": {
    summary: "Numbers, equations, geometry and data",
    units: [
      { title: "Numbers & Pre-Algebra", topics: ["Fractions, Decimals & Percents","Ratios & Proportions","Negative Numbers","Exponents & Expressions"] },
      { title: "Algebra", topics: ["Linear Equations","Graphing & Slope","Systems of Equations","Quadratic Functions"] },
      { title: "Geometry & Trigonometry", topics: ["Angles & Triangles","Area & Volume","Geometric Proofs","Right-Triangle Trigonometry"] },
      { title: "Data & Probability", topics: ["Mean & Median","Graphing Data","Probability","Statistics & Sampling"] },
    ],
  },
  "English": {
    summary: "Reading, writing, grammar and literature",
    units: [
      { title: "Reading & Comprehension", topics: ["Main Idea & Theme","Context Clues","Making Inferences","Summarizing Text"] },
      { title: "Writing & Essays", topics: ["Paragraph Structure","Thesis Statements","Argumentative Essays","Using Evidence"] },
      { title: "Literature", topics: ["Character & Conflict","Poetry & Figurative Language","Literary Analysis","Rhetorical Devices"] },
      { title: "Grammar & Vocabulary", topics: ["Parts of Speech","Sentence Structure","Punctuation","Academic Vocabulary"] },
    ],
  },
  "Science": {
    summary: "Biology, chemistry, physics and Earth",
    units: [
      { title: "Biology", topics: ["Cell Structure & Mitosis","Genetics & Punnett Squares","Human Body Systems","Ecosystems"] },
      { title: "Chemistry", topics: ["Atoms & Elements","Periodic Table","Chemical Reactions","Balancing Equations"] },
      { title: "Physics", topics: ["Newton's Laws","Motion & Forces","Energy & Work","Waves & Electricity"] },
      { title: "Earth & Space", topics: ["Earth's Layers","Weather & Climate","Solar System","Earth's Changing Surface"] },
    ],
  },
  "History": {
    summary: "U.S., world history and primary sources",
    units: [
      { title: "U.S. History", topics: ["American Revolution","U.S. Constitution","Civil War & Reconstruction","Civil Rights Movement"] },
      { title: "World History", topics: ["Ancient Civilizations","Renaissance & Reformation","World War I","World War II"] },
      { title: "Modern History", topics: ["Industrial Revolution","Great Depression","Cold War","Globalization"] },
      { title: "Thinking Like a Historian", topics: ["Primary & Secondary Sources","Chronological Timelines","Cause & Effect","Using Historical Evidence"] },
    ],
  },
  "Geography": {
    summary: "Maps, places, climates and people",
    units: [
      { title: "Maps & Navigation", topics: ["Latitude & Longitude","Reading a Map","Scale & Distance","Time Zones"] },
      { title: "Physical Geography", topics: ["Landforms","Climate Zones","Rivers & Oceans","Natural Resources"] },
      { title: "Human Geography", topics: ["Population Patterns","Migration","Urbanization","Culture & Place"] },
      { title: "World Regions", topics: ["North America","Europe","Asia","Africa & South America"] },
    ],
  },
  "Civics & Government": {
    summary: "Rights, laws, elections and government",
    units: [
      { title: "Government Basics", topics: ["Three Branches","Checks & Balances","Federalism","Local Government"] },
      { title: "Rights & Responsibilities", topics: ["Bill of Rights","Freedom of Speech","Civic Participation","Citizenship"] },
      { title: "Elections & Democracy", topics: ["Voting Systems","How Laws Are Made","Public Policy","Understanding Media"] },
      { title: "Civics in Practice", topics: ["Community Issues","Reading Government Sources","Local Services","Civil Debate"] },
    ],
  },
  "Economics": {
    summary: "Money, markets and real-life decisions",
    units: [
      { title: "Economic Basics", topics: ["Scarcity & Choices","Supply & Demand","Opportunity Cost","Goods & Services"] },
      { title: "Money & Personal Finance", topics: ["Budgeting","Saving & Interest","Credit & Debt","Taxes"] },
      { title: "Businesses & Markets", topics: ["Entrepreneurship","Competition","Prices & Inflation","Jobs & Wages"] },
      { title: "Global Economics", topics: ["Imports & Exports","International Trade","Currencies","Economic Growth"] },
    ],
  },
  "Computer Science": {
    summary: "Coding, computing and digital skills",
    units: [
      { title: "Computing Basics", topics: ["Hardware & Software","Binary & Data","Operating Systems","Internet Basics"] },
      { title: "Coding Fundamentals", topics: ["Variables & Types","Conditionals","Loops","Functions"] },
      { title: "Web Development", topics: ["HTML Structure","CSS Layout","JavaScript Basics","Web Accessibility"] },
      { title: "Technology & Safety", topics: ["Algorithms","Debugging","Passwords & Account Security","Digital Citizenship"] },
    ],
  },
  "World Languages": {
    summary: "Spanish, French and everyday language",
    units: [
      { title: "Spanish Basics", topics: ["Greetings & Introductions","Common Verbs","Everyday Vocabulary","Simple Conversations"] },
      { title: "French Basics", topics: ["Greetings & Introductions","Common Verbs","Everyday Vocabulary","Simple Conversations"] },
      { title: "Language Skills", topics: ["Reading Practice","Listening Comprehension","Writing Sentences","Pronunciation"] },
      { title: "Culture & Communication", topics: ["Cultural Context","Asking Questions","Telling Time","Travel Conversations"] },
    ],
  },
  "Arts & Music": {
    summary: "Visual arts, music and creative skills",
    units: [
      { title: "Visual Art", topics: ["Color Theory","Drawing Basics","Perspective","Composition"] },
      { title: "Art History", topics: ["Art Movements","Interpreting Artwork","Artists & Context","Museum Analysis"] },
      { title: "Music Basics", topics: ["Rhythm & Meter","Melody & Harmony","Reading Music","Instrument Families"] },
      { title: "Creative Projects", topics: ["Planning a Design","Storyboarding","Reflecting on Feedback","Presenting Your Work"] },
    ],
  },
  "Health & Physical Education": {
    summary: "Wellbeing, movement and healthy choices",
    units: [
      { title: "Health Foundations", topics: ["Nutrition Basics","Sleep & Recovery","Personal Hygiene","Healthy Habits"] },
      { title: "Movement & Fitness", topics: ["Cardiovascular Exercise","Strength Training Basics","Stretching & Mobility","Exercise Safety"] },
      { title: "Mental Wellbeing", topics: ["Stress Management","Focus & Routines","Healthy Relationships","Asking for Help"] },
      { title: "Life & Safety", topics: ["First Aid Basics","Decision-Making Skills","Media & Health Claims","Safety Planning"] },
    ],
  },
  "Reading & Study Skills": {
    summary: "Comprehension, notes and better study habits",
    units: [
      { title: "Reading Strategies", topics: ["Active Reading","Summarizing Chapters","Reading Nonfiction","Finding Key Details"] },
      { title: "Study Smarter", topics: ["Active Recall","Spaced Repetition","Practice Questions","Error Review"] },
      { title: "Organization", topics: ["Cornell Notes","Study Plans","Managing Deadlines","Breaking Down Tasks"] },
      { title: "Research Skills", topics: ["Finding Reliable Sources","Fact vs. Opinion","Taking Research Notes","Citations & Plagiarism"] },
    ],
  },
};

export function unitsForPreview(subject: SchoolSubject): readonly SchoolUnit[] {
  return SCHOOL_SUBJECT_LIBRARY[subject].units;
}
