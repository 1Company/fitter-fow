import { ImageResponse } from "next/og";
import { themaKleuren } from "@/og/deelbeeld";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// Favicon in de kleuren van het thema: een F uit blokken (scherp op 16px, zonder lettertype) met de punt van het logo.
export default function Icon() {
  const k = themaKleuren;
  const blok = (left: number, top: number, width: number, height: number, kleur: string, rond = 2) => (
    <div style={{ position: "absolute", left, top, width, height, borderRadius: rond, background: kleur, display: "flex" }} />
  );
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: k.bg, borderRadius: 14 }}>
        {blok(14, 12, 11, 40, k.kop)}
        {blok(14, 12, 30, 10, k.kop)}
        {blok(14, 28, 24, 9, k.kop)}
        {blok(38, 40, 12, 12, k.punt, 6)}
      </div>
    ),
    size,
  );
}
