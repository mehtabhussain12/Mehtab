import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const display = Space_Grotesk({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-display", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: "Mehtab Hussain — Software Developer",
  description:
    "Mehtab Hussain builds software that schools, shops and small businesses use every day: school management, POS systems, installment tracking, mobile apps and websites.",
  keywords: ["Mehtab Hussain", "Software Developer", "Full Stack Developer", "React", "Next.js", "Freelance developer", "Pakistan"],
  openGraph: {
    title: "Mehtab Hussain — Software Developer",
    description: "School ERPs, POS systems, installment software and mobile apps, built and shipped.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable} ${display.variable}`}>
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
