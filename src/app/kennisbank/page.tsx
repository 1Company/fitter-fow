import type { Metadata } from "next";
import { artikelen } from "@/kennisbank/register";

const titel = "Kennisbank · FITTER. op de Werkvloer";
const beschrijving =
  "Wat onderzoek zegt over voeding, energie en gezond ouder worden op het werk. Met bronnen, eerlijk over wat nog onzeker is, en per artikel één kleine stap om te proberen.";

export const metadata: Metadata = {
  title: titel,
  description: beschrijving,
  // openGraph van een pagina vervangt dat van de root in zijn geheel, dus siteName en locale opnieuw.
  openGraph: { type: "website", siteName: "FITTER. op de Werkvloer", locale: "nl_NL", url: "/kennisbank", title: titel, description: beschrijving },
};

export default function KennisbankOverzicht() {
  return (
    <>
      <section className="kb-kop">
        <div className="kb-kop-binnen">
          <span className="kb-kruimel">Kennisbank</span>
          <h1>
            Wat werkt, en <span style={{ color: "var(--c-accent-tekst)" }}>waarom.</span>
          </h1>
          <p className="kb-intro">
            Geen hypes en geen wondermiddelen. Per onderwerp wat onderzoek laat zien, waar het nog onzeker is, en één kleine stap die je deze week kunt
            proberen. Elk artikel heeft een kader voor werkgevers.
          </p>
        </div>
      </section>

      <section className="kb-reeks-overzicht" aria-labelledby="reeks-voeding">
        <div className="kb-reeks-kop">
          <span className="kb-kruimel">Reeks · {artikelen.length} artikelen</span>
          <h2 id="reeks-voeding">Voeding</h2>
        </div>
        <ol className="kb-kaarten">
          {artikelen.map(({ meta }) => (
            <li key={meta.slug}>
              <a className="kb-kaart" href={`/kennisbank/${meta.slug}`}>
                <span className="kb-kaart-nr" aria-hidden="true">
                  {String(meta.deel).padStart(2, "0")}
                </span>
                <span className="kb-kaart-titel">{meta.titel}</span>
                <span className="kb-kaart-tekst">{meta.beschrijving}</span>
                <span className="kb-kaart-meta">
                  {meta.leestijd} min lezen <span aria-hidden="true">→</span>
                </span>
              </a>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
