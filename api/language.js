// Vercel function: the default language for a visitor, from the country Vercel
// adds to each request. Nothing is stored and no outside service is called.

// Countries and territories where French is an official or everyday language.
const FRENCH_COUNTRIES = new Set([
  // France, its overseas territories, and neighbours
  "FR", "GP", "MQ", "GF", "RE", "YT", "PM", "BL", "MF", "WF", "PF", "NC", "TF", "MC", "LU",
  // Africa and the Indian Ocean
  "BJ", "BF", "BI", "CM", "CF", "TD", "KM", "CG", "CD", "CI", "DJ", "GQ", "GA", "GN", "MG",
  "ML", "MR", "NE", "RW", "SC", "SN", "TG", "DZ", "MA", "TN",
  // Caribbean and Pacific
  "HT", "VU",
]);

// Countries where only some regions speak French (ISO 3166-2 region codes).
const FRENCH_REGIONS = {
  BE: ["WAL", "BRU"],
  CA: ["QC"],
  CH: ["GE", "VD", "NE", "JU", "FR", "VS"],
};

export const languageFor = (country, region) =>
  FRENCH_COUNTRIES.has(country) || FRENCH_REGIONS[country]?.includes(region) ? "fr" : "en";

export function GET(request) {
  const country = request.headers.get("x-vercel-ip-country");
  const region = request.headers.get("x-vercel-ip-country-region");
  return Response.json(
    { lang: languageFor(country, region) },
    { headers: { "Cache-Control": "private, no-store" } }
  );
}
