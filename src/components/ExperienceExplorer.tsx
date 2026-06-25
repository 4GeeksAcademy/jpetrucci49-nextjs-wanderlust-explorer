"use client";

import { experiences } from "@/data/experiences";
import { ExperienceGrid } from "@/components/ExperienceGrid";
import { FilterBar } from "@/components/FilterBar";
import { SearchBar } from "@/components/SearchBar";
import { useFavorites } from "@/context/FavoritesContext";
import { useFilters } from "@/hooks/useFilters";

export function ExperienceExplorer() {
  const { isFavorite, onToggleFavorite } = useFavorites();
  const {
    search,
    category,
    destination,
    filteredExperiences,
    updateParams,
    clearFilters,
    hasActiveFilters,
  } = useFilters(experiences);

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

      <div className="mb-8 space-y-5 rounded-2xl border border-stone-200 bg-surface p-4 shadow-sm sm:p-6">
        <SearchBar
          value={search}
          onChange={(value) => updateParams({ search: value })}
        />
        <FilterBar
          category={category}
          destination={destination}
          hasActiveFilters={hasActiveFilters}
          onCategoryChange={(value) => updateParams({ category: value })}
          onDestinationChange={(value) => updateParams({ destination: value })}
          onClearFilters={clearFilters}
        />
      </div>

      <p className="mb-6 text-sm text-foreground-muted">
        Showing {filteredExperiences.length} of {experiences.length}{" "}
        experiences
      </p>

      <ExperienceGrid
        experiences={filteredExperiences}
        isFavorite={isFavorite}
        onToggleFavorite={onToggleFavorite}
      />
    </div>
  );
}
