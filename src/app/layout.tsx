import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { ReservationProvider } from "@/components/reservation/ReservationContext";
import { siteConfig } from "@/lib/data";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${siteConfig.name} | Luxury Hotel in ${siteConfig.location}`,
  description:
    "Experience world-class luxury on Ghana's Atlantic coast. Nyarko Sefa blends African elegance with refined hospitality — an iconic destination for discerning travellers.",
  keywords: [
    "luxury hotel Ghana",
    "Cape Coast resort",
    "African luxury hotel",
    "Nyarko Sefa",
    "Ghana hospitality",
    "destination wedding Ghana",
  ],
  openGraph: {
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description:
      "An iconic luxury destination where African elegance meets world-class hospitality.",
    type: "website",
    locale: "en_GH",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-sans">
        <ReservationProvider>{children}</ReservationProvider>
      </body>
    </html>
  );
}
