import type { Bron, GenummerdeBron } from "./typen";

/**
 * Nummert de bronnen van één artikel en levert een verwijzing die alleen bekende sleutels accepteert,
 * zodat een verwijzing naar een niet-bestaande bron een typefout is. Nummering volgt de volgorde van
 * declareren: declareer de bronnen in de volgorde waarin de tekst ze voor het eerst noemt (de rooktest controleert dat).
 */
export function maakBronnen<K extends string>(bronnen: Record<K, Bron>) {
  const sleutels = Object.keys(bronnen) as K[];
  const nummer = new Map(sleutels.map((s, i) => [s, i + 1]));
  const lijst: GenummerdeBron[] = sleutels.map((s, i) => ({ ...bronnen[s], nr: i + 1, sleutel: s }));

  function Ref({ id }: { id: K | K[] }) {
    const ids = Array.isArray(id) ? id : [id];
    return (
      <sup className="kb-ref">
        {ids.map((s, i) => {
          const nr = nummer.get(s)!;
          return (
            <span key={`${s}-${i}`}>
              {i > 0 && ","}
              <a href={`#bron-${nr}`} data-ref={nr} aria-label={`Bron ${nr}`}>
                {nr}
              </a>
            </span>
          );
        })}
      </sup>
    );
  }

  return { Ref, lijst };
}
