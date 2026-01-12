import Link from "next/link";

export function Navbar() {
    return (
        <nav className="border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 transition-all duration-300">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link
                    href="/"
                    className="font-bold text-2xl tracking-tight hover:opacity-80 transition-opacity bg-gradient-to-r from-indigo-500 to-pink-500 bg-clip-text text-transparent"
                >
                    Product<span className="text-foreground">Explorer</span>
                </Link>
                <div className="text-sm font-medium text-muted-foreground hidden sm:block">
                    Use "Explorer" to find the best deals.
                </div>
            </div>
        </nav>
    );
}
