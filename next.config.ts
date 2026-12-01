import type { NextConfig } from "next";

// Adressen van de kennisbank op de oude site (GoHighLevel), zodat links en zoekresultaten blijven werken na de domeinoverstap.
const oudeKennisbank: [string, string][] = [
  ["/kennisbank-voeding-1", "/kennisbank/waarom-eten-we-eigenlijk"],
  ["/kennisbank-voeding-2", "/kennisbank/waarom-we-blijven-snacken"],
  ["/kennisbank-voeding-3", "/kennisbank/stabiele-bloedsuiker"],
  ["/kennisbank-voeding-4", "/kennisbank/spiermassa-en-eiwitten"],
];

const nextConfig: NextConfig = {
  output: "standalone",
  async redirects() {
    return oudeKennisbank.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
};

export default nextConfig;
