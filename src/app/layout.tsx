import type { Metadata } from "next";
import { Playfair_Display, Lato, JetBrains_Mono } from "next/font/google";
import "./globals.css";

// Inisialisasi Font Playfair Display (Judul / Headings)
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

// Inisialisasi Font Lato (Body Text / Deskripsi)
const lato = Lato({
  weight: ["300", "400", "700"],
  subsets: ["latin"],
  variable: "--font-lato",
  display: "swap",
});

// Inisialisasi Font JetBrains Mono (Tech Stack / Badges)
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Abdullah Muhammad Muttaqim | Portfolio",
  description:
    "Aspiring Junior Software Developer focused on Web Application Development. Explore my projects, skills, and experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${lato.variable} ${jetbrains.variable} scroll-smooth`}
      data-scroll-behavior="smooth"
    >
      <body className="antialiased selection:bg-[#39FF88] selection:text-[#0B132B]">
        {children}
      </body>
    </html>
  );
}
