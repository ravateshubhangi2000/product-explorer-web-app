"use client";

import { createContext, useContext, useEffect, useState } from "react";

interface FavoritesContextType {
    favorites: number[]; // Store IDs
    toggleFavorite: (id: number) => void;
    isFavorite: (id: number) => boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
    const [favorites, setFavorites] = useState<number[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        try {
            const saved = localStorage.getItem("favorites");
            if (saved) {
                setFavorites(JSON.parse(saved));
            }
        } catch (e) {
            console.error("Failed to parse favorites", e);
        }
        setIsLoaded(true);
    }, []);

    const toggleFavorite = (id: number) => {
        setFavorites((prev) => {
            let newFavs;
            if (prev.includes(id)) {
                newFavs = prev.filter((fid) => fid !== id);
            } else {
                newFavs = [...prev, id];
            }
            localStorage.setItem("favorites", JSON.stringify(newFavs));
            return newFavs;
        });
    };

    const isFavorite = (id: number) => favorites.includes(id);

    // Return provider even if not loaded, but favorites will be empty initially.
    // This causes hydration mismatch if we render based on favorites on first render.
    // We should client-side only using dynamic imports or useEffect checks in components.
    // But for the provider state, it's fine.

    return (
        <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
            {children}
        </FavoritesContext.Provider>
    );
}

export function useFavorites() {
    const context = useContext(FavoritesContext);
    if (!context) throw new Error("useFavorites must be used within FavoritesProvider");
    return context;
}
