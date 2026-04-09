import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Providers } from "./providers";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: {
    default: "CryptoAnalytics — DeFi Made Simple",
    template: "%s | CryptoAnalytics",
  },
  description:
    "Track DeFi protocols, yields, and blockchains with plain-English explanations. The approachable alternative to DeFi Llama.",
  keywords: ["DeFi", "TVL", "yield farming", "crypto analytics", "blockchain"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-zinc-950 text-zinc-100 min-h-screen`}>
        <Providers>
          <Navbar />
          <main className="mx-auto max-w-screen-2xl px-4 py-6 sm:px-6">{children}</main>
          <footer className="mt-16 border-t border-zinc-800 py-8 text-center text-xs text-zinc-600">
            <p>Data from <a href="https://defillama.com" className="text-zinc-500 hover:text-zinc-400 underline" target="_blank" rel="noopener noreferrer">DeFi Llama</a>. Not financial advice.</p>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
