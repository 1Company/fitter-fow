# FITTER. op de Werkvloer — website

Next.js-site voor FITTER. op de Werkvloer (FOW), gebouwd vanuit het designconcept.

## Lokaal

```bash
npm install
npm run dev
```

## Deploy (deploylane)

Docker Compose op Hetzner via deploylane, zelfde opzet als GymFocus. De webservice heeft het label `deploylane.role=web` en luistert op poort 3000.

| Variabele | Verplicht | Omschrijving |
|---|---|---|
| `SITE_INDEXABLE` | nee | `true` = zoekmachines mogen indexeren. Standaard uit (`noindex` + `robots.txt` disallow) zolang de site op een testdomein staat. Bots voor linkvoorbeelden (WhatsApp, LinkedIn, X e.a.) mogen altijd. |
| `SITE_URL` | ja, voor deelkaarten | Publiek adres zonder slash aan het eind, bijv. `https://fitteropdewerkvloer.nl`. Wordt bij de build in de pagina's gezet; zonder deze waarde tonen WhatsApp en LinkedIn geen afbeelding. Bij een domeinwissel: aanpassen en opnieuw uitrollen. |

Geen database, geen cron.

## Controle

`npm run rooktest -- <basis-url>` controleert van buitenaf: kennisbank, bronnen, doorverwijzingen, robots en de deelkaarten
(tags, afbeelding laadt, onder 300 kB). Met `VERWACHT_INDEXEERBAAR=true` als de site indexeerbaar hoort te zijn.
