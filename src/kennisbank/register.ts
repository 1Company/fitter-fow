import type { Artikel } from "./typen";
import { waaromEtenWeEigenlijk } from "./artikelen/waarom-eten-we-eigenlijk";
import { waaromWeBlijvenSnacken } from "./artikelen/waarom-we-blijven-snacken";
import { stabieleBloedsuiker } from "./artikelen/stabiele-bloedsuiker";
import { spiermassaEnEiwitten } from "./artikelen/spiermassa-en-eiwitten";

// Volgorde = volgorde in de reeks.
export const artikelen: Artikel[] = [waaromEtenWeEigenlijk, waaromWeBlijvenSnacken, stabieleBloedsuiker, spiermassaEnEiwitten];

export function vindArtikel(slug: string): Artikel | undefined {
  return artikelen.find((a) => a.meta.slug === slug);
}

export function datumNl(iso: string): string {
  return new Date(iso).toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Amsterdam" });
}
