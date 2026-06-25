import {
  experiences,
  type Experience,
  type ExperienceCategory,
} from "@/data/experiences";

export const EXPERIENCE_CATEGORIES: ExperienceCategory[] = [
  "Adventure",
  "Culture",
  "Food",
  "Wellness",
  "Nature",
];

export interface ExperienceFilters {
  search: string;
  category: string;
  destination: string;
}

export const destinations = [
  ...new Set(experiences.map((experience) => experience.destination)),
].sort((a, b) => a.localeCompare(b));

export function filterExperiences(
  items: Experience[],
  { search, category, destination }: ExperienceFilters,
): Experience[] {
  return items.filter((experience) => {
    const trimmedSearch = search.trim();

    if (trimmedSearch) {
      try {
        if (!new RegExp(trimmedSearch, "i").test(experience.title)) {
          return false;
        }
      } catch {
        return false;
      }
    }

    if (
      category &&
      experience.category.toLowerCase() !== category.toLowerCase()
    ) {
      return false;
    }

    if (destination) {
      try {
        if (!new RegExp(destination, "i").test(experience.destination)) {
          return false;
        }
      } catch {
        return false;
      }
    }

    return true;
  });
}
