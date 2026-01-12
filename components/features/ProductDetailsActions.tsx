"use client";

import { Product } from "@/types";

import { useFavorites } from "@/components/providers/FavoritesProvider";
import { Heart, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";

export function ProductDetailsActions({ product }: { product: Product }) {
    const { isFavorite, toggleFavorite } = useFavorites();
    const favorite = isFavorite(product.id);

    return (
        <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-border/50">
            <button
                className="flex-1 bg-primary text-primary-foreground h-14 rounded-2xl font-bold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25 flex items-center justify-center gap-2"
            >
                <ShoppingBag className="w-5 h-5" />
                Add to Cart
            </button>

            <button
                onClick={() => toggleFavorite(product.id)}
                className={cn(
                    "flex-1 h-14 rounded-2xl font-bold text-lg border transition-all flex items-center justify-center gap-2",
                    favorite
                        ? "bg-red-50 text-red-500 border-red-200 hover:bg-red-100 dark:bg-red-950/30 dark:border-red-900"
                        : "bg-background border-border text-foreground hover:bg-muted"
                )}
            >
                <Heart className={cn("w-5 h-5", favorite && "fill-current")} />
                {favorite ? "Saved to Favorites" : "Save to Favorites"}
            </button>
        </div>
    );
}
