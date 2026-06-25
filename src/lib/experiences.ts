import { experiences, type Experience } from "@/data/experiences";

export function getExperienceById(id: string): Experience | undefined {
  return experiences.find((experience) => experience.id === id);
}

export function getExperiencesByIds(ids: string[]): Experience[] {
  const idSet = new Set(ids);
  return experiences.filter((experience) => idSet.has(experience.id));
}
