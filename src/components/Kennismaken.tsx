// Het contactblok van de homepage. Daar staat het al op de pagina zelf, dus hier bellen we direct.
export default function Kennismaken() {
  return (
    <section className="kb-kennismaken" style={{ position: "relative", padding: "72px 32px 110px" }}>
      <div style={{ position: "relative", maxWidth: "1240px", margin: "0 auto", background: "var(--c-accent)", color: "var(--c-inkt)", borderRadius: "36px", padding: "56px 48px", display: "flex", flexWrap: "wrap", gap: "40px", alignItems: "center", overflow: "hidden" }}>
        <div style={{ position: "relative", flex: "1 1 480px", display: "flex", flexDirection: "column", gap: "18px", minWidth: "0" }}>
          <h2 style={{ margin: "0", font: "800 clamp(30px,4vw,54px)/1.04 Unbounded,system-ui,sans-serif", letterSpacing: "-1.5px" }}>Kennismaken?</h2>
          <p style={{ margin: "0", fontSize: "19px", lineHeight: "1.55", maxWidth: "560px" }}>
            Vrijblijvend sparren over wat FITTER. voor uw organisatie kan doen. Binnen een half uur weet u of het past.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
            <a className="cta" href="tel:+31618201446" style={{ background: "var(--c-knop-donker)", color: "var(--c-op-donker)", textDecoration: "none", font: "700 17px Inter,system-ui,sans-serif", padding: "18px 30px", borderRadius: "999px", minHeight: "56px", boxSizing: "border-box", display: "inline-flex", alignItems: "center" }}>
              Bel 06 18 20 14 46
            </a>
            <a href="tel:+31653176940" style={{ color: "var(--c-inkt)", textDecoration: "none", font: "600 17px Inter,system-ui,sans-serif", padding: "18px 26px", borderRadius: "999px", border: "2px solid var(--c-inkt)", minHeight: "56px", boxSizing: "border-box", display: "inline-flex", alignItems: "center" }}>
              06 53 17 69 40
            </a>
          </div>
        </div>
        <div style={{ position: "relative", flex: "0 1 300px", display: "flex", flexDirection: "column", gap: "10px", fontSize: "16px", lineHeight: "1.5" }}>
          <strong style={{ font: "700 16px Unbounded,system-ui,sans-serif" }}>FITTER. op de Werkvloer</strong>
          <span>Notelstraat 42F<br />5085 EV Esbeek</span>
        </div>
      </div>
    </section>
  );
}
