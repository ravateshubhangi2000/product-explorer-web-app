'use client';

import { useEffect } from 'react';

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] space-y-6 container mx-auto px-4 text-center">
            <div className="bg-red-50 dark:bg-red-950/30 p-4 rounded-full">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-red-500"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" /><line x1="12" x2="12" y1="9" y2="13" /><line x1="12" x2="12.01" y1="17" y2="17" /></svg>
            </div>
            <div className="space-y-2">
                <h2 className="text-3xl font-bold text-foreground">Something went wrong!</h2>
                <p className="text-muted-foreground max-w-md mx-auto">
                    We encountered an error while loading the products. This might be due to a network issue or the API being unavailable.
                </p>
                {process.env.NODE_ENV === 'development' && (
                    <p className="text-xs text-red-500 font-mono mt-4 p-2 bg-red-100 dark:bg-red-950 rounded border border-red-200 dark:border-red-800">
                        {error.message}
                    </p>
                )}
            </div>
            <button
                onClick={() => reset()}
                className="px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-xl hover:opacity-90 transition-all shadow-lg shadow-primary/25"
            >
                Try again
            </button>
        </div>
    );
}
