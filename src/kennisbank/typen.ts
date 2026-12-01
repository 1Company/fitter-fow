import type { ReactElement } from "react";

export type Bron = {
  auteurs: string;
  jaar: number | string;
  titel: string;
  /** Tijdschrift met jaargang en pagina's, of de uitgevende organisatie. */
  uitgave: string;
  url: string;
};

export type GenummerdeBron = Bron & { nr: number; sleutel: string };

export type ArtikelMeta = {
  slug: string;
  reeks: "Voeding";
  deel: 1 | 2 | 3 | 4;
  titel: string;
  /** Voor zoekmachines en de kaart op het overzicht; ongeveer 150 tekens. */
  beschrijving: string;
  intro: string;
  /** Minuten; de rooktest bewaakt dat dit bij het aantal woorden past. */
  leestijd: number;
  bijgewerkt: string;
};

export type Artikel = {
  meta: ArtikelMeta;
  bronnen: GenummerdeBron[];
  Inhoud: () => ReactElement;
};
