import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost, Pinyon_Script } from "next/font/google";
import "./globals.css";

// Serif classique, dans l'esprit du logo « LALAMI »
const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-serif",
  display: "swap",
});

// Capitales espacées de « HAUTE JOAILLERIE »
const sans = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

// Touches calligraphiées
const script = Pinyon_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "Lalami Haute Joaillerie — Bijoux en or 18 carats à Casablanca",
    template: "%s | Lalami Haute Joaillerie",
  },
  description:
    "Lalami Haute Joaillerie, bijoutier joaillier en or 18 carats depuis 1981, Kissariat Al Haffari, Casablanca : bagues, colliers, bracelets, parures et montres. Commande en ligne et paiement à la livraison partout au Maroc.",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Lalami Haute Joaillerie",
  },
};

export const viewport: Viewport = {
  themeColor: "#2E2117",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${serif.variable} ${sans.variable} ${script.variable}`}>
      <body>{children}</body>
    </html>
  );
}
