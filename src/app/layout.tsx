import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { Inter, Inter_Tight } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const interTight = Inter_Tight({ subsets: ["latin"], variable: "--font-inter-tight", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://devshad0ow.github.io/Portfolio/"),
  title: "Alexis - Portfolio",
  description: "Portfolio d'Alexis - Développeur passionné spécialisé en développement web moderne (Next.js, React) et création de jeux vidéo. Découvrez mes projets, compétences et parcours dans l'univers IT et gaming.",
  keywords: "développeur full stack, game developer, Next.js, React, TypeScript, portfolio IT, développement web, jeux vidéo",
  authors: [{ name: "Alexis" }],
  openGraph: {
    title: "Alexis - Portfolio",
    description: "Portfolio d'Alexis - Développeur passionné spécialisé en développement web moderne et création de jeux vidéo",
    type: "website",
    locale: "fr_FR",
    images: [{ url: "/Portfolio/assets/images/ui/preview.webp" }],
  },
  twitter: { card: "summary_large_image" },
};

// Applique le thème avant le premier rendu (évite le flash clair/sombre)
const themeInit = `try{var m=localStorage.getItem("theme");if(m!=="light"&&m!=="dark"){m=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.mode=m}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${inter.variable} ${interTight.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
