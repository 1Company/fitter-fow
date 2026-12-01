import { deelbeeld, deelbeeldMaat, deelbeeldType } from "@/og/deelbeeld";
import { artikelen } from "@/kennisbank/register";

export const alt = "Kennisbank van FITTER. op de Werkvloer: wat werkt, en waarom.";
export const size = deelbeeldMaat;
export const contentType = deelbeeldType;

export default function Image() {
  return deelbeeld({ kicker: "Kennisbank", titel: "Wat werkt, en", accent: "waarom.", voet: [`${artikelen.length} artikelen`, "Met bronnen", "Voor werkgevers"] });
}
