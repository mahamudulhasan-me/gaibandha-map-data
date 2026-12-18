# Gaibandha Map Data

Gaibandha district and its seven upazila boundaries as clean GeoJSON, with English and Bangla names, stable slugs, centroids, and bounding boxes. Built for maps, local guides, dashboards, research, and Bangla-first products.

![Gaibandha district map with seven colour-coded upazilas and Bangla labels](assets/preview.png)

## Included data

| File | Contents | Size |
| --- | --- | ---: |
| [`data/gaibandha-upazilas.geojson`](data/gaibandha-upazilas.geojson) | FeatureCollection with 7 ADM3 upazila polygons | 95 KB |
| [`data/gaibandha-district.geojson`](data/gaibandha-district.geojson) | FeatureCollection with 1 ADM2 district polygon | 21 KB |
| [`data/upazilas.json`](data/upazilas.json) | Metadata only: names, slugs, centroids, bounding boxes | 2.8 KB |
| [`assets/preview.png`](assets/preview.png) | 1600 × 1100 preview rendered from the included boundaries | 103 KB |

Coordinates use WGS 84 longitude/latitude order, as required by GeoJSON.

## Upazilas

Centroids are label points carried from the extracted source geometry. Bounding boxes are computed from the included polygon coordinates. They are useful for fitting a map view, not for legal or surveying decisions.

| English | Bangla | Slug | Centroid (lng, lat) | Bounding box (min lng, min lat, max lng, max lat) |
| --- | --- | --- | --- | --- |
| Gaibandha Sadar | গাইবান্ধা সদর | `gaibandha-sadar` | 89.56664, 25.34975 | 89.43052, 25.22033, 89.74774, 25.44630 |
| Gobindaganj | গোবিন্দগঞ্জ | `gobindaganj` | 89.36915, 25.15710 | 89.18391, 25.04038, 89.53021, 25.25406 |
| Palashbari | পলাশবাড়ী | `palashbari` | 89.39677, 25.26361 | 89.25611, 25.18681, 89.53030, 25.31458 |
| Fulchhari | ফুলছড়ি | `fulchhari` | 89.65396, 25.25440 | 89.56105, 25.09471, 89.75633, 25.38710 |
| Sadullapur | সাদুল্লাপুর | `sadullapur` | 89.42638, 25.39474 | 89.33021, 25.29244, 89.52050, 25.50783 |
| Saghatta | সাঘাটা | `saghatta` | 89.56379, 25.12334 | 89.48586, 25.03792, 89.65601, 25.23780 |
| Sundarganj | সুন্দরগঞ্জ | `sundarganj` | 89.56390, 25.51005 | 89.40304, 25.39768, 89.70683, 25.64901 |

## Schema

Each upazila feature has a stable top-level `id` equal to its slug.

```json
{
  "type": "Feature",
  "id": "gobindaganj",
  "properties": {
    "name_en": "Gobindaganj",
    "name_bn": "গোবিন্দগঞ্জ",
    "slug": "gobindaganj",
    "admin_level": "ADM3",
    "district_en": "Gaibandha",
    "district_bn": "গাইবান্ধা",
    "division_en": "Rangpur",
    "centroid": [89.36915, 25.1571],
    "bbox": [89.18391, 25.04038, 89.53021, 25.25406]
  },
  "geometry": { "type": "Polygon", "coordinates": [] },
  "bbox": [89.18391, 25.04038, 89.53021, 25.25406]
}
```

TypeScript declarations are available in [`src/index.d.ts`](src/index.d.ts). Package exports map `./upazilas`, `./district`, `./metadata`, and `./types` to the corresponding files.

## Usage

### JavaScript / Node.js

```js
import { readFile } from "node:fs/promises";

const data = JSON.parse(
  await readFile(new URL("./data/gaibandha-upazilas.geojson", import.meta.url), "utf8")
);

for (const feature of data.features) {
  console.log(feature.properties.slug, feature.properties.name_bn);
}
```

Run the tested example with `node examples/node.mjs`.

### Browser fetch

```js
const response = await fetch("/data/gaibandha-upazilas.geojson");
if (!response.ok) throw new Error(`HTTP ${response.status}`);
const gaibandha = await response.json();
```

See [`examples/fetch.js`](examples/fetch.js). Serve the GeoJSON from your own site or CDN and keep the attribution below with the data or map credits.

### Python

```python
import json
from pathlib import Path

data = json.loads(Path("data/gaibandha-upazilas.geojson").read_text(encoding="utf-8"))
print([feature["properties"]["name_en"] for feature in data["features"]])
```

Run the tested example with `python3 examples/python.py`.

## Validation

```bash
npm test
# OK: 1 district, 7 upazilas, 1207 upazila vertices
```

The validator checks feature counts, exact English/Bangla spelling, slug order, closed rings, and coordinate range.

## Source and attribution

Boundary data: **Bangladesh Bureau of Statistics (BBS) / OCHA ROAP**, distributed through **geoBoundaries** gbOpen Bangladesh ADM2 and ADM3 datasets, boundary year represented **2020**.

- Dataset: https://data.humdata.org/dataset/administrative-boundaries-of-bangladesh-as-of-2015
- geoBoundaries: https://www.geoboundaries.org
- Licence: Creative Commons Attribution 3.0 Intergovernmental Organisations (**CC BY 3.0 IGO**)

Suggested credit:

> Gaibandha boundaries: Bangladesh Bureau of Statistics / OCHA ROAP via geoBoundaries, CC BY 3.0 IGO.

Changes made in this package: Gaibandha features were extracted, converted to standard GeoJSON FeatureCollections, and enriched with Bangla names, slugs, centroids, and bounding boxes. Boundary coordinates were not redrawn or invented.

This is open data for visualisation and application development. It is not an official survey product and should not be used to settle land, jurisdiction, or boundary disputes.

## Contributing

Corrections are welcome when they cite an authoritative source. See [CONTRIBUTING.md](CONTRIBUTING.md). Please do not submit hand-drawn boundary changes without source evidence and licence information.

## Licence

Boundary data is available under **CC BY 3.0 IGO** with attribution. See [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the exact scope.
