export const AVAILABLE_LEARNING_WORLDS = ["school-help"] as const;

export type AvailableLearningWorld =
  (typeof AVAILABLE_LEARNING_WORLDS)[number];

export function isLearningWorldAvailable(world?: string | null) {
  return AVAILABLE_LEARNING_WORLDS.includes(
    String(world || "") as AvailableLearningWorld
  );
}

export const LEARNING_WORLD_AVAILABILITY: Record<
  string,
  { available: boolean; label: string }
> = {
  "career-skills": { available: false, label: "Coming Soon" },
  "school-help": { available: true, label: "Live Preview" },
  "brain-development": { available: false, label: "Not in this launch" },
  "general-knowledge": { available: false, label: "Not in this launch" },
  "book-intelligence": { available: false, label: "Not in this launch" },
};
