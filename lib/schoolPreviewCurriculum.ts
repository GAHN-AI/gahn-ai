/**
 * Example curriculum topics for the School Help frontend preview.
 * These are not aligned to an individual school, state, grade standard,
 * or a teacher's actual assignment. No AI or backend is connected.
 */
export const SCHOOL_SUBJECTS = ["Math", "English", "History", "Science"] as const;
export type SchoolSubject = (typeof SCHOOL_SUBJECTS)[number];
export type SchoolUnit = { title: string; topics: readonly string[] };

type GradeBand = "middle" | "high";
type SubjectCurriculum = Record<GradeBand, readonly SchoolUnit[]>;
const unit = (title: string, ...topics: string[]): SchoolUnit => ({ title, topics });

export const SCHOOL_PREVIEW_CURRICULUM: Record<SchoolSubject, SubjectCurriculum> = {
  Math: {
    middle: [
      unit("Numbers & Ratios", "Fractions and Decimals", "Ratios and Proportions", "Percents and Discounts", "Integers on the Number Line"),
      unit("Expressions & Equations", "Writing Algebraic Expressions", "One-Step Equations", "Two-Step Linear Equations", "Inequalities and Number Lines"),
      unit("Geometry", "Area and Perimeter", "Volume of Prisms", "Angles and Triangles", "Coordinate Plane"),
      unit("Data & Problem Solving", "Mean, Median and Mode", "Reading Graphs", "Probability of Simple Events", "Word Problems and Units"),
    ],
    high: [
      unit("Algebra Foundations", "Linear Equations", "Slope and Graphing Lines", "Systems of Equations", "Functions and Domain"),
      unit("Quadratics & Functions", "Factoring Quadratics", "Quadratic Functions", "Completing the Square", "Exponential Growth"),
      unit("Geometry & Proof", "Triangle Congruence", "Geometry Proofs", "Similarity and Scale", "Circles and Arcs"),
      unit("Advanced Math", "Right-Triangle Trigonometry", "Sine and Cosine", "Polynomial Operations", "Statistics and Data Models"),
    ],
  },
  English: {
    middle: [
      unit("Reading Comprehension", "Central Idea and Theme", "Summarizing a Passage", "Context Clues", "Making Text Inferences"),
      unit("Writing Clearly", "Paragraph Structure", "Writing a Strong Thesis", "Using Text Evidence", "Revising and Editing"),
      unit("Arguments & Evidence", "Claim, Reason and Evidence", "Argumentative Essay Structure", "Fact versus Opinion", "Counterclaims"),
      unit("Literature & Vocabulary", "Character Development", "Figurative Language", "Point of View", "Academic Vocabulary"),
    ],
    high: [
      unit("Reading & Literature", "Central Idea and Theme", "Character and Conflict", "Literary Analysis", "Comparing Two Texts"),
      unit("Argumentative Writing", "Argumentative Essay Structure", "Writing a Thesis Statement", "Evidence and Commentary", "Counterarguments"),
      unit("Rhetoric & Media", "Rhetorical Devices", "Ethos, Pathos and Logos", "Author's Purpose and Tone", "Evaluating Sources"),
      unit("Research & Language", "Research Questions", "Quoting and Citation", "Literary Analysis and Vocabulary", "Revising for Clarity"),
    ],
  },
  History: {
    middle: [
      unit("Using Historical Evidence", "Primary Source Analysis", "Secondary Sources", "Timelines and Chronology", "Cause and Effect in History"),
      unit("Early U.S. History", "American Colonies", "American Revolution", "Constitution and Bill of Rights", "Federalism"),
      unit("American Change", "Westward Expansion", "Civil War Causes", "Reconstruction", "Industrial Revolution"),
      unit("World History", "Ancient Civilizations", "Trade and Cultural Exchange", "World War I", "World War II"),
    ],
    high: [
      unit("Historical Thinking", "Primary Source Analysis", "Historical Context", "Bias and Reliability", "Evidence-Based Arguments"),
      unit("Founding the United States", "American Revolution", "The Constitution", "Federalism and the Branches", "Early Republic"),
      unit("Conflict & Reform", "Civil War and Reconstruction", "Abolition and Reform", "Industrial Revolution", "Progressive Era"),
      unit("Modern History", "World War I", "The Great Depression", "World War II", "Cold War and Civil Rights"),
    ],
  },
  Science: {
    middle: [
      unit("Cells & Living Things", "Cell Structure and Function", "Plant versus Animal Cells", "Cell Division Basics", "Organ Systems"),
      unit("Matter & Chemistry", "States of Matter", "Atoms and Elements", "Physical and Chemical Changes", "Simple Chemical Reactions"),
      unit("Motion & Energy", "Force and Motion", "Newton's Laws of Motion", "Energy Transfer", "Simple Machines"),
      unit("Earth & Ecosystems", "Food Webs", "Water Cycle", "Weather and Climate", "Earth's Changing Surface"),
    ],
    high: [
      unit("Biology", "Cell Structure and Mitosis", "DNA and Protein Synthesis", "Genetics and Punnett Squares", "Natural Selection"),
      unit("Chemistry", "Atomic Structure", "Periodic Trends", "Chemical Reactions and Balancing Equations", "Moles and Stoichiometry"),
      unit("Physics", "Newton's Laws of Motion", "Velocity and Acceleration", "Work and Energy", "Waves and Electricity"),
      unit("Scientific Investigation", "Hypotheses and Variables", "Reading Data Tables", "Designing an Experiment", "Evaluating Evidence"),
    ],
  },
};

export const SCHOOL_GRADES = [6, 7, 8, 9, 10, 11, 12] as const;

export function unitsForPreview(subject: SchoolSubject, grade: number): readonly SchoolUnit[] {
  return SCHOOL_PREVIEW_CURRICULUM[subject][grade <= 8 ? "middle" : "high"];
}
