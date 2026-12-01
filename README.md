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
| `SITE_INDEXABLE` | nee | `true` = zoekmachines mogen indexeren. Standaard uit (`noindex` + `robots.txt` disallow) zolang de site op een testdomein staat. |

Geen database, geen cron.
