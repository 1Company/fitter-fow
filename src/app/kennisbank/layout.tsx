import "./kennisbank.css";
import SiteKop from "@/components/SiteKop";
import SiteVoet from "@/components/SiteVoet";
import Kennismaken from "@/components/Kennismaken";

export default function KennisbankLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div style={{ background: "#0A0F1E", color: "#EEF2FF", fontFamily: "Inter,system-ui,sans-serif", overflow: "hidden" }}>
      <SiteKop actief="kennisbank" />
      <main>
        {children}
        <Kennismaken />
      </main>
      <SiteVoet />
    </div>
  );
}
