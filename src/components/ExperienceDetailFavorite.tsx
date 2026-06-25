"use client";

import { ExperienceFavoriteToggle } from "@/components/ExperienceFavoriteToggle";
import { useFavorites } from "@/context/FavoritesContext";

interface ExperienceDetailFavoriteProps {
  experienceId: string;
}

export function ExperienceDetailFavorite({
  experienceId,
}: ExperienceDetailFavoriteProps) {
  const { isFavorite, onToggleFavorite } = useFavorites();

  return (
    <ExperienceFavoriteToggle
      experienceId={experienceId}
      isFavorite={isFavorite}
      onToggleFavorite={onToggleFavorite}
    />
  );
}
