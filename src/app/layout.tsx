import type { Metadata, Viewport } from "next";
import { Inter, Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./(components)/Navbar";
import SmoothScroll from "./(components)/SmoothScroll";
import ScrollProgress from "./(components)/ScrollProgress";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: "Mehtab Hussain — Software Developer",
  description:
    "Mehtab Hussain builds real software products — school ERPs, POS systems, CRMs and 3D browser games — using modern web tech and an AI-assisted workflow.",
  keywords: [
    "Mehtab Hussain",
    "Software Developer",
    "Full Stack Developer",
    "React",
    "Next.js",
    "Three.js",
    "AI-assisted development",
    "Pakistan",
  ],
  openGraph: {
    title: "Mehtab Hussain — Software Developer",
    description: "Real products, shipped fast with AI as a co-pilot.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0c0e",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} ${mono.variable}`}>
      <body className={`${inter.className} antialiased`}>
        <SmoothScroll />
        <ScrollProgress />
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
