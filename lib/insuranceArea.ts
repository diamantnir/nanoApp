import type { RiskCityRow } from "../api/riskLocationsClient";
import { haversineMeters } from "./haversineMeters";
import type { AreaLevel } from "./insuranceConfig";

export type AreaClassification = {
  level: AreaLevel;
  distanceKm: number;
  label: string;
};

type RiskPoint = { lat: number; lng: number; label: string };

function pointsFromCities(cities: RiskCityRow[]): RiskPoint[] {
  const points: RiskPoint[] = [];
  for (const city of cities) {
    const cityLat = Number(city.city_lat);
    const cityLng = Number(city.city_lng);
    if (Number.isFinite(cityLat) && Number.isFinite(cityLng) && !(cityLat === 0 && cityLng === 0)) {
      points.push({ lat: cityLat, lng: cityLng, label: `${city.city}, ${city.country}` });
    }
    for (const neighborhood of city.neighborhoods || []) {
      const lat = Number(neighborhood.lat);
      const lng = Number(neighborhood.lng);
      if (!Number.isFinite(lat) || !Number.isFinite(lng) || (lat === 0 && lng === 0)) continue;
      const name = neighborhood.name || neighborhood.local_name || city.city;
      points.push({ lat, lng, label: `${name}, ${city.city}` });
    }
  }
  return points;
}

/** Far / close / inside from the nearest listed risk city or neighborhood. */
export function classifyResidence(
  lat: number,
  lng: number,
  cities: RiskCityRow[],
  insideRadiusKm: number,
  closeRadiusKm: number,
): AreaClassification | null {
  const points = pointsFromCities(cities);
  if (!points.length || !Number.isFinite(lat) || !Number.isFinite(lng)) return null;

  let nearest = points[0];
  let nearestMeters = haversineMeters(lng, lat, nearest.lng, nearest.lat);
  for (const point of points.slice(1)) {
    const meters = haversineMeters(lng, lat, point.lng, point.lat);
    if (meters < nearestMeters) {
      nearest = point;
      nearestMeters = meters;
    }
  }

  const distanceKm = nearestMeters / 1000;
  let level: AreaLevel = "far";
  if (distanceKm <= insideRadiusKm) level = "inside";
  else if (distanceKm <= closeRadiusKm) level = "close";
  return { level, distanceKm, label: nearest.label };
}
