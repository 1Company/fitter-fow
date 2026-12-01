// Rooktest van de kennisbank tegen een draaiende site (lokaal of live), zonder afhankelijkheden.
// Gebruik: node scripts/rooktest.mjs <basis-url>
// VERWACHT_INDEXEERBAAR=true als de site met SITE_INDEXABLE=true draait.

const basis = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const indexeerbaar = process.env.VERWACHT_INDEXEERBAAR === "true";

const slugs = ["waarom-eten-we-eigenlijk", "waarom-we-blijven-snacken", "stabiele-bloedsuiker", "spiermassa-en-eiwitten"];
const kaders = ["In het kort", "Wat we zeker weten", "Probeer deze week", "Voor werkgevers"];
const MIN_WOORDEN = 1800;
const MAX_WOORDEN = 2500;

let fouten = 0;
function controleer(ok, wat) {
  console.log(`${ok ? "  ok  " : "  FOUT"} ${wat}`);
  if (!ok) fouten++;
}

async function haal(pad, opties = {}) {
  const r = await fetch(basis + pad, { redirect: "manual", ...opties });
  return { status: r.status, locatie: r.headers.get("location"), html: await r.text() };
}

const entiteiten = { amp: "&", quot: '"', apos: "'", lt: "<", gt: ">", nbsp: " " };
const ontsleutel = (s) =>
  s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) =>
    e[0] === "#" ? String.fromCodePoint(e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : Number(e.slice(1))) : (entiteiten[e] ?? " "),
  );
const hrefs = (html) => [...html.matchAll(/href="([^"]*)"/g)].map((m) => ontsleutel(m[1]));
const tekst = (html) =>
  ontsleutel(
    html
      .replace(/<script[\s\S]*?<\/script>/g, " ")
      .replace(/<style[\s\S]*?<\/style>/g, " ")
      .replace(/<sup[\s\S]*?<\/sup>/g, " ")
      .replace(/<[^>]+>/g, " "),
  );
const woorden = (html) => tekst(html).split(/\s+/).filter((w) => /\p{L}/u.test(w)).length;

// Een ontbrekende robots-meta telt in beide standen als fout.
function robotsKlopt(html) {
  const meta = html.match(/<meta name="robots" content="([^"]*)"/)?.[1];
  if (meta === undefined) return false;
  return indexeerbaar ? /\bindex\b/.test(meta) && !meta.includes("noindex") : meta.includes("noindex");
}

// Deelkaart voor WhatsApp, LinkedIn, X enz.: tags aanwezig en een afbeelding die echt laadt en klein genoeg is.
const MAX_BEELD = 300 * 1024; // WhatsApp toont grotere afbeeldingen niet altijd
async function deelkaart(html) {
  const og = (p) => html.match(new RegExp(`<meta property="og:${p}" content="([^"]*)"`))?.[1];
  const twitter = html.match(/<meta name="twitter:card" content="([^"]*)"/)?.[1];
  const beeld = og("image") ? ontsleutel(og("image")) : undefined;
  controleer(Boolean(og("title") && og("description")), "og:title en og:description aanwezig");
  controleer(twitter === "summary_large_image", "twitter:card is summary_large_image");
  controleer(Boolean(beeld && /^https?:\/\//.test(beeld)), `og:image is een absoluut adres${beeld ? ` (${beeld.split("?")[0]})` : ""}`);
  if (!beeld || !/^https?:\/\//.test(beeld)) return;
  if (basis.startsWith("https://")) controleer(beeld.startsWith(basis + "/"), "og:image wijst naar deze site");
  const r = await fetch(beeld);
  const grootte = (await r.arrayBuffer()).byteLength;
  controleer(r.ok && (r.headers.get("content-type") ?? "").startsWith("image/png"), `deelbeeld laadt als PNG (${r.status})`);
  controleer(grootte > 0 && grootte < MAX_BEELD, `deelbeeld ${Math.round(grootte / 1024)} kB (onder ${MAX_BEELD / 1024} kB)`);
}

async function homepage() {
  console.log("Homepage");
  const { status, html } = await haal("/");
  controleer(status === 200, "geeft 200");
  controleer(hrefs(html).includes("/kennisbank"), "linkt naar /kennisbank");
  controleer(!hrefs(html).includes("#kennisbank"), "geen dode link #kennisbank meer");
  await deelkaart(html);
}

async function overzicht() {
  console.log("Overzicht /kennisbank");
  const { status, html } = await haal("/kennisbank");
  controleer(status === 200, "geeft 200");
  for (const s of slugs) controleer(hrefs(html).includes(`/kennisbank/${s}`), `linkt naar ${s}`);
  controleer(robotsKlopt(html), "robots-meta volgt SITE_INDEXABLE");
  await deelkaart(html);
}

async function artikel(slug) {
  console.log(`Artikel ${slug}`);
  const { status, html } = await haal(`/kennisbank/${slug}`);
  controleer(status === 200, "geeft 200");
  if (status !== 200) return;

  const h1 = tekst(html.match(/<h1[\s\S]*?<\/h1>/)?.[0] ?? "").replace(/\s+/g, " ").trim();
  const titel = ontsleutel(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
  controleer(h1.length > 0 && titel.includes(h1.slice(0, 20)), "titel bevat de kop van het artikel");
  controleer(robotsKlopt(html), "robots-meta volgt SITE_INDEXABLE");
  controleer(html.includes('"@type":"Article"'), "JSON-LD Article aanwezig");
  await deelkaart(html);

  const nav = html.match(/<nav[\s\S]*?<\/nav>/)?.[0] ?? "";
  controleer(nav !== "" && hrefs(nav).every((h) => !h.startsWith("#")), "menulinks wijzen naar /... en niet naar een anker op deze pagina");

  for (const k of kaders) controleer(html.includes(k), `kader "${k}" aanwezig`);

  const romp = html.match(/<article[\s\S]*?<\/article>/)?.[0] ?? "";
  const n = woorden(romp);
  controleer(n >= MIN_WOORDEN && n <= MAX_WOORDEN, `woorden in het artikel: ${n} (${MIN_WOORDEN}-${MAX_WOORDEN})`);
  const leestijd = Number(html.match(/data-leestijd="(\d+)"/)?.[1] ?? 0);
  const verwacht = Math.round(n / 220);
  controleer(Math.abs(leestijd - verwacht) <= 1, `leestijd ${leestijd} min past bij ${n} woorden (~${verwacht} min)`);

  const verwijzingen = [...romp.matchAll(/data-ref="(\d+)"/g)].map((m) => Number(m[1]));
  const bronIds = [...html.matchAll(/id="bron-(\d+)"/g)].map((m) => Number(m[1]));
  controleer(bronIds.length >= 5, `bronnenlijst heeft ${bronIds.length} bronnen (minstens 5)`);
  controleer(bronIds.every((b, i) => b === i + 1), "bronnen genummerd 1, 2, 3, ...");
  const zonderAnker = [...new Set(verwijzingen)].filter((v) => !bronIds.includes(v));
  controleer(zonderAnker.length === 0, `elke verwijzing heeft een bron${zonderAnker.length ? ` (mist: ${zonderAnker})` : ""}`);
  const nietAangehaald = bronIds.filter((b) => !verwijzingen.includes(b));
  controleer(nietAangehaald.length === 0, `elke bron wordt aangehaald${nietAangehaald.length ? ` (niet: ${nietAangehaald})` : ""}`);
  const eerste = [...new Set(verwijzingen)];
  controleer(eerste.every((v, i) => v === i + 1), "bronnen genummerd in volgorde van eerste vermelding");

  const links = hrefs(html);
  const tracking = links.filter((h) => /[?&](utm_|gclid|gad_source|fbclid)/i.test(h));
  controleer(tracking.length === 0, `geen trackingparameters in links${tracking.length ? `: ${tracking[0]}` : ""}`);
  const onveilig = links.filter((h) => h.startsWith("http://"));
  controleer(onveilig.length === 0, `externe links via https${onveilig.length ? `: ${onveilig[0]}` : ""}`);
}

async function overig() {
  console.log("Overig");
  controleer((await haal("/kennisbank/bestaat-niet")).status === 404, "onbekend artikel geeft 404");
  for (let i = 0; i < slugs.length; i++) {
    const { status, locatie } = await haal(`/kennisbank-voeding-${i + 1}`);
    controleer(status === 308 && (locatie ?? "").endsWith(`/kennisbank/${slugs[i]}`), `/kennisbank-voeding-${i + 1} verwijst permanent naar ${slugs[i]} (${status} ${locatie ?? ""})`);
  }
  const robots = (await haal("/robots.txt")).html;
  controleer(indexeerbaar ? !/Disallow: \/\s*$/m.test(robots) : /Disallow: \/\s*$/m.test(robots), "robots.txt volgt SITE_INDEXABLE");
  for (const bot of ["facebookexternalhit", "WhatsApp", "LinkedInBot", "Twitterbot"]) {
    const groep = robots.split(/\n\s*\n/).find((g) => new RegExp(`^User-Agent: ${bot}$`, "mi").test(g)) ?? "";
    controleer(indexeerbaar || /^Allow: \/\s*$/m.test(groep), `robots.txt laat ${bot} toe voor linkvoorbeelden`);
  }
}

console.log(`Rooktest kennisbank tegen ${basis} (indexeerbaar verwacht: ${indexeerbaar})`);
await homepage();
await overzicht();
for (const s of slugs) await artikel(s);
await overig();
console.log(fouten === 0 ? "\nAlles in orde." : `\n${fouten} fout(en).`);
process.exit(fouten === 0 ? 0 : 1);
