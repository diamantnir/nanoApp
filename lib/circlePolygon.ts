export type GeoJsonPolygon = {
  type: "Polygon";
  coordinates: [number, number][][];
};

/**
 * Approximate GeoJSON circle as a Polygon (WGS84), for Mapbox FillLayer halos.
 * Good enough for small radii (hundreds of meters).
 */
export function circlePolygon(
  center: [number, number],
  radiusMeters: number,
  steps = 72,
): GeoJsonPolygon {
  const [lng, lat] = center;
  const cosLat = Math.cos((lat * Math.PI) / 180) || 1e-6;
  const ring: [number, number][] = [];
  for (let i = 0; i <= steps; i++) {
    const angle = (i / steps) * Math.PI * 2;
    const dy = radiusMeters * Math.sin(angle);
    const dx = radiusMeters * Math.cos(angle);
    const dLat = dy / 111_320;
    const dLng = dx / (111_320 * cosLat);
    ring.push([lng + dLng, lat + dLat]);
  }
  return { type: "Polygon", coordinates: [ring] };
}
