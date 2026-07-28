import { findNearestRiskCity, type RiskCityRow } from "../api/riskLocationsClient";
import type { MapMarker } from "../types/mapMarker";

export type CityRiskMapContextBuilt = {
  marker: MapMarker;
  riskCity: RiskCityRow | null;
  distanceKm: number | null;
};

/** Builds popup context for geocode, catalog city pins, and demo pins. */
export function buildCityRiskMapContext(
  marker: MapMarker,
  riskCities: RiskCityRow[],
): CityRiskMapContextBuilt {
  if (marker.kind === "risk-city") {
    const prefixMatch = marker.id.match(/^(.+)::(.+)::(.+)$/);
    if (prefixMatch) {
      const [, city, country, neighborhoodName] = prefixMatch;
      const row = riskCities.find((c) => c.city === city && c.country === country) ?? null;
      const nh = row?.neighborhoods?.find((n) => String(n.name) === neighborhoodName);
      const riskCity =
        row && nh
          ? { ...row, neighborhoods: [nh] }
          : row;
      const [lng, lat] = marker.coordinate;
      const nearest = findNearestRiskCity(lng, lat, riskCities);
      return {
        marker,
        riskCity: riskCity ?? nearest?.city ?? null,
        distanceKm: nearest != null ? nearest.distanceKm : null,
      };
    }

    const row =
      riskCities.find((c) => `${c.city}::${c.country}` === marker.id) ?? null;
    const [lng, lat] = marker.coordinate;
    const nearest = findNearestRiskCity(lng, lat, riskCities);
    return {
      marker,
      riskCity: row ?? nearest?.city ?? null,
      distanceKm: nearest != null ? nearest.distanceKm : null,
    };
  }

  const [lng, lat] = marker.coordinate;
  const nearest = findNearestRiskCity(lng, lat, riskCities);
  return {
    marker,
    riskCity: nearest?.city ?? null,
    distanceKm: nearest != null ? nearest.distanceKm : null,
  };
}
