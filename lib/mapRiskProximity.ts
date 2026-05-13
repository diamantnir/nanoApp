import {
  BACKEND_PIN_HALO_RADIUS_METERS,
  USER_ZONE_RADIUS_METERS,
} from "../constants/mapZones";
import { haversineMeters } from "./haversineMeters";
import type { MapMarker } from "../types/mapMarker";

/** True when the user's accuracy disk (center + radius) touches a catalog pin's halo. */
export function isUserInRiskZone(
  userLngLat: [number, number] | null | undefined,
  markers: MapMarker[],
): boolean {
  if (!userLngLat) return false;
  const [ulng, ulat] = userLngLat;
  const pins = markers.filter(
    (m) => m.kind === "risk-city" || m.kind === "london-demo",
  );
  const reach = USER_ZONE_RADIUS_METERS + BACKEND_PIN_HALO_RADIUS_METERS;
  for (const m of pins) {
    const [plng, plat] = m.coordinate;
    if (haversineMeters(ulng, ulat, plng, plat) <= reach) return true;
  }
  return false;
}
