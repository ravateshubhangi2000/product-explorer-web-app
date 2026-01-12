"use client";

import { Product } from "@/types";
import { formatPrice, cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { Star, Heart } from "lucide-react";
import { useFavorites } from "@/components/providers/FavoritesProvider";
import { motion } from "framer-motion";

export function ProductCard({ product }: { product: Product }) {
    const { isFavorite, toggleFavorite } = useFavorites();
    const favorite = isFavorite(product.id);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            layout
            whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)" }}
            transition={{ duration: 0.3 }}
            className="group relative bg-card rounded-2xl border border-border/50 overflow-hidden flex flex-col h-full shadow-sm hover:shadow-lg hover:border-primary/20"
        >
            {/* Image Container with Glassy feel */}
            <div className="relative aspect-[4/3] w-full bg-white p-6 flex items-center justify-center overflow-hidden">
                <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-contain transition-transform duration-500 group-hover:scale-110 mix-blend-multiply"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                {/* Overlay Gradient for depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                <button
                    onClick={(e) => {
                        e.preventDefault();
                        toggleFavorite(product.id);
                    }}
                    className={cn(
                        "absolute top-3 right-3 p-2.5 rounded-full shadow-sm transition-all duration-300 z-10 backdrop-blur-md",
                        favorite
                            ? "bg-red-500/10 text-red-500 hover:bg-red-500/20"
                            : "bg-white/70 text-gray-500 hover:bg-white hover:text-red-500 hover:scale-110"
                    )}
                    aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
                >
                    <Heart className={cn("w-5 h-5 transition-transform", favorite && "fill-current scale-110")} />
                </button>
            </div>

            {/* Content */}
            <Link href={`/products/${product.id}`} className="flex flex-col flex-grow p-5 pt-6">
                <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-primary bg-primary/10 px-2.5 py-1 rounded-full border border-primary/10">
                        {product.category}
                    </span>
                    <div className="flex items-center gap-1.5 bg-amber-500/10 px-2 py-0.5 rounded-full">
                        <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                        <span className="text-xs font-bold text-amber-700 dark:text-amber-500">{product.rating.rate}</span>
                        <span className="text-[10px] text-muted-foreground">({product.rating.count})</span>
                    </div>
                </div>

                <h3 className="font-bold text-foreground leading-snug mb-2 line-clamp-2 group-hover:text-primary transition-colors text-lg">
                    {product.title}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-4 leading-relaxed bg-clip-text">
                    {product.description}
                </p>

                <div className="mt-auto flex items-center justify-between pt-4 border-t border-border/50">
                    <span className="text-xl font-extrabold text-foreground tracking-tight">
                        {formatPrice(product.price)}
                    </span>
                    <div className="text-xs font-medium text-primary flex items-center gap-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all">
                        View Details
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="mt-0.5">
                            <path d="M2.5 6H9.5M9.5 6L6.5 3M9.5 6L6.5 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
}
