import type { MetadataRoute } from "next";

export const dynamic = "force-dynamic";

// Bots die alleen een linkvoorbeeld maken (geen zoekindex). LinkedIn en X volgen robots.txt; zonder deze uitzondering
// tonen ze op de testsite geen deelkaart. De noindex-meta op elke pagina blijft gewoon staan.
const linkvoorbeelden = [
  "facebookexternalhit",
  "Facebot",
  "WhatsApp",
  "LinkedInBot",
  "Twitterbot",
  "Slackbot",
  "TelegramBot",
  "Discordbot",
  "SkypeUriPreview",
];

export default function robots(): MetadataRoute.Robots {
  const indexable = process.env.SITE_INDEXABLE === "true";
  return indexable
    ? { rules: { userAgent: "*", allow: "/" } }
    : {
        rules: [
          { userAgent: linkvoorbeelden, allow: "/" },
          { userAgent: "*", disallow: "/" },
        ],
      };
}
