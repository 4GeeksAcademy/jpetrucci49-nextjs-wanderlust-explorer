import type { Experience } from "@/data/experiences";
import { ExperienceCard } from "@/components/ExperienceCard";

interface ExperienceGridProps {
  experiences: Experience[];
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (id: string) => void;
  emptyMessage?: string;
}

export function ExperienceGrid({
  experiences,
  isFavorite,
  onToggleFavorite,
  emptyMessage = "No results found",
}: ExperienceGridProps) {
  if (experiences.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-stone-300 bg-surface px-6 py-16 text-center">
        <p className="text-foreground-muted">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {experiences.map((experience) => (
        <ExperienceCard
          key={experience.id}
          experience={experience}
          isFavorite={isFavorite(experience.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}
