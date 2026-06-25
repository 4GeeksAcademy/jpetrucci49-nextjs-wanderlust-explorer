export interface FavoritesHandlers {
  favorites: string[];
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (id: string) => void;
}
