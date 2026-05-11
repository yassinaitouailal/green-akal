import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter, Caveat } from "next/font/google";
import "./globals.css";
import { I18nProvider } from "@/i18n/I18nProvider";
import SmoothScroll from "@/components/SmoothScroll";
import LoadingScreen from "@/components/LoadingScreen";
import Navbar from "@/components/Navbar";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
});

const sans = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
});

const script = Caveat({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-script",
});

export const metadata: Metadata = {
  title: "Green Akal — A slow Moroccan eco-experience near Agadir",
  description:
    "Green Akal is a 100% outdoor eco-tourism experience near Agadir: handcrafted tea, farm-grown meals and slow afternoons under the olive trees of the Souss valley.",
  metadataBase: new URL("https://www.greenakal.com"),
  openGraph: {
    title: "Green Akal — Moroccan eco-tourism near Agadir",
    description:
      "Slow days, farm-grown meals, mint tea and Moroccan hospitality under the olive trees.",
    images: [
      {
        url: "/image/507421370_122234044958212531_6409485022563943693_n.png",
        width: 1600,
        height: 900,
        alt: "Green Akal — the experience",
      },
    ],
  },
  icons: {
    icon: "/image/logo+green+akal.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#FBF8F1",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${script.variable}`}>
      <body className="font-sans bg-cream-50 text-ink-900 selection:bg-olive-600 selection:text-cream-50">
        <I18nProvider>
          <LoadingScreen />
          <SmoothScroll />
          <Navbar />
          <main>{children}</main>
        </I18nProvider>
      </body>
    </html>
  );
}
