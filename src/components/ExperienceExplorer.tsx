"use client";

import { useCallback, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { experiences } from "@/data/experiences";
import { ExperienceGrid } from "@/components/ExperienceGrid";
import {
  destinations,
  EXPERIENCE_CATEGORIES,
  filterExperiences,
} from "@/lib/experience-filters";

export function ExperienceExplorer() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  const search = searchParams.get("search") ?? "";
  const category = searchParams.get("category") ?? "";
  const destination = searchParams.get("destination") ?? "";

  const updateParams = useCallback(
    (updates: { search?: string; category?: string; destination?: string }) => {
      const params = new URLSearchParams(searchParams.toString());

      for (const [key, value] of Object.entries(updates)) {
        if (value) {
          params.set(key, value);
        } else {
          params.delete(key);
        }
      }

      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, {
        scroll: false,
      });
    },
    [pathname, router, searchParams],
  );

  const filteredExperiences = useMemo(
    () => filterExperiences(experiences, { search, category, destination }),
    [search, category, destination],
  );

  const hasActiveFilters = Boolean(
    search.trim() || category || destination,
  );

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
        <div>
          <label
            htmlFor="experience-search"
            className="mb-2 block text-sm font-medium text-foreground"
          >
            Search by title
          </label>
          <input
            id="experience-search"
            type="search"
            value={search}
            onChange={(event) =>
              updateParams({ search: event.target.value })
            }
            placeholder="e.g. sailing, food tour, glacier..."
            className="w-full rounded-xl border border-stone-300 bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-foreground-subtle focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
          />
        </div>

        <div>
          <p className="mb-2 text-sm font-medium text-foreground">Category</p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => updateParams({ category: "" })}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                !category
                  ? "bg-teal-700 text-on-dark"
                  : "bg-surface-muted text-foreground-muted hover:bg-stone-200 hover:text-foreground"
              }`}
            >
              All
            </button>
            {EXPERIENCE_CATEGORIES.map((item) => {
              const isActive =
                category.toLowerCase() === item.toLowerCase();

              return (
                <button
                  key={item}
                  type="button"
                  onClick={() =>
                    updateParams({
                      category: isActive ? "" : item.toLowerCase(),
                    })
                  }
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-teal-700 text-on-dark"
                      : "bg-surface-muted text-foreground-muted hover:bg-stone-200 hover:text-foreground"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="w-full sm:max-w-xs">
            <label
              htmlFor="experience-destination"
              className="mb-2 block text-sm font-medium text-foreground"
            >
              Destination
            </label>
            <select
              id="experience-destination"
              value={destination}
              onChange={(event) =>
                updateParams({ destination: event.target.value })
              }
              className="w-full rounded-xl border border-stone-300 bg-background px-4 py-2.5 text-sm text-foreground focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
            >
              <option value="">All destinations</option>
              {destinations.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {hasActiveFilters ? (
            <button
              type="button"
              onClick={() =>
                updateParams({ search: "", category: "", destination: "" })
              }
              className="text-sm font-medium text-teal-700 transition-colors hover:text-teal-800"
            >
              Clear filters
            </button>
          ) : null}
        </div>
      </div>

      <p className="mb-6 text-sm text-foreground-muted">
        Showing {filteredExperiences.length} of {experiences.length}{" "}
        experiences
      </p>

      <ExperienceGrid
        experiences={filteredExperiences}
        emptyMessage="No experiences match your search and filters."
      />
    </div>
  );
}
