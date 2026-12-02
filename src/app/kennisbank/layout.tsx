import "./kennisbank.css";
import SiteKop from "@/components/SiteKop";
import SiteVoet from "@/components/SiteVoet";
import Kennismaken from "@/components/Kennismaken";

export default function KennisbankLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div style={{ background: "var(--c-bg)", color: "var(--c-tekst)", fontFamily: "Inter,system-ui,sans-serif", overflow: "hidden" }}>
      <SiteKop actief="kennisbank" />
      <main>
        {children}
        <Kennismaken />
      </main>
      <SiteVoet />
    </div>
  );
}
