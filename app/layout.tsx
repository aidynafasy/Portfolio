import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: {
        default: "Aidyn Arief — Blog & Portfolio",
        template: "%s | Aidyn Arief",
    },
    description: "Personal blog and portfolio.",
};

export default function RootLayout({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en">
            <body
                className={`${inter.className} flex min-h-screen flex-col bg-white text-neutral-900 antialiased dark:bg-neutral-950 dark:text-neutral-100`}
            >
                <Navbar />
                <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-12">
                    {children}
                </main>
                <Footer />
            </body>
        </html>
    );
}