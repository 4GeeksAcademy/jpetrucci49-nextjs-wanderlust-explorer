"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { Experience } from "@/data/experiences";
import { filterExperiences } from "@/lib/experience-filters";

export function useFilters(allExperiences: Experience[]) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  const search = searchParams.get("search") ?? "";
  const category = searchParams.get("category") ?? "";
  const destination = searchParams.get("destination") ?? "";

  const [filteredExperiences, setFilteredExperiences] =
    useState<Experience[]>(allExperiences);

  useEffect(() => {
    setFilteredExperiences(
      filterExperiences(allExperiences, { search, category, destination }),
    );
  }, [allExperiences, search, category, destination]);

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

  const clearFilters = useCallback(() => {
    updateParams({ search: "", category: "", destination: "" });
  }, [updateParams]);

  const hasActiveFilters = Boolean(
    search.trim() || category || destination,
  );

  return {
    search,
    category,
    destination,
    filteredExperiences,
    updateParams,
    clearFilters,
    hasActiveFilters,
  };
}
