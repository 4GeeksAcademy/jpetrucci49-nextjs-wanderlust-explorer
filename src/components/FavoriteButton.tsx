"use client";

import { useFavorites } from "@/context/FavoritesContext";

interface FavoriteButtonProps {
  experienceId: string;
  className?: string;
}

export function FavoriteButton({
  experienceId,
  className = "",
}: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorited = isFavorite(experienceId);

  return (
    <button
      type="button"
      aria-label={favorited ? "Remove from favorites" : "Add to favorites"}
      aria-pressed={favorited}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        toggleFavorite(experienceId);
      }}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-full bg-surface/90 text-lg shadow-sm transition hover:scale-105 hover:bg-surface ${className}`}
    >
      <span className={favorited ? "text-rose-500" : "text-stone-400"}>
        {favorited ? "♥" : "♡"}
      </span>
    </button>
  );
}
