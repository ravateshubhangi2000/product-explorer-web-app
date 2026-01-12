"use client";

import { useMemo, useState } from "react";
import { Product } from "@/types";
import { ProductCard } from "@/components/ProductCard";
import { Check, Search, Filter, Heart } from "lucide-react";
import { useFavorites } from "@/components/providers/FavoritesProvider";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export function ProductDashboard({ initialProducts, categories }: { initialProducts: Product[], categories: string[] }) {
    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
    const { favorites } = useFavorites();

    const filteredProducts = useMemo(() => {
        return initialProducts.filter(p => {
            const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());
            const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
            const matchesFavorite = !showFavoritesOnly || favorites.includes(p.id);
            return matchesSearch && matchesCategory && matchesFavorite;
        });
    }, [initialProducts, search, selectedCategory, showFavoritesOnly, favorites]);

    return (
        <div className="space-y-8">
            {/* Controls Header */}
            <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-card/70 p-4 rounded-2xl border border-border shadow-sm sticky top-[4.5rem] z-40 backdrop-blur-xl transition-all duration-300">
                <div className="relative w-full md:w-96 group">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors">
                        <Search className="w-4 h-4" />
                    </div>
                    <input
                        type="text"
                        placeholder="Search products..."
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-muted-foreground/60"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <div className="flex items-center gap-3 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
                    <div className="relative min-w-[160px]">
                        <select
                            className="w-full appearance-none pl-4 pr-10 py-2.5 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none cursor-pointer hover:bg-muted/50 transition-colors text-sm"
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                        >
                            <option value="All">All Categories</option>
                            {categories.map(c => <option key={c} value={c} className="capitalize">{c}</option>)}
                        </select>
                        <Filter className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4 pointer-events-none" />
                    </div>

                    <button
                        onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
                        className={cn(
                            "flex items-center gap-2 px-5 py-2.5 rounded-xl border transition-all duration-300 font-medium text-sm whitespace-nowrap",
                            showFavoritesOnly
                                ? "bg-gradient-to-r from-red-500 to-pink-500 text-white border-transparent shadow-lg shadow-red-500/25 scale-105"
                                : "bg-background border-border hover:bg-muted text-muted-foreground hover:text-foreground hover:border-primary/30"
                        )}
                    >
                        <Heart className={cn("w-4 h-4", showFavoritesOnly && "fill-current")} />
                        <span>Favorites</span>
                        {showFavoritesOnly && <span className="ml-1 bg-white/20 px-1.5 rounded-md text-xs">{favorites.length}</span>}
                    </button>
                </div>
            </div>

            {/* Grid */}
            {filteredProducts.length === 0 ? (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-20 bg-muted/20 rounded-3xl border border-dashed border-border"
                >
                    <div className="bg-background w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                        <Search className="w-10 h-10 text-muted-foreground/50" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">No products found</h3>
                    <p className="text-muted-foreground max-w-sm mx-auto">
                        We couldn't find any products matching your filters. Try adjusting your search query or categories.
                    </p>
                    {showFavoritesOnly && (
                        <button
                            onClick={() => setShowFavoritesOnly(false)}
                            className="mt-6 text-primary hover:underline font-medium"
                        >
                            View all products
                        </button>
                    )}
                </motion.div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-20">
                    <AnimatePresence mode="popLayout">
                        {filteredProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </AnimatePresence>
                </div>
            )}
        </div>
    );
}
