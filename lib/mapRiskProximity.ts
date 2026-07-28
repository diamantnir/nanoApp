import { USER_ZONE_RADIUS_METERS } from "../constants/mapZones";
import { haversineMeters } from "./haversineMeters";
import type { MapMarker } from "../types/mapMarker";

export type RiskZoneLevel = "HIGH RISK" | "MEDIUM RISK" | "LOW RISK";

/** Mirrors riskColors().haloRadiusMeters — keeps proximity check in sync with the drawn circle. */
function pinHaloMeters(score: number | undefined): number {
  const s = score ?? 100;
  if (s > 60) return 600;
  if (s >= 40) return 420;
  return 300;
}

/** True when the user's accuracy disk (center + radius) touches a catalog pin's actual halo. */
export function isUserInRiskZone(
  userLngLat: [number, number] | null | undefined,
  markers: MapMarker[],
): boolean {
  return getNearestRiskPin(userLngLat, markers) != null;
}

function riskScoreToLabel(score: number | undefined): RiskZoneLevel {
  const s = score ?? 100;
  if (s > 60) return "HIGH RISK";
  if (s >= 40) return "MEDIUM RISK";
  return "LOW RISK";
}

/** Closest risk pin within the user's combined reach radius, if any. */
export function getNearestRiskPin(
  userLngLat: [number, number] | null | undefined,
  markers: MapMarker[],
): MapMarker | null {
  if (!userLngLat) return null;
  const [ulng, ulat] = userLngLat;
  const pins = markers.filter(
    (m) => m.kind === "risk-city" || m.kind === "london-demo",
  );
  let best: MapMarker | null = null;
  let bestDist = Infinity;
  for (const m of pins) {
    const [plng, plat] = m.coordinate;
    const reach = USER_ZONE_RADIUS_METERS + pinHaloMeters(m.riskScore);
    const dist = haversineMeters(ulng, ulat, plng, plat);
    if (dist <= reach && dist < bestDist) {
      bestDist = dist;
      best = m;
    }
  }
  return best;
}

export function getNearestRiskZoneLabel(
  userLngLat: [number, number] | null | undefined,
  markers: MapMarker[],
): RiskZoneLevel | null {
  const pin = getNearestRiskPin(userLngLat, markers);
  if (!pin) return null;
  return riskScoreToLabel(pin.riskScore);
}
