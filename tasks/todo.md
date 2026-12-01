# Kennisbank: uitvoeringsplan

> Uitvoering: Claude zelf (native), met een onafhankelijke feitencontrole per artikel en een eindreview.

**Doel:** de vier voedingsartikelen van fitteropdewerkvloer.nl als uitgebreide, aantoonbaar onderbouwde artikelen op de nieuwe site.

**Architectuur:** artikelen zijn TSX-bestanden in `src/kennisbank/artikelen/`, met getypeerde bronverwijzingen
(een verwijzing naar een onbekende bron is een typefout). Een register levert de lijst aan `/kennisbank` en
`/kennisbank/[slug]` (statisch). Een rooktest (`scripts/rooktest.mjs`) controleert een draaiende site van buitenaf,
lokaal en live.

**Stack:** Next.js 16 (app router, standalone), React, TypeScript; geen nieuwe afhankelijkheden.

**Ontwerp:** `docs/superpowers/specs/2026-12-01-kennisbank-design.md`

## Vaste eisen

- Je-vorm in de tekst, u-vorm in het kader "Voor werkgevers".
- Elke feitelijke bewering met bron; alleen bronnen uit het dossier in `docs/kennisbank-bronnen/<slug>.md`.
- Geen merknamen, geen winkellinks, geen trackingparameters (`utm_`, `gclid`, `gad_source`, `fbclid`) in links.
- 1.800 tot 2.500 woorden per artikel. Afzender "Redactie FITTER.", bijgewerkt 1 december 2026.
- Slugs: `waarom-eten-we-eigenlijk`, `waarom-we-blijven-snacken`, `stabiele-bloedsuiker`, `spiermassa-en-eiwitten`.
- Oude adressen `/kennisbank-voeding-1` t/m `-4` verwijzen permanent door, in die volgorde.
- Indexeren blijft afhankelijk van `SITE_INDEXABLE` (standaard uit).

## Waar het mis kan gaan (en welke test het afvangt)

1. Een bron in de lijst die nergens in de tekst wordt aangehaald (fout van het origineel) → rooktest: elke `#bron-n` heeft minstens één verwijzing.
2. Bronnummers niet oplopend in volgorde van eerste vermelding → rooktest: eerste vermeldingen zijn 1, 2, 3, ...
3. Onbekende slug → 404, geen lege pagina → rooktest.
4. Menulinks op een artikelpagina die naar een niet-bestaand anker op dezelfde pagina wijzen → rooktest: menulinks op subpagina's beginnen met `/`.
5. Mobiel: brede kaders of lange URL's in de bronnenlijst die de pagina laten schuiven → controle op 375 px (`scrollWidth <= innerWidth`).

---

### Taak 1: rooktest

**Bestanden:** nieuw `scripts/rooktest.mjs`; `package.json` (script `rooktest`).

- [x] `node scripts/rooktest.mjs <basis-url>` controleert:
  - `/kennisbank` geeft 200 en linkt naar alle vier slugs;
  - elke `/kennisbank/<slug>`: 200, `<title>` bevat de artikeltitel, robots-meta volgt `SITE_INDEXABLE`;
  - bronnen: elke verwijzing `#bron-n` heeft een anker `id="bron-n"`, elke bron wordt aangehaald, eerste vermeldingen oplopend;
  - geen trackingparameters in links; externe links met `https://`;
  - kaders "In het kort", "Wat we zeker weten", "Probeer deze week", "Voor werkgevers" aanwezig;
  - woordenaantal hoofdtekst 1.800 tot 2.500;
  - `/kennisbank/bestaat-niet` geeft 404;
  - `/kennisbank-voeding-1..4` geven 308 naar de juiste slug;
  - homepage linkt naar `/kennisbank`; `/robots.txt` volgt `SITE_INDEXABLE`.
- [x] Draai tegen de huidige site: faalt op de kennisbankcontroles.

### Taak 2: geraamte van de kennisbank

**Bestanden:** nieuw `src/kennisbank/{typen.ts,bronnen.tsx,onderdelen.tsx,register.ts}`, `src/components/{SiteKop.tsx,SiteVoet.tsx,Kennismaken.tsx}`,
`src/app/kennisbank/{layout.tsx,kennisbank.css,page.tsx,[slug]/page.tsx}`; wijzig `next.config.ts` (redirects), `src/app/page.tsx` (twee links `#kennisbank` → `/kennisbank`).

**Interfaces:**
- `type Bron = { auteurs: string; jaar: number | string; titel: string; uitgave: string; url: string }`
- `maakBronnen<K extends string>(bronnen: Record<K, Bron>): { Ref: (p: { id: K | K[] }) => JSX.Element; lijst: (Bron & { nr: number; sleutel: K })[] }`
  (nummering = volgorde van declareren; de schrijver declareert in volgorde van eerste vermelding)
- `type ArtikelMeta = { slug; reeks: "Voeding"; deel: 1|2|3|4; titel; beschrijving; intro; leestijd: number; bijgewerkt: "2026-12-01"; oudPad: string }`
- `type Artikel = { meta: ArtikelMeta; Inhoud: () => JSX.Element; bronnen: ReturnType<typeof maakBronnen>["lijst"] }`
- `artikelen: Artikel[]` (op `deel`), `vindArtikel(slug): Artikel | undefined`
- Onderdelen: `<InHetKort>`, `<ZekerOnzeker zeker={...} onzeker={...}>`, `<ProbeerDezeWeek>`, `<VoorWerkgevers>`.
- [x] Bouw, met artikel 1 als eerste echte inhoud (taak 3), en draai de rooktest lokaal.

### Taken 3–6: artikelen 1 t/m 4

Per artikel: schrijf `src/kennisbank/artikelen/<slug>.tsx` uit het dossier → zet het in het register →
humanizer-ronde op de tekst → onafhankelijke feitencontrole (frisse subagent vergelijkt elke bewering met dossier en bron) →
verwerk de bevindingen → rooktest groen → commit.

### Taak 7: afronding

- [x] Controle op mobiel (375 px) en desktop: geen horizontaal schuiven, kaders leesbaar.
- [x] Eindreview van de hele wijziging (frisse reviewer).
- [x] `npm run build` groen, commit, push; DeployLane bouwt automatisch; volledige deploylog lezen.
- [x] Rooktest tegen `https://web.fitter-fow-a693.apps.deploylane.dev`.
- [x] Reviewsectie hieronder invullen.

## Review

Uitgevoerd op 1 december 2026.

- **Bronnen:** per artikel een bronnendossier in `docs/kennisbank-bronnen/` (36 tot 72 geopende bronnen per dossier, gecontroleerd op intrekking).
  Alle DOI's in de artikelen zijn via Crossref/doi.org gecontroleerd op bestaan en titel.
- **Feitencontrole:** per artikel een onafhankelijke controle tegen de bron zelf (75 tot 105 beweringen per artikel). Gevonden en verwerkt:
  bloedsuiker 1 fout + 15 nuances, spieren 3 + 12, snacken 3 + 18, waarom eten 3 + 13. Daarnaast een foutieve rij in het spierdossier gemarkeerd.
- **Codereview:** geen bugs; zes verbeteringen verwerkt (JSON-LD escapen, strengere robots-check en entiteiten in de rooktest, unieke key,
  linkkleur in donker kader, contactblok op smalle schermen).
- **Rooktest:** groen lokaal (alle vier artikelen 1.800 tot 2.100 woorden, bronnen genummerd en allemaal aangehaald, 404, doorverwijzingen 308).
- **Mobiel:** op 360 en 375 px schuift geen enkele kennisbankpagina horizontaal; geen consolefouten.
- **Bewust niet gedaan:** sitemap (pas bij livegang, als het domein vastligt); auteursnamen (niet aangeleverd).
- **Les:** subagent-dossiers bevatten soms fouten (verkeerde populatie, overschatte zekerheid); de aparte feitencontrole tegen de bron ving
  er per artikel 1 tot 3 echte op. Die stap blijft nodig.
