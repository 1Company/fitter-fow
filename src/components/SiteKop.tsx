// Kop voor subpagina's, gelijk aan die van de homepage; de ankers wijzen hier naar de homepage.
const link = { color: "#D3D9EC", textDecoration: "none", fontWeight: "500", fontSize: "15px" } as const;

export default function SiteKop({ actief }: { actief?: "kennisbank" }) {
  return (
    <header style={{ position: "relative", zIndex: 5, borderBottom: "1px solid rgba(255,255,255,.07)" }}>
      <nav
        aria-label="Hoofdmenu"
        style={{ maxWidth: "1240px", margin: "0 auto", padding: "22px 32px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", flexWrap: "wrap" }}
      >
        <a href="/" style={{ textDecoration: "none", display: "flex", alignItems: "baseline", gap: "8px" }}>
          <span style={{ font: "800 24px Unbounded,system-ui,sans-serif", color: "#FFFFFF", letterSpacing: "-.5px" }}>
            FITTER<span style={{ color: "#C8FF4D" }}>.</span>
          </span>
          <span style={{ font: "600 12px Inter,system-ui,sans-serif", letterSpacing: "2.5px", textTransform: "uppercase", color: "#9AA4C2" }}>op de werkvloer</span>
        </a>
        <div style={{ display: "flex", alignItems: "center", gap: "28px", flexWrap: "wrap" }}>
          <a href="/#aanpak" style={link}>Werkwijze</a>
          <a href="/#thema" style={link}>Thema&apos;s</a>
          <a href="/kennisbank" style={actief === "kennisbank" ? { ...link, color: "#C8FF4D" } : link} aria-current={actief === "kennisbank" ? "page" : undefined}>
            Kennisbank
          </a>
          <a href="/#over" style={link}>Over ons</a>
          <a
            className="cta"
            href="/#contact"
            style={{ background: "#C8FF4D", color: "#0A0F1E", textDecoration: "none", font: "700 15px Inter,system-ui,sans-serif", padding: "13px 22px", borderRadius: "999px", minHeight: "44px", boxSizing: "border-box", display: "inline-flex", alignItems: "center" }}
          >
            Plan een kennismaking
          </a>
        </div>
      </nav>
    </header>
  );
}
