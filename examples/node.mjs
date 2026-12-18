import { readFile } from "node:fs/promises";
const data = JSON.parse(await readFile(new URL("../data/gaibandha-upazilas.geojson", import.meta.url), "utf8"));
for (const feature of data.features) console.log(feature.properties.slug, feature.properties.name_en, feature.properties.name_bn);
