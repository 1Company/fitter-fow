export default function SiteVoet() {
  return (
    <footer style={{ borderTop: "1px solid var(--c-lijn-1)", padding: "30px 32px" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "16px", justifyContent: "space-between", fontSize: "14px", color: "var(--c-tekst-3)" }}>
        <span>© FITTER. op de Werkvloer</span>
        <div style={{ display: "flex", gap: "22px", flexWrap: "wrap" }}>
          <a href="/kennisbank" style={{ color: "var(--c-tekst-2)" }}>Kennisbank</a>
          <a href="https://www.linkedin.com/company/fitter-op-de-werkvloer" style={{ color: "var(--c-tekst-2)" }} rel="noopener">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
