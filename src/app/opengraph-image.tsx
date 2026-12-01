import { deelbeeld, deelbeeldMaat, deelbeeldType } from "@/og/deelbeeld";

export const alt = "FITTER. op de Werkvloer: niet weten, doen. Vitaliteitsprogramma voor werkgevers.";
export const size = deelbeeldMaat;
export const contentType = deelbeeldType;

export default function Image() {
  return deelbeeld({ kicker: "Vitaliteitsprogramma voor werkgevers", titel: "Niet weten.", accent: "Doen.", voet: ["Energie", "Focus", "Stress", "Herstel"] });
}
