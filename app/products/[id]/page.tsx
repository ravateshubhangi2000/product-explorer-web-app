import { getProduct } from "@/lib/api";
import { Navbar } from "@/components/Navbar";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Star } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { ProductDetailsActions } from "@/components/features/ProductDetailsActions";

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const product = await getProduct(id);

    return (
        <div className="min-h-screen bg-background font-sans">
            <Navbar />
            <main className="container mx-auto px-4 py-8">
                <Link
                    href="/"
                    className="group inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8 text-sm font-medium"
                >
                    <div className="bg-muted group-hover:bg-primary/10 p-2 rounded-full transition-colors">
                        <ArrowLeft className="w-4 h-4" />
                    </div>
                    Back to Products
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
                    {/* Image Section */}
                    <div className="relative aspect-square w-full bg-white rounded-3xl p-10 flex items-center justify-center border border-border/50 shadow-sm overflow-hidden group">
                        <Image
                            src={product.image}
                            alt={product.title}
                            fill
                            className="object-contain transition-transform duration-700 hover:scale-110"
                            priority
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                    </div>

                    {/* Details Section */}
                    <div className="space-y-8 py-4">
                        <div className="space-y-4">
                            <h1 className="text-3xl md:text-5xl font-extrabold text-foreground leading-tight tracking-tight">
                                {product.title}
                            </h1>
                            <div className="flex flex-wrap items-center gap-4">
                                <span className="text-xs font-bold uppercase tracking-widest text-primary bg-primary/10 px-3 py-1.5 rounded-full border border-primary/10">
                                    {product.category}
                                </span>
                                <div className="flex items-center gap-1.5 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/10">
                                    <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                                    <span className="text-sm font-bold text-amber-700 dark:text-amber-500">{product.rating.rate}</span>
                                    <span className="text-xs font-medium text-muted-foreground">({product.rating.count} reviews)</span>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6 border-t border-dashed border-border py-6">
                            <div className="text-5xl font-extrabold text-foreground tracking-tighter">
                                {formatPrice(product.price)}
                            </div>
                            <p className="text-lg text-muted-foreground leading-relaxed text-balance">
                                {product.description}
                            </p>
                        </div>

                        <ProductDetailsActions product={product} />
                    </div>
                </div>
            </main>
        </div>
    );
}
