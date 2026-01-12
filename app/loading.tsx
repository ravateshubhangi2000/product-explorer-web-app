export default function Loading() {
    return (
        <div className="container mx-auto px-4 py-24 animate-pulse space-y-12">
            {/* Header Skeleton */}
            <div className="space-y-6 text-center mb-16">
                <div className="h-16 bg-muted/20 rounded-3xl w-3/4 md:w-1/2 mx-auto"></div>
                <div className="h-6 bg-muted/20 rounded-full w-2/3 md:w-1/3 mx-auto"></div>
            </div>

            {/* Grid Skeleton */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[...Array(8)].map((_, i) => (
                    <div key={i} className="bg-card border border-border/50 rounded-2xl overflow-hidden h-96">
                        <div className="h-2/3 bg-muted/30 w-full" />
                        <div className="p-4 space-y-4">
                            <div className="h-6 bg-muted/30 rounded w-3/4" />
                            <div className="h-4 bg-muted/30 rounded w-full" />
                            <div className="h-8 bg-muted/30 rounded w-1/3 mt-4" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
