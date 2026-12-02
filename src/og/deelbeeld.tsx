import { ImageResponse } from "next/og";

// Deelafbeelding voor WhatsApp, LinkedIn, X enz.: 1200 x 630 is wat al die diensten groot tonen.
export const deelbeeldMaat = { width: 1200, height: 630 };
export const deelbeeldType = "image/png";

type Lettertype = { name: string; data: ArrayBuffer; weight: 500 | 600 | 700 | 800; style: "normal" };

// Haalt alleen de tekens op die op de afbeelding staan (klein bestand). Lukt het niet, dan valt de afbeelding terug
// op het standaardlettertype van next/og in plaats van de build te laten mislukken.
async function googleLettertype(familie: string, gewicht: Lettertype["weight"], tekst: string): Promise<Lettertype | null> {
  try {
    const css = await (
      await fetch(`https://fonts.googleapis.com/css2?family=${familie}:wght@${gewicht}&text=${encodeURIComponent(tekst)}`)
    ).text();
    const bron = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    if (!bron) return null;
    const antwoord = await fetch(bron);
    return antwoord.ok ? { name: familie, data: await antwoord.arrayBuffer(), weight: gewicht, style: "normal" } : null;
  } catch {
    return null;
  }
}

function titelGrootte(tekens: number): number {
  if (tekens <= 40) return 64;
  if (tekens <= 52) return 54;
  return 48;
}

// Zelfde rollen als in globals.css; next/og kent geen CSS-variabelen, dus hier als waarden.
const kleuren = {
  fow: {
    bg: "#0A0F1E", kop: "#FFFFFF", tekst: "#EEF2FF", gedempt: "#9AA4C2", accent: "#C8FF4D", accentTekst: "#C8FF4D", punt: "#C8FF4D",
    ring1: "#C8FF4D", ring2: "rgba(142,166,255,0.75)", ring2zacht: "rgba(142,166,255,0.55)", pilRand: "rgba(255,255,255,0.18)",
    bol: "radial-gradient(circle at 34% 28%, #F6FFE0 0%, #C8FF4D 32%, #5E8A10 78%, #2D4406 100%)", bolGloed: "0 0 160px 30px rgba(200,255,77,0.28)",
  },
  fitterforlife: {
    bg: "#FFF6F1", kop: "#111111", tekst: "#1A1A1A", gedempt: "#5C5C5C", accent: "#FFA891", accentTekst: "#406997", punt: "#FFA891",
    ring1: "#FFA891", ring2: "rgba(133,176,220,0.95)", ring2zacht: "rgba(133,176,220,0.7)", pilRand: "rgba(0,0,0,0.15)",
    bol: "radial-gradient(circle at 34% 28%, #FFF4EF 0%, #FFA891 32%, #D97A5F 78%, #8F4430 100%)", bolGloed: "0 0 160px 30px rgba(255,168,145,0.35)",
  },
};
export const themaKleuren = process.env.THEMA === "fitterforlife" ? kleuren.fitterforlife : kleuren.fow;

export async function deelbeeld({ kicker, titel, accent, voet }: { kicker: string; titel: string; accent?: string; voet: string[] }) {
  const koptekst = `FITTER.${titel} ${accent ?? ""}`;
  // Hoofd- en kleine letters allebei: kicker en ondertitel staan in hoofdletters via textTransform.
  const inter = `op de werkvloer ${kicker} ${voet.join(" ")}`;
  const lopendeTekst = inter + inter.toUpperCase();
  const lettertypen = (
    await Promise.all([googleLettertype("Unbounded", 800, koptekst), googleLettertype("Inter", 600, lopendeTekst)])
  ).filter((l): l is Lettertype => l !== null);

  const k = themaKleuren;
  // Met accentwoord staan er twee korte regels in een kolom van 643px: "Niet weten." past op 84px, "Wat werkt, en" op 68px.
  const grootte = accent ? (Math.max(titel.length, accent.length) <= 11 ? 84 : 68) : titelGrootte(titel.length);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: k.bg, fontFamily: "Inter" }}>
        {/* De bol met ringen uit de homepage, rechts, gecentreerd op x=970 en y=315. */}
        <div style={{ position: "absolute", left: 750, top: 95, width: 440, height: 440, borderRadius: 220, border: `3px solid ${k.ring1}`, display: "flex" }} />
        <div style={{ position: "absolute", left: 870, top: 95, width: 200, height: 440, borderRadius: 100, border: `2px solid ${k.ring2zacht}`, display: "flex" }} />
        <div style={{ position: "absolute", left: 710, top: 230, width: 520, height: 170, borderRadius: 85, border: `2px solid ${k.ring2}`, transform: "rotate(-16deg)", display: "flex" }} />
        <div style={{ position: "absolute", left: 860, top: 205, width: 220, height: 220, borderRadius: 110, display: "flex", background: k.bol, boxShadow: k.bolGloed }} />

        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between", width: 715, height: "100%", padding: "60px 0 60px 72px" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
            <div style={{ display: "flex", fontFamily: "Unbounded", fontSize: 40, fontWeight: 800, color: k.kop, letterSpacing: -1 }}>
              FITTER<span style={{ color: k.punt }}>.</span>
            </div>
            <div style={{ display: "flex", fontSize: 18, fontWeight: 600, letterSpacing: 4, color: k.gedempt, textTransform: "uppercase" }}>op de werkvloer</div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <div style={{ display: "flex", fontSize: 22, fontWeight: 600, letterSpacing: 3, color: k.accentTekst, textTransform: "uppercase" }}>{kicker}</div>
            {/* Het accentwoord op een eigen regel, zoals "Niet weten. / Doen." in de kop van de homepage. */}
            <div style={{ display: "flex", flexDirection: "column", fontFamily: "Unbounded", fontSize: grootte, fontWeight: 800, lineHeight: 1.08, letterSpacing: -1.5, color: k.kop }}>
              <div style={{ display: "flex", flexWrap: "wrap" }}>{titel}</div>
              {accent && <div style={{ display: "flex", color: k.accentTekst }}>{accent}</div>}
            </div>
          </div>

          <div style={{ display: "flex", gap: 14 }}>
            {voet.map((v) => (
              <div key={v} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 20px", borderRadius: 999, border: `2px solid ${k.pilRand}`, fontSize: 22, fontWeight: 600, color: k.tekst }}>
                <div style={{ width: 10, height: 10, borderRadius: 5, background: k.accent, display: "flex" }} />
                {v}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    { ...deelbeeldMaat, fonts: lettertypen },
  );
}
