"use client";

interface FavoriteButtonProps {
  isFavorite: boolean;
  onToggle: () => void;
  className?: string;
}

export function FavoriteButton({
  isFavorite,
  onToggle,
  className = "",
}: FavoriteButtonProps) {
  return (
    <button
      type="button"
      aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
      aria-pressed={isFavorite}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        onToggle();
      }}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-full bg-surface/90 text-lg shadow-sm transition hover:scale-105 hover:bg-surface ${className}`}
    >
      <span className={isFavorite ? "text-rose-500" : "text-stone-400"}>
        {isFavorite ? "♥" : "♡"}
      </span>
    </button>
  );
}
