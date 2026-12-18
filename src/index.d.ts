export type Position = [longitude: number, latitude: number];
export type BBox = [minLongitude: number, minLatitude: number, maxLongitude: number, maxLatitude: number];
export interface UpazilaProperties {
  name_en: string; name_bn: string; slug: string; admin_level: "ADM3";
  district_en: "Gaibandha"; district_bn: "গাইবান্ধা"; division_en: "Rangpur";
  centroid: Position; bbox: BBox;
}
export interface DistrictProperties {
  name_en: "Gaibandha"; name_bn: "গাইবান্ধা"; slug: "gaibandha"; admin_level: "ADM2";
  division_en: "Rangpur"; centroid: Position; bbox: BBox;
}
export interface PolygonGeometry { type: "Polygon"; coordinates: Position[][] }
export interface MultiPolygonGeometry { type: "MultiPolygon"; coordinates: Position[][][] }
export interface Feature<P> { type: "Feature"; id: string; properties: P; geometry: PolygonGeometry | MultiPolygonGeometry; bbox: BBox }
export interface FeatureCollection<P> { type: "FeatureCollection"; features: Array<Feature<P>> }
