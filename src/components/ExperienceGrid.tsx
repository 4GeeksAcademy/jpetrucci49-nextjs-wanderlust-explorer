import type { Experience } from "@/data/experiences";
import { ExperienceCard } from "@/components/ExperienceCard";

interface ExperienceGridProps {
  experiences: Experience[];
  emptyMessage?: string;
}

export function ExperienceGrid({
  experiences,
  emptyMessage = "No experiences found.",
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
        <ExperienceCard key={experience.id} experience={experience} />
      ))}
    </div>
  );
}
