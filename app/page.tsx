import { getProducts, getCategories } from "@/lib/api";
import { ProductDashboard } from "@/components/features/ProductDashboard";
import { Navbar } from "@/components/Navbar";

export default async function Home() {
  const [products, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ]);

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/20">
      <Navbar />
      <main className="container mx-auto px-4 py-12">
        <div className="mb-12 text-center space-y-4">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-br from-foreground to-muted-foreground relative inline-block">
            Explore Products
            <div className="absolute -top-8 -right-8 w-16 h-16 bg-primary/20 rounded-full blur-2xl animate-pulse" />
            <div className="absolute -bottom-8 -left-8 w-20 h-20 bg-accent/20 rounded-full blur-2xl animate-pulse delay-700" />
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Discover our curated collection of high-quality items, tailored to your premium lifestyle.
          </p>
        </div>
        <ProductDashboard initialProducts={products} categories={categories} />
      </main>
    </div>
  );
}
