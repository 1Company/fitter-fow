import { notFound } from "next/navigation";
import { deelbeeld, deelbeeldMaat, deelbeeldType } from "@/og/deelbeeld";
import { artikelen, vindArtikel } from "@/kennisbank/register";

export const alt = "Artikel uit de kennisbank van FITTER. op de Werkvloer";
export const size = deelbeeldMaat;
export const contentType = deelbeeldType;

export function generateStaticParams() {
  return artikelen.map((a) => ({ slug: a.meta.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const artikel = vindArtikel((await params).slug);
  if (!artikel) notFound();
  const { meta, bronnen } = artikel;
  return deelbeeld({
    kicker: `Kennisbank · ${meta.reeks} · deel ${meta.deel} van ${artikelen.length}`,
    titel: meta.titel,
    voet: [`${meta.leestijd} min lezen`, `${bronnen.length} bronnen`],
  });
}
