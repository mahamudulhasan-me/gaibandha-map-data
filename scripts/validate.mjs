import { readFile } from "node:fs/promises";
const expected = [
 ["Gaibandha Sadar","গাইবান্ধা সদর","gaibandha-sadar"],["Gobindaganj","গোবিন্দগঞ্জ","gobindaganj"],
 ["Palashbari","পলাশবাড়ী","palashbari"],["Fulchhari","ফুলছড়ি","fulchhari"],
 ["Sadullapur","সাদুল্লাপুর","sadullapur"],["Saghatta","সাঘাটা","saghatta"],["Sundarganj","সুন্দরগঞ্জ","sundarganj"]];
const load = async p => JSON.parse(await readFile(new URL(p, import.meta.url), "utf8"));
const up = await load("../data/gaibandha-upazilas.geojson");
const district = await load("../data/gaibandha-district.geojson");
const metadata = await load("../data/upazilas.json");
const fail = m => { throw new Error(m); };
if (up.type !== "FeatureCollection" || up.features.length !== 7) fail("Expected 7 upazila features");
if (district.features.length !== 1) fail("Expected 1 district feature");
if (metadata.length !== 7) fail("Expected 7 metadata rows");
const rings = g => g.type === "Polygon" ? g.coordinates : g.coordinates.flat();
for (const [i,[en,bn,slug]] of expected.entries()) {
  const f = up.features[i], p = f.properties;
  if (p.name_en !== en || p.name_bn !== bn || p.slug !== slug || f.id !== slug) fail(`Metadata mismatch: ${slug}`);
  if (metadata[i].slug !== slug) fail(`upazilas.json order mismatch: ${slug}`);
  for (const ring of rings(f.geometry)) {
    if (ring.length < 4) fail(`Ring too short: ${slug}`);
    if (JSON.stringify(ring[0]) !== JSON.stringify(ring.at(-1))) fail(`Ring not closed: ${slug}`);
    for (const [lng,lat] of ring) if (!(lng>88&&lng<91&&lat>24&&lat<27)) fail(`Coordinate outside Gaibandha range: ${slug}`);
  }
}
console.log(`OK: 1 district, 7 upazilas, ${up.features.reduce((n,f)=>n+rings(f.geometry).reduce((a,r)=>a+r.length,0),0)} upazila vertices`);
