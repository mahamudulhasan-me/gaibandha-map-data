// Browser example. Replace the URL with your deployed copy of the GeoJSON file.
const response = await fetch("/data/gaibandha-upazilas.geojson");
if (!response.ok) throw new Error(`HTTP ${response.status}`);
const gaibandha = await response.json();
console.log(gaibandha.features.map(f => f.properties.name_bn));
