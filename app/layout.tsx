import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { FavoritesProvider } from "@/components/providers/FavoritesProvider";

const fontSans = Outfit({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Product Explorer | Premium Dashboard",
  description: "A premium product exploration dashboard built with Next.js, Tailwind, and TypeScript.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={fontSans.variable}>
      <body className="antialiased min-h-screen bg-background text-foreground overflow-x-hidden">
        <FavoritesProvider>
          {children}
        </FavoritesProvider>
      </body>
    </html>
  );
}
