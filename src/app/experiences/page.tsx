import { Suspense } from "react";
import { ExperienceExplorer } from "@/components/ExperienceExplorer";

function ExplorerFallback() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          Experience Explorer
        </h1>
        <p className="mt-3 text-foreground-muted">Loading experiences...</p>
      </div>
    </div>
  );
}

export default function ExperiencesPage() {
  return (
    <Suspense fallback={<ExplorerFallback />}>
      <ExperienceExplorer />
    </Suspense>
  );
}
