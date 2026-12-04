import { SCHOOL_SUBJECTS, SCHOOL_SUBJECT_LIBRARY, type SchoolSubject, type SchoolUnit } from "@/lib/schoolPreviewCurriculum";

export type Grade = 6 | 7 | 8 | 9 | 10 | 11 | 12;
export const GRADES: Grade[] = [6, 7, 8, 9, 10, 11, 12];

export type SubjectCardData = {
  title: SchoolSubject;
  slug: string;
  summary: string;
  imageUrl: string;
};
export type CoursePreview = {
  slug: string;
  title: string;
  summary: string;
  imageUrl: string;
  units: readonly SchoolUnit[];
};

export function schoolSlug(value: string): string {
  return value.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-+$/g, "");
}

const image = (photo: string) => `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=1200&q=80`;
const photos: Record<SchoolSubject, string> = {
  Math: image("photo-1635070041078-e363dbe005cb"),
  English: image("photo-1455390582262-044cdead277a"),
  Science: image("photo-1532094349884-543bc11b234d"),
  History: image("photo-1461360370896-922624d12aa1"),
  Geography: image("photo-1526778548025-fa2f459cd5c1"),
  "Civics & Government": image("photo-1517245386807-bb43f82c33c4"),
  Economics: image("photo-1526304640581-d334cdbbf45e"),
  "Computer Science": image("photo-1516321318423-f06f85e504b3"),
  "World Languages": image("photo-1529156069898-49953e39b3ac"),
  "Arts & Music": image("photo-1512820790803-83ca734da794"),
  "Health & Physical Education": image("photo-1506784365847-bbad939e9335"),
  "Reading & Study Skills": image("photo-1434030216411-0b793f4b4173"),
};

export const SUBJECT_CARDS: SubjectCardData[] = SCHOOL_SUBJECTS.map(title => ({
  title,
  slug: schoolSlug(title),
  summary: SCHOOL_SUBJECT_LIBRARY[title].summary,
  imageUrl: photos[title],
}));

export function getSubject(slug: string): SubjectCardData | undefined {
  return SUBJECT_CARDS.find(item => item.slug === slug);
}
export function getGrade(slug: string): Grade | null {
  const number = Number(slug.replace(/^grade-/, ""));
  return GRADES.includes(number as Grade) && slug === `grade-${number}` ? number as Grade : null;
}

function unit(title: string, ...topics: string[]): SchoolUnit {
  return { title, topics };
}

/** Example units for high-school biology. Names and flow are illustrative;
 * actual state standards and teacher curriculum can differ.
 */
const highSchoolBiology: readonly SchoolUnit[] = [
  unit("Ecology and natural systems", "Ecosystems and biodiversity", "Energy flow in food webs", "Interactions between populations", "Environmental change"),
  unit("From cells to organisms", "Cell structures and functions", "Cell membranes and transport", "Cells, tissues, and organs", "Homeostasis"),
  unit("The cell cycle and differentiation", "Stages of the cell cycle", "Mitosis and cell division", "Specialized cells", "Cell division and growth"),
  unit("Energy and matter in biological systems", "Photosynthesis", "Cellular respiration", "Carbon cycling", "Matter and energy transfer"),
  unit("Gene expression and regulation", "DNA and RNA", "Protein synthesis", "Gene regulation", "Genetic variation"),
  unit("Inheritance and evolution", "Genetics and Punnett squares", "Natural selection", "Evidence for evolution", "Population genetics"),
];
const chemistry: readonly SchoolUnit[] = [
  unit("Atoms and the periodic table", "Atomic structure", "Elements and isotopes", "Periodic trends"),
  unit("Chemical bonds", "Ionic bonding", "Covalent bonding", "Molecular structure"),
  unit("Reactions and equations", "Types of chemical reactions", "Balancing chemical equations", "Conservation of mass"),
  unit("Matter and energy", "Moles and molar mass", "Solutions and concentration", "Energy in reactions"),
];
const physics: readonly SchoolUnit[] = [
  unit("Motion and forces", "Speed, velocity, and acceleration", "Motion graphs", "Newton's laws"),
  unit("Energy and momentum", "Kinetic and potential energy", "Work and power", "Conservation of momentum"),
  unit("Waves and sound", "Wave properties", "Sound and frequency", "Reflection and refraction"),
  unit("Electricity and magnetism", "Electric charge", "Circuits", "Magnetic fields"),
];
const scienceMiddle: readonly SchoolUnit[] = [
  unit("Cells and organisms", "Cells and their parts", "Life processes", "Body systems"),
  unit("Ecosystems", "Food chains and webs", "Habitats and populations", "Environmental change"),
  unit("Matter and reactions", "States of matter", "Physical and chemical changes", "Atoms and elements"),
  unit("Energy and motion", "Forces and motion", "Energy transfer", "Simple machines"),
];
const earthScience: readonly SchoolUnit[] = [
  unit("Earth systems", "Earth's layers", "Rocks and the rock cycle", "Plate tectonics"),
  unit("Weather and climate", "Weather patterns", "The water cycle", "Climate and data"),
  unit("Space", "Solar system", "Gravity and orbits", "Stars and galaxies"),
];
const algebra: readonly SchoolUnit[] = [
  unit("Expressions and equations", "Variables and expressions", "Linear equations", "Inequalities"),
  unit("Functions and graphs", "The coordinate plane", "Slope and intercept", "Function rules"),
  unit("Systems of equations", "Solving by graphing", "Substitution", "Elimination"),
  unit("Quadratics", "Factoring quadratics", "Graphing parabolas", "Quadratic formula"),
];
const geometry: readonly SchoolUnit[] = [
  unit("Geometry basics", "Points, lines, and planes", "Angles", "Transformations"),
  unit("Triangles and proofs", "Triangle congruence", "Similarity", "Geometric reasoning"),
  unit("Measurement", "Area and perimeter", "Surface area and volume", "Circles"),
  unit("Trigonometry basics", "Right triangles", "Sine, cosine, and tangent", "Applications"),
];
const precalculus: readonly SchoolUnit[] = [
  unit("Advanced functions", "Polynomial functions", "Rational functions", "Inverse functions"),
  unit("Exponents and logarithms", "Exponential growth", "Logarithms", "Solving exponential equations"),
  unit("Trigonometry", "Unit circle", "Trigonometric graphs", "Trigonometric identities"),
  unit("Sequences", "Arithmetic sequences", "Geometric sequences", "Series"),
];
const worldHistory: readonly SchoolUnit[] = [
  unit("Early societies", "Ancient civilizations", "Trade and culture", "Empires and governments"),
  unit("Change and exploration", "Renaissance and Reformation", "Age of Exploration", "Enlightenment"),
  unit("Global conflicts", "World War I", "World War II", "The Cold War"),
  unit("The modern world", "Decolonization", "Global trade", "Contemporary world challenges"),
];
const usHistory: readonly SchoolUnit[] = [
  unit("Foundations", "The American Revolution", "U.S. Constitution", "The early republic"),
  unit("Conflict and growth", "Westward expansion", "Civil War", "Reconstruction"),
  unit("Industry and reform", "Industrial Revolution", "Progressive Era", "The Great Depression"),
  unit("Modern United States", "World Wars", "Civil Rights Movement", "Recent U.S. history"),
];

const photoForUnit = (title: string, fallback: string) =>
  /biology|cells|ecology/i.test(title) ? photos.Science
    : /world|history|government/i.test(title) ? photos.History
    : /geometry|algebra|math|functions/i.test(title) ? photos.Math
    : fallback;

function course(title: string, summary: string, imageUrl: string, units: readonly SchoolUnit[]): CoursePreview {
  return { title, slug: schoolSlug(title), summary, imageUrl, units };
}

/** Courses are grade-relevant examples, NOT official grade-by-grade state standards. */
export function getCourses(subject: SubjectCardData, grade: Grade): CoursePreview[] {
  const highSchool = grade >= 9;
  if (subject.title === "Science") {
    const life = course("Life Science", "Cells, organisms, and ecosystems.", photos.Science, scienceMiddle.slice(0, 2));
    const physical = course("Physical Science", "Matter, energy, and motion.", photos.Science, scienceMiddle.slice(2));
    const earth = course("Earth & Space Science", "Earth, weather, and space.", photos.Geography, earthScience);
    const biology = course("High School Biology", "Ecology, cells, genetics, evolution and biological systems.", photos.Science, highSchoolBiology);
    const chem = course("Chemistry", "Atoms, reactions, chemical equations and matter.", photos.Science, chemistry);
    const phys = course("Physics", "Motion, forces, energy, waves and electricity.", photos.Science, physics);
    const environmental = course("Earth & Environmental Science", "Earth systems, climate and the environment.", photos.Geography, earthScience);
    if (grade === 6) return [life, earth];
    if (grade === 7) return [life, physical, earth];
    if (grade === 8) return [physical, life, earth];
    if (grade === 9) return [biology, environmental];
    if (grade === 10) return [biology, chem, environmental];
    if (grade === 11) return [physics, chem, biology];
    return [biology, chem, phys, environmental];
  }
  if (subject.title === "Math") {
    const pre = course("Numbers & Pre-Algebra", "Fractions, ratios, expressions and problem solving.", photos.Math, SCHOOL_SUBJECT_LIBRARY.Math.units.slice(0, 2));
    const midGeo = course("Geometry Basics", "Angles, shapes and measurements.", photos.Math, geometry.slice(0, 3));
    const data = course("Data & Probability", "Graphs, statistics and probability.", photos.Math, [SCHOOL_SUBJECT_LIBRARY.Math.units[3]]);
    const algebraOne = course("Algebra I", "Equations, functions and graphing.", photos.Math, algebra);
    const geo = course("Geometry", "Shapes, reasoning, measurement and proofs.", photos.Math, geometry);
    const algebraTwo = course("Algebra II", "Advanced equations, functions and patterns.", photos.Math, [...algebra.slice(2), ...precalculus.slice(0, 2)]);
    const preCalc = course("Precalculus & Trigonometry", "Functions, trigonometry and sequences.", photos.Math, precalculus);
    if (grade === 6) return [pre, midGeo, data];
    if (grade === 7) return [pre, data, midGeo];
    if (grade === 8) return [algebraOne, midGeo, data];
    if (grade === 9) return [algebraOne, geo];
    if (grade === 10) return [geo, algebraTwo, algebraOne];
    if (grade === 11) return [algebraTwo, preCalc, geo];
    return [preCalc, algebraTwo, data];
  }
  if (subject.title === "History") {
    const earlyUS = course("Early U.S. History", "Founding, expansion and change.", photos.History, usHistory.slice(0, 2));
    const worldCiv = course("World Civilizations", "Societies, trade, empires and change.", photos.History, worldHistory.slice(0, 2));
    const US = course("U.S. History", "From the founding of the nation to today.", photos.History, usHistory);
    const world = course("World History", "Major civilizations and world events.", photos.History, worldHistory);
    const research = course("Historical Research", "Sources, context, evidence and interpretation.", photos.History, [SCHOOL_SUBJECT_LIBRARY.History.units[3]]);
    if (grade === 6) return [worldCiv, research];
    if (grade === 7) return [worldCiv, earlyUS, research];
    if (grade === 8) return [earlyUS, US, research];
    if (grade === 9) return [world, research];
    if (grade === 10) return [world, US, research];
    if (grade === 11) return [US, world, research];
    return [US, world, research];
  }
  if (subject.title === "English") {
    return [
      course("Reading & Literature", "Interpret stories, nonfiction and poetry.", photos.English, [SCHOOL_SUBJECT_LIBRARY.English.units[0], SCHOOL_SUBJECT_LIBRARY.English.units[2]]),
      course(highSchool ? "Academic Writing & Essays" : "Writing & Essays", "Build paragraphs, arguments and supported writing.", photos.English, [SCHOOL_SUBJECT_LIBRARY.English.units[1]]),
      course("Grammar & Vocabulary", "Build precise reading and writing skills.", photos.English, [SCHOOL_SUBJECT_LIBRARY.English.units[3]]),
    ];
  }
  return SCHOOL_SUBJECT_LIBRARY[subject.title].units.map(u =>
    course(u.title, `Explore ${u.title.toLowerCase()} through focused lessons.`, photoForUnit(u.title, subject.imageUrl), [u])
  );
}
export function getCourse(subject: SubjectCardData, grade: Grade, slug: string): CoursePreview | undefined {
  return getCourses(subject, grade).find(c => c.slug === slug);
}
export function getUnit(courseData: CoursePreview, slug: string): SchoolUnit | undefined {
  return courseData.units.find(unitData => schoolSlug(unitData.title) === slug);
}
export function getLesson(unitData: SchoolUnit, slug: string): string | undefined {
  return unitData.topics.find(topic => schoolSlug(topic) === slug);
}
