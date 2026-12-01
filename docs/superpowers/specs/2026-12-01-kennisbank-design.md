# Kennisbank: ontwerp

Datum: 1 december 2026. Status: ter goedkeuring.

## Waarom

De huidige site (fitteropdewerkvloer.nl, GoHighLevel) heeft een kennisbank met vier artikelen in de reeks Voeding.
Bij de overstap naar de nieuwe site gaan ze mee, maar niet als kopie: uitgebreider en inhoudelijk duidelijk sterker.
Ze moeten het vertrouwen van werkgevers in FITTER. vergroten en voor deelnemers echt bruikbaar zijn.

De originelen hebben aanwijsbare zwaktes: grote claims zonder bron, een vezelnorm die binnen één artikel
twee keer anders is, cijfers over spierverlies zonder herkomst, een bronnenlijst die niet op de tekst aansluit,
merknamen met winkellinks vol advertentietracking, en links met `utm_source=chatgpt.com`.

## Doelen

- Vier artikelen, zelfde onderwerpen en volgorde als het origineel, elk 1.800 tot 2.500 woorden.
- Elke feitelijke bewering heeft een genummerde bron die naar het onderzoek zelf linkt.
  Nederlandse cijfers en normen komen van Gezondheidsraad, Voedingscentrum, RIVM of CBS.
- Eerlijk over zekerheid: per artikel wat vaststaat en wat niet.
- Lezer: de medewerker, in je-vorm. Per artikel een kader "Voor werkgevers" in u-vorm (keuze Arnold).
- Eigen pagina's in de huisstijl van de homepage, met eigen titel en beschrijving per artikel.
- De oude adressen verwijzen na de domeinoverstap door naar de nieuwe.

## Niet-doelen

- Nieuwe onderwerpen buiten deze vier (kan later, de opzet laat dat toe).
- Een CMS, zoekfunctie, reacties of nieuwsbrief.
- Persoonlijk medisch advies.

## Wat het tot een mislukking maakt, ook als het technisch werkt

- Een cijfer of bron die niet klopt, of een claim zonder bron.
- Hype: bloedsuikerpieken als verklaring voor alles, "voedselverslaving" als vaststaand feit.
- Merknamen, winkellinks of iets dat naar reclame ruikt.
- Tekst die leest als AI-tekst.
- Auteursnamen of titels die niet zijn aangeleverd of niet te controleren zijn.

## Aanpak (overwogen)

| | Aanpak | Voordeel | Nadeel |
|---|---|---|---|
| **A (gekozen)** | Elk artikel als TSX-bestand in de repo, met kleine bouwstenen (bronverwijzing, kaders) | Geen nieuwe afhankelijkheden; past op de bestaande opzet; de build faalt als een bronverwijzing niet bestaat | Tekst wijzigen gaat via de repo |
| B | Markdown/MDX-bestanden met een MDX-pakket | Tekst iets prettiger te bewerken | Extra afhankelijkheid en buildconfiguratie onder Turbopack, voor vier artikelen |
| C | Headless CMS | De klant kan zelf schrijven | Veel meer werk, kosten en beheer; nu niet gevraagd |

## Opbouw van een artikel

1. Reeks en deel ("Voeding · deel 2 van 4"), titel, korte intro, leestijd, datum "bijgewerkt".
2. Kader **In het kort**: drie tot vijf kernpunten.
3. Hoofdtekst met tussenkoppen en genummerde bronverwijzingen.
4. Kader **Wat we zeker weten, en wat niet**.
5. **Probeer deze week**: één kleine stap, met twee alternatieven (sluit aan op "elke week één kleine stap").
6. Kader **Voor werkgevers** (u-vorm): wat een organisatie kan doen, met bewijs waar dat er is.
7. Vorige/volgende in de reeks, daarna het bestaande blok "Kennismaken?".
8. Bronnenlijst met links, en een korte zin dat dit geen persoonlijk medisch advies is.

## Pagina's en techniek

- `/kennisbank`: overzicht met de reeks Voeding.
- `/kennisbank/[slug]`: statisch gegenereerd; eigen `title`, `description` en JSON-LD `Article` per artikel.
  Slugs: `waarom-eten-we-eigenlijk`, `waarom-we-blijven-snacken`, `stabiele-bloedsuiker`, `spiermassa-en-eiwitten`.
- Menu en footer: "Kennisbank" wijst naar `/kennisbank`. Op subpagina's wijzen de andere menulinks naar `/#aanpak` enz.
- Kop en voet van subpagina's in dezelfde stijl als de homepage (gedeelde component).
- `next.config.ts`: permanente doorverwijzing van `/kennisbank-voeding-1` t/m `-4` naar de nieuwe adressen.
- Indexeren blijft zoals het is: uit tot `SITE_INDEXABLE=true`. Een sitemap volgt bij de livegang, als het domein vastligt.
- Per artikel een bronnendossier in `docs/kennisbank-bronnen/` (gecontroleerde feiten met links): het controlespoor.

## Mijn keuzes (graag controleren)

- Geen auteursnaam; afzender "Redactie FITTER.". Namen en titels kunnen erbij zodra ze zijn aangeleverd.
- Datum bijgewerkt: 1 december 2026.
- Titels mogen scherper dan het origineel; de onderwerpen en volgorde blijven gelijk.

## Aan de bouwer

Formuleringen, tussenkoppen, keuze van studies per bewering (uit het dossier), typografie binnen de huisstijl.
