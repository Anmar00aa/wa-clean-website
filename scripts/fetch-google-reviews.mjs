// Holt beim Build die aktuellen Google-Bewertungen beider Standorte
// (Places API New) und speichert sie in src/data/google-reviews.json.
// - Ohne Schlüssel (GOOGLE_PLACES_KEY) oder bei Fehlern bleibt die
//   vorhandene Datei unverändert – der Build schlägt nie deswegen fehl.
// - Besucher laden nichts von Google: die Daten sind Teil der Seite.
import { readFile, writeFile } from "node:fs/promises";

const KEY = process.env.GOOGLE_PLACES_KEY;
const OUT = new URL("../src/data/google-reviews.json", import.meta.url);

const LOCATIONS = [
  { key: "wiesbaden", label: "Wiesbaden", query: "WA-Clean Gebäudeservice Wiesbaden", placeId: process.env.GOOGLE_PLACE_ID_WIESBADEN || "ChIJ705R5VMBo48Rej32NVw3ihE" },
  { key: "rheingau", label: "Rheingau", query: "WA-Clean Gebäudeservice Oestrich-Winkel", placeId: process.env.GOOGLE_PLACE_ID_RHEINGAU || "ChIJGdQztC9eLWIRAhUg3UJkP5A" },
];

async function api(url, opts, fieldMask) {
  const res = await fetch(url, {
    ...opts,
    headers: { "Content-Type": "application/json", "X-Goog-Api-Key": KEY, "X-Goog-FieldMask": fieldMask, ...(opts?.headers || {}) },
  });
  if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
  return res.json();
}

async function findPlaceId(query) {
  const data = await api(
    "https://places.googleapis.com/v1/places:searchText",
    { method: "POST", body: JSON.stringify({ textQuery: query, languageCode: "de", regionCode: "DE" }) },
    "places.id,places.displayName,places.formattedAddress",
  );
  const hit = (data.places || []).find((p) => /wa.?clean/i.test(p.displayName?.text || ""));
  if (!hit) throw new Error(`Kein Treffer für "${query}"`);
  console.log(`[reviews] ${query} → ${hit.id} (${hit.formattedAddress})`);
  return hit.id;
}

async function main() {
  if (!KEY) {
    console.log("[reviews] GOOGLE_PLACES_KEY fehlt – vorhandene Bewertungen bleiben.");
    return;
  }
  const places = [];
  for (const loc of LOCATIONS) {
    const id = loc.placeId || (await findPlaceId(loc.query));
    const p = await api(
      `https://places.googleapis.com/v1/places/${id}?languageCode=de`,
      {},
      "id,displayName,rating,userRatingCount,googleMapsUri,reviews",
    );
    places.push({
      key: loc.key,
      label: loc.label,
      name: p.displayName?.text || "",
      rating: p.rating ?? null,
      count: p.userRatingCount ?? 0,
      url: p.googleMapsUri || "",
      reviews: (p.reviews || [])
        .filter((r) => (r.originalText?.text || r.text?.text || "").trim())
        .map((r) => ({
          author: r.authorAttribution?.displayName || "Google-Nutzer",
          authorUrl: r.authorAttribution?.uri || "",
          rating: r.rating,
          text: (r.originalText?.text || r.text?.text || "").trim(),
          time: r.publishTime || "",
          url: r.googleMapsUri || p.googleMapsUri || "",
        })),
    });
  }
  const out = { fetchedAt: new Date().toISOString(), places };
  await writeFile(OUT, JSON.stringify(out, null, 2) + "\n");
  console.log(`[reviews] aktualisiert: ${places.map((p) => `${p.label} ${p.rating}★ (${p.count})`).join(", ")}`);
}

main().catch(async (err) => {
  console.warn("[reviews] Abruf fehlgeschlagen, vorhandene Daten bleiben:", err.message);
  try { await readFile(OUT); } catch { await writeFile(OUT, JSON.stringify({ fetchedAt: null, places: [] }, null, 2) + "\n"); }
});
