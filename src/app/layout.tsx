import type { Metadata } from "next";
import "./globals.css";

// Tot de livegang niet indexeren. Zet SITE_INDEXABLE=true op productie.
const indexable = process.env.SITE_INDEXABLE === "true";

// Deelkaarten (WhatsApp, LinkedIn, X) hebben een absoluut adres voor de afbeelding nodig. SITE_URL wordt bij de build
// meegegeven; zonder SITE_URL valt Next terug op localhost en ziet een deelkaart geen afbeelding.
const siteUrl = process.env.SITE_URL;

// Kleurthema, bij de build gekozen (zie globals.css). Alles behalve "fitterforlife" is de FOW-demo.
const thema = process.env.THEMA === "fitterforlife" ? "fitterforlife" : "fow";

const titel = "FITTER. op de Werkvloer · Vitaliteitsprogramma voor werkgevers";
const beschrijving =
  "Meer energie, focus en veerkracht voor uw medewerkers. Een wetenschappelijk onderbouwd leefstijlprogramma met meetbare voortgang en gewoontes die blijven.";

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: titel,
  description: beschrijving,
  robots: indexable ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: { type: "website", siteName: "FITTER. op de Werkvloer", locale: "nl_NL", url: "/", title: titel, description: beschrijving },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="nl" data-thema={thema}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Unbounded:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
