import json
from pathlib import Path
data = json.loads((Path(__file__).parents[1] / "data/gaibandha-upazilas.geojson").read_text(encoding="utf-8"))
for feature in data["features"]:
    p = feature["properties"]
    print(p["slug"], p["name_en"], p["name_bn"])
