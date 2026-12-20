import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: "Mehtab Hussain — Software Developer",
  description:
    "Mehtab Hussain builds software that schools, shops and small businesses use every day: school management, POS systems, installment tracking, mobile apps and websites.",
  keywords: ["Mehtab Hussain", "Software Developer", "Full Stack Developer", "React", "Next.js", "Freelance developer", "Pakistan"],
  openGraph: {
    title: "Mehtab Hussain — Software Developer",
    description: "Open my projects like apps on a desktop.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#1d3630",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
