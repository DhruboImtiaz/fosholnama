/**
 * Market hub positions on the curated Bangladesh location map.
 * Projection matches Wikimedia Module:Location map/data/Bangladesh
 * (File:Bangladesh adm location map.svg).
 *
 * Bounds: west 87.8°E → east 92.9°E, north 26.8°N → south 20.5°N
 * Asset: /maps/bangladesh-adm.png (bundled locally — no runtime map APIs).
 */

export const MAP_BOUNDS = {
  west: 87.8,
  east: 92.9,
  north: 26.8,
  south: 20.5,
} as const;

export type MapPoint = {
  id: string;
  nameEn: string;
  nameBn: string;
  lat: number;
  lon: number;
  /** Label offset in % of map box (positive y = down). */
  labelDx: number;
  labelDy: number;
  /** Prefer left/right/center text anchor for denser areas. */
  anchor: "start" | "middle" | "end";
};

/** Convert WGS84 to percent of map image (0–100). */
export function projectToPercent(lat: number, lon: number) {
  const x =
    ((lon - MAP_BOUNDS.west) / (MAP_BOUNDS.east - MAP_BOUNDS.west)) * 100;
  const y =
    ((MAP_BOUNDS.north - lat) / (MAP_BOUNDS.north - MAP_BOUNDS.south)) * 100;
  return {
    x: Math.min(98, Math.max(2, x)),
    y: Math.min(98, Math.max(2, y)),
  };
}

export const MARKET_MAP_POINTS: readonly MapPoint[] = [
  {
    id: "rangpur",
    nameEn: "Rangpur",
    nameBn: "রংপুর",
    lat: 25.7439,
    lon: 89.2752,
    labelDx: 0,
    labelDy: -3.6,
    anchor: "middle",
  },
  {
    id: "dinajpur",
    nameEn: "Dinajpur",
    nameBn: "দিনাজপুর",
    lat: 25.6279,
    lon: 88.6332,
    labelDx: -3.2,
    labelDy: -1.2,
    anchor: "end",
  },
  {
    id: "naogaon",
    nameEn: "Naogaon",
    nameBn: "নওগাঁ",
    lat: 24.8134,
    lon: 88.9318,
    labelDx: -3.4,
    labelDy: 0.4,
    anchor: "end",
  },
  {
    id: "bogura",
    nameEn: "Bogura",
    nameBn: "বগুড়া",
    lat: 24.8465,
    lon: 89.377,
    labelDx: 3.2,
    labelDy: -1.4,
    anchor: "start",
  },
  {
    id: "rajshahi",
    nameEn: "Rajshahi",
    nameBn: "রাজশাহী",
    lat: 24.3745,
    lon: 88.6042,
    labelDx: -3.4,
    labelDy: 1.8,
    anchor: "end",
  },
  {
    id: "mymensingh",
    nameEn: "Mymensingh",
    nameBn: "ময়মনসিংহ",
    lat: 24.7471,
    lon: 90.4203,
    labelDx: 3.4,
    labelDy: -1.2,
    anchor: "start",
  },
  {
    id: "kushtia",
    nameEn: "Kushtia",
    nameBn: "কুষ্টিয়া",
    lat: 23.9013,
    lon: 89.12,
    labelDx: -3.4,
    labelDy: 1.6,
    anchor: "end",
  },
  {
    id: "dhaka",
    nameEn: "Dhaka",
    nameBn: "ঢাকা",
    lat: 23.8103,
    lon: 90.4125,
    labelDx: 3.5,
    labelDy: 1.4,
    anchor: "start",
  },
  {
    id: "chattogram",
    nameEn: "Chattogram",
    nameBn: "চট্টগ্রাম",
    lat: 22.3569,
    lon: 91.7832,
    labelDx: 3.4,
    labelDy: 1.6,
    anchor: "start",
  },
] as const;

export function priceHeatColor(
  wholesale: number,
  min: number,
  max: number,
  alpha = 0.45,
): string {
  const t = max === min ? 0.5 : (wholesale - min) / (max - min);
  const r = Math.round(210 - t * 140);
  const g = Math.round(232 - t * 90);
  const b = Math.round(220 - t * 110);
  return `rgba(${r},${g},${b},${alpha})`;
}
