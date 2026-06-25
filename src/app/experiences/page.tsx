import { experiences } from "@/data/experiences";
import { ExperienceGrid } from "@/components/ExperienceGrid";

export default function ExperiencesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          Experience Explorer
        </h1>
        <p className="mt-3 text-foreground-muted">
          Browse all {experiences.length} curated experiences and save your
          favorites as you go.
        </p>
      </div>

      <ExperienceGrid experiences={experiences} />
    </div>
  );
}
