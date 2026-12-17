import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Fatih Muhammad Ridwansyah — Digital Marketing & AI System Builder",
  description:
    "Portfolio of Fatih Muhammad Ridwansyah. Bridging data-driven digital marketing, Meta Ads, and AI-assisted web & LMS development.",
  keywords: [
    "Fatih Muhammad Ridwansyah",
    "Digital Marketing",
    "Meta Ads",
    "Web Development",
    "AI System Builder",
    "AsaBisa Learning Center",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased selection:bg-cyan-500/30 selection:text-cyan-200">
        {children}
      </body>
    </html>
  );
}
