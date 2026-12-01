import type { Metadata } from "next";
import "./globals.css";

// Tot de livegang niet indexeren. Zet SITE_INDEXABLE=true op productie.
const indexable = process.env.SITE_INDEXABLE === "true";

export const metadata: Metadata = {
  title: "FITTER. op de Werkvloer · Vitaliteitsprogramma voor werkgevers",
  description:
    "Meer energie, focus en veerkracht voor uw medewerkers. Een wetenschappelijk onderbouwd leefstijlprogramma met meetbare voortgang en gewoontes die blijven.",
  robots: indexable ? { index: true, follow: true } : { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="nl">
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
