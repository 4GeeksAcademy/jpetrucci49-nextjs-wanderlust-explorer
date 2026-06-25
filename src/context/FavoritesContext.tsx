"use client";

import { createContext, useContext, type ReactNode } from "react";
import { useFavoritesState } from "@/hooks/useFavoritesState";
import type { FavoritesHandlers } from "@/types/favorites";

const FavoritesContext = createContext<FavoritesHandlers | null>(null);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const { favorites, toggleFavorite, isFavorite } = useFavoritesState();

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        isFavorite,
        onToggleFavorite: toggleFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites(): FavoritesHandlers {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error("useFavorites must be used within a FavoritesProvider");
  }

  return context;
}
