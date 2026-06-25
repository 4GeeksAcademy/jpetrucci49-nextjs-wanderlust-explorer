"use client";

import Link from "next/link";
import { experiences } from "@/data/experiences";
import { ExperienceGrid } from "@/components/ExperienceGrid";
import { useFavorites } from "@/context/FavoritesContext";

export default function FavoritesPage() {
  const { favorites, isFavorite, onToggleFavorite } = useFavorites();
  const favoriteExperiences = experiences.filter((experience) =>
    favorites.includes(experience.id),
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          Your favorites
        </h1>
        <p className="mt-3 text-foreground-muted">
          {favoriteExperiences.length === 0
            ? "You have not saved any experiences yet. Tap the heart on any card to add one."
            : `You have saved ${favoriteExperiences.length} experience${favoriteExperiences.length === 1 ? "" : "s"}.`}
        </p>
      </div>

      {favoriteExperiences.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-300 bg-surface px-6 py-16 text-center">
          <p className="text-foreground-muted">
            Start exploring and save the experiences you love.
          </p>
          <Link
            href="/experiences"
            className="mt-6 inline-flex rounded-full bg-teal-700 px-5 py-2.5 text-sm font-semibold text-on-dark transition hover:bg-teal-800"
          >
            Browse experiences
          </Link>
        </div>
      ) : (
        <ExperienceGrid
          experiences={favoriteExperiences}
          isFavorite={isFavorite}
          onToggleFavorite={onToggleFavorite}
          emptyMessage="No favorites yet."
        />
      )}
    </div>
  );
}
