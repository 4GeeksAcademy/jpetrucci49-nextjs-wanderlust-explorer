"use client";

import { FavoriteButton } from "@/components/FavoriteButton";
import type { FavoritesHandlers } from "@/types/favorites";

interface ExperienceFavoriteToggleProps
  extends Pick<FavoritesHandlers, "isFavorite" | "onToggleFavorite"> {
  experienceId: string;
}

export function ExperienceFavoriteToggle({
  experienceId,
  isFavorite,
  onToggleFavorite,
}: ExperienceFavoriteToggleProps) {
  return (
    <FavoriteButton
      isFavorite={isFavorite(experienceId)}
      onToggle={() => onToggleFavorite(experienceId)}
    />
  );
}
