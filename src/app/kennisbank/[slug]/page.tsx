import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { artikelen, datumNl, vindArtikel } from "@/kennisbank/register";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return artikelen.map((a) => ({ slug: a.meta.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const artikel = vindArtikel((await params).slug);
  if (!artikel) return {};
  return {
    title: `${artikel.meta.titel} · Kennisbank FITTER.`,
    description: artikel.meta.beschrijving,
    openGraph: {
      type: "article",
      siteName: "FITTER. op de Werkvloer",
      locale: "nl_NL",
      url: `/kennisbank/${artikel.meta.slug}`,
      title: artikel.meta.titel,
      description: artikel.meta.beschrijving,
      modifiedTime: artikel.meta.bijgewerkt,
    },
  };
}

export default async function ArtikelPagina({ params }: Props) {
  const artikel = vindArtikel((await params).slug);
  if (!artikel) notFound();
  const { meta, bronnen, Inhoud } = artikel;
  const index = artikelen.indexOf(artikel);
  const vorige = artikelen[index - 1];
  const volgende = artikelen[index + 1];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: meta.titel,
    description: meta.beschrijving,
    inLanguage: "nl-NL",
    dateModified: meta.bijgewerkt,
    author: { "@type": "Organization", name: "FITTER. op de Werkvloer" },
    publisher: { "@type": "Organization", name: "FITTER. op de Werkvloer" },
    citation: bronnen.map((b) => b.url),
  };

  return (
    <>
      {/* < escapen, zodat tekst met "</script>" het scriptblok nooit kan afsluiten. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <section className="kb-kop">
        <div className="kb-kop-binnen">
          <span className="kb-kruimel">
            <a href="/kennisbank">Kennisbank</a> <span aria-hidden="true">›</span> {meta.reeks} · deel {meta.deel} van {artikelen.length}
          </span>
          <h1>{meta.titel}</h1>
          <p className="kb-intro">{meta.intro}</p>
          <p className="kb-meta" data-leestijd={meta.leestijd}>
            <span>{meta.leestijd} min lezen</span>
            <span>Bijgewerkt {datumNl(meta.bijgewerkt)}</span>
            <span>Redactie FITTER.</span>
            <a href="#bronnen">{bronnen.length} bronnen</a>
          </p>
        </div>
      </section>

      <div className="kb-papier">
        <article className="kb-artikel">
          <Inhoud />
        </article>

        {(vorige || volgende) && (
          <nav className="kb-vervolg" aria-label="Meer uit de reeks">
            {vorige ? (
              <a href={`/kennisbank/${vorige.meta.slug}`} rel="prev">
                <span>← Vorige</span>
                {vorige.meta.titel}
              </a>
            ) : (
              <span />
            )}
            {volgende && (
              <a href={`/kennisbank/${volgende.meta.slug}`} rel="next" className="kb-volgende">
                <span>Volgende →</span>
                {volgende.meta.titel}
              </a>
            )}
          </nav>
        )}

        <section className="kb-bronnen" id="bronnen" aria-labelledby="bronnen-kop">
          <h2 id="bronnen-kop">Bronnen</h2>
          <ol>
            {bronnen.map((b) => (
              <li key={b.sleutel} id={`bron-${b.nr}`}>
                {b.auteurs} ({b.jaar}). {b.titel}. <em>{b.uitgave}</em>.{" "}
                <a href={b.url} rel="noopener">
                  {b.url.replace(/^https:\/\//, "")}
                </a>
              </li>
            ))}
          </ol>
          <p className="kb-disclaimer">
            Dit artikel geeft algemene informatie en is geen persoonlijk medisch advies. Heb je klachten, een aandoening of gebruik je medicijnen, overleg dan
            met je huisarts of een diëtist.
          </p>
        </section>
      </div>
    </>
  );
}
