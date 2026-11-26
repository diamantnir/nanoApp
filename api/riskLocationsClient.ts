import { API_BASE } from "../constants/apiConfig";
import {
  filterRiskCities,
  neighborhoodWatchTheftRisk,
  type MapFiltersState,
} from "../lib/mapFilters";
import type { MapMarker, MapMarkerDetailRow } from "../types/mapMarker";

export type RiskNeighborhoodFilterData = {
  watch_theft_risk?: number;
  common_stolen_watches?: string[];
  watch_theft_methods?: string[];
  peak_hours?: string;
  environment?: string[];
  incident_volume?: number;
  incident_volume_period?: string;
};

export type RiskNeighborhood = {
  lat?: number;
  lng?: number;
  name?: string;
  local_name?: string;
  district?: string;
  description?: string;
  risk_level?: string;
  crime_types?: string[];
  filter_data?: RiskNeighborhoodFilterData;
  address?: string;
  phone?: string;
  hours?: string;
  website?: string;
  schedule?: string;
  services?: string[];
};

/**
 * One city row from GET /api/risk-locations (public). Same lat/lng as
 * GET /api/risk-locations/admin, which requires auth and is not suitable
 * for the mobile app.
 */
export type RiskCityRow = {
  city: string;
  country: string;
  city_lat: number;
  city_lng: number;
  neighborhoods?: RiskNeighborhood[];
};
type RiskLocationsResponse = {
  success: boolean;
  count?: number;
  data?: RiskCityRow[];
  message?: string;
};

function haversineKm(lon1: number, lat1: number, lon2: number, lat2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(a)));
}

/**
 * Closest risk-catalog city center to a map point (e.g. geocoded search pin).
 */
export function findNearestRiskCity(
  lng: number,
  lat: number,
  cities: RiskCityRow[],
  maxKm = 250,
): { city: RiskCityRow; distanceKm: number } | null {
  let best: RiskCityRow | null = null;
  let bestD = Infinity;
  for (const c of cities) {
    const clng = Number(c.city_lng);
    const clat = Number(c.city_lat);
    if (!Number.isFinite(clng) || !Number.isFinite(clat)) continue;
    const d = haversineKm(lng, lat, clng, clat);
    if (d < bestD && d <= maxKm) {
      bestD = d;
      best = c;
    }
  }
  if (!best) return null;
  return { city: best, distanceKm: bestD };
}

/** Average watch_theft_risk across neighborhoods (uses filter_data + fallbacks). */
function computeCityRiskScore(city: RiskCityRow): number {
  const nh = Array.isArray(city.neighborhoods) ? city.neighborhoods : [];
  if (nh.length === 0) return 0;
  const scores = nh.map(neighborhoodWatchTheftRisk);
  return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
}

function neighborhoodRiskScore(n: RiskNeighborhood): number {
  return neighborhoodWatchTheftRisk(n);
}

function riskCityDetailRows(c: RiskCityRow): MapMarkerDetailRow[] {
  const rows: MapMarkerDetailRow[] = [
    { label: "Country", value: c.country || "—" },
    {
      label: "City center (lat, lng)",
      value: `${Number(c.city_lat).toFixed(4)}, ${Number(c.city_lng).toFixed(4)}`,
    },
  ];
  const nh = Array.isArray(c.neighborhoods) ? c.neighborhoods : [];
  rows.push({
    label: "Neighborhood pins",
    value: nh.length ? String(nh.length) : "—",
  });
  if (nh.length > 0) {
    const names = nh
      .map((x) => (x?.name ? String(x.name) : ""))
      .filter(Boolean)
      .slice(0, 16);
    if (names.length) {
      rows.push({
        label: "Areas sampled",
        value: names.join(", "),
      });
    }
  }
  rows.push({
    label: "Source",
    value: "Risk locations API · city coverage",
  });
  return rows;
}

/** Pin count after popup filters (one pin per neighborhood with coords, or city center). */
export function countFilteredRiskMapMarkers(
  cities: RiskCityRow[],
  filters: MapFiltersState,
): number {
  return riskCitiesToMapMarkers(filterRiskCities(cities, filters)).length;
}

export function riskCitiesToMapMarkers(cities: RiskCityRow[]): MapMarker[] {
  const out: MapMarker[] = [];
  for (const c of cities) {
    const nh = Array.isArray(c.neighborhoods) ? c.neighborhoods : [];
    const withCoords = nh.filter(
      (n) => Number.isFinite(Number(n.lng)) && Number.isFinite(Number(n.lat)),
    );

    if (withCoords.length > 0) {
      for (const n of withCoords) {
        const lng = Number(n.lng);
        const lat = Number(n.lat);
        if (Math.abs(lat) < 1e-8 && Math.abs(lng) < 1e-8) continue;
        const name = n.name ? String(n.name) : c.city;
        const id = `${c.city}::${c.country}::${name}`;
        const slice: RiskCityRow = { ...c, neighborhoods: [n] };
        out.push({
          id,
          label: name,
          coordinate: [lng, lat],
          subtitle: c.country,
          kind: "risk-city",
          riskScore: neighborhoodRiskScore(n),
          details: riskCityDetailRows(slice),
        });
      }
      continue;
    }

    const lng = Number(c.city_lng);
    const lat = Number(c.city_lat);
    if (!Number.isFinite(lng) || !Number.isFinite(lat)) continue;
    if (Math.abs(lat) < 1e-8 && Math.abs(lng) < 1e-8) continue;
    const id = `${c.city}::${c.country}`;
    const label = nh.length > 0 ? `${c.city} (${nh.length})` : c.city;
    out.push({
      id,
      label,
      coordinate: [lng, lat],
      subtitle: c.country,
      kind: "risk-city",
      riskScore: computeCityRiskScore(c),
      details: riskCityDetailRows(c),
    });
  }
  return out;
}

/** City-center pins + raw rows for nearest-city lookup. */
export async function fetchRiskLocationCityMarkers(): Promise<{
  success: boolean;
  markers: MapMarker[];
  cities: RiskCityRow[];
  message?: string;
}> {
  const url = `${API_BASE.replace(/\/$/, "")}/api/risk-locations`;
  try {
    const res = await fetch(url, {
      headers: { Accept: "application/json" },
    });
    const text = await res.text();
    let parsed: RiskLocationsResponse;
    try {
      parsed = JSON.parse(text) as RiskLocationsResponse;
    } catch {
      return {
        success: false,
        markers: [],
        cities: [],
        message: `Risk locations: bad response ${res.status} (not JSON).`,
      };
    }
    if (!res.ok || !parsed.success || !Array.isArray(parsed.data)) {
      return {
        success: false,
        markers: [],
        cities: [],
        message:
          parsed.message ||
          `Risk locations: ${res.ok ? "invalid payload" : `HTTP ${res.status}`}`,
      };
    }
    const cities = parsed.data;
    return { success: true, markers: riskCitiesToMapMarkers(cities), cities };
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Network error";
    return { success: false, markers: [], cities: [], message: `${msg} (${API_BASE})` };
  }
}
