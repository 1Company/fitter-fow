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

export async function deelbeeld({ kicker, titel, accent, voet }: { kicker: string; titel: string; accent?: string; voet: string[] }) {
  const koptekst = `FITTER.${titel} ${accent ?? ""}`;
  // Hoofd- en kleine letters allebei: kicker en ondertitel staan in hoofdletters via textTransform.
  const inter = `op de werkvloer ${kicker} ${voet.join(" ")}`;
  const lopendeTekst = inter + inter.toUpperCase();
  const lettertypen = (
    await Promise.all([googleLettertype("Unbounded", 800, koptekst), googleLettertype("Inter", 600, lopendeTekst)])
  ).filter((l): l is Lettertype => l !== null);

  // Met accentwoord staan er twee korte regels; de langste bepaalt of 92px nog past naast de bol.
  const grootte = accent ? (Math.max(titel.length, accent.length) <= 11 ? 92 : 74) : titelGrootte(titel.length);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#0A0F1E", fontFamily: "Inter" }}>
        {/* De bol met ringen uit de homepage, rechts, gecentreerd op x=970 en y=315. */}
        <div style={{ position: "absolute", left: 750, top: 95, width: 440, height: 440, borderRadius: 220, border: "3px solid #C8FF4D", display: "flex" }} />
        <div style={{ position: "absolute", left: 870, top: 95, width: 200, height: 440, borderRadius: 100, border: "2px solid rgba(142,166,255,0.55)", display: "flex" }} />
        <div style={{ position: "absolute", left: 710, top: 230, width: 520, height: 170, borderRadius: 85, border: "2px solid rgba(142,166,255,0.75)", transform: "rotate(-16deg)", display: "flex" }} />
        <div style={{ position: "absolute", left: 860, top: 205, width: 220, height: 220, borderRadius: 110, display: "flex", background: "radial-gradient(circle at 34% 28%, #F6FFE0 0%, #C8FF4D 32%, #5E8A10 78%, #2D4406 100%)", boxShadow: "0 0 160px 30px rgba(200,255,77,0.28)" }} />

        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between", width: 715, height: "100%", padding: "60px 0 60px 72px" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
            <div style={{ display: "flex", fontFamily: "Unbounded", fontSize: 40, fontWeight: 800, color: "#FFFFFF", letterSpacing: -1 }}>
              FITTER<span style={{ color: "#C8FF4D" }}>.</span>
            </div>
            <div style={{ display: "flex", fontSize: 18, fontWeight: 600, letterSpacing: 4, color: "#9AA4C2", textTransform: "uppercase" }}>op de werkvloer</div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <div style={{ display: "flex", fontSize: 22, fontWeight: 600, letterSpacing: 3, color: "#C8FF4D", textTransform: "uppercase" }}>{kicker}</div>
            {/* Het accentwoord op een eigen regel, zoals "Niet weten. / Doen." in de kop van de homepage. */}
            <div style={{ display: "flex", flexDirection: "column", fontFamily: "Unbounded", fontSize: grootte, fontWeight: 800, lineHeight: 1.08, letterSpacing: -1.5, color: "#FFFFFF" }}>
              <div style={{ display: "flex", flexWrap: "wrap" }}>{titel}</div>
              {accent && <div style={{ display: "flex", color: "#C8FF4D" }}>{accent}</div>}
            </div>
          </div>

          <div style={{ display: "flex", gap: 14 }}>
            {voet.map((v) => (
              <div key={v} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 20px", borderRadius: 999, border: "2px solid rgba(255,255,255,0.18)", fontSize: 22, fontWeight: 600, color: "#EEF2FF" }}>
                <div style={{ width: 10, height: 10, borderRadius: 5, background: "#C8FF4D", display: "flex" }} />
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
