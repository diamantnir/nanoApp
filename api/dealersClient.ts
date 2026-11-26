import { API_BASE } from "../constants/apiConfig";
import type { RiskCityRow } from "./riskLocationsClient";
import type { MapMarker } from "../types/mapMarker";

type DealersResponse = {
  success: boolean;
  count?: number;
  dealers?: RiskCityRow[];
  message?: string;
};

/** Sample authorized dealers so the map is not empty before the API is seeded. */
export const SAMPLE_DEALER_CITIES: RiskCityRow[] = [
  {
    city: "Tel Aviv",
    country: "Israel",
    city_lat: 32.0853,
    city_lng: 34.7818,
    neighborhoods: [
      {
        name: "Rothschild Authorized Dealer",
        lat: 32.0658,
        lng: 34.7758,
        address: "Rothschild Blvd, Tel Aviv",
        phone: "+972-3-555-0100",
        hours: "Open until 20:00",
        schedule: "Mon–Sat 10:00–20:00 · Sun closed",
        website: "nanoclear.com",
      },
    ],
  },
  {
    city: "Athens",
    country: "Greece",
    city_lat: 37.9838,
    city_lng: 23.7275,
    neighborhoods: [
      {
        name: "Kolonaki Authorized Dealer",
        lat: 37.9794,
        lng: 23.743,
        address: "Skoufa, Kolonaki, Athens",
        phone: "+30-21-0555-0100",
        hours: "Open until 20:00",
        schedule: "Mon–Sat 10:00–20:00 · Sun closed",
        website: "nanoclear.com",
      },
    ],
  },
  {
    city: "Thessaloniki",
    country: "Greece",
    city_lat: 40.6401,
    city_lng: 22.9444,
    neighborhoods: [
      {
        name: "Aristotelous Authorized Dealer",
        lat: 40.632,
        lng: 22.9408,
        address: "Aristotelous Square, Thessaloniki",
        phone: "+30-23-1055-0100",
        hours: "Open until 20:00",
      },
    ],
  },
  {
    city: "Paris",
    country: "France",
    city_lat: 48.8566,
    city_lng: 2.3522,
    neighborhoods: [
      {
        name: "Place Vendôme Authorized Dealer",
        lat: 48.8674,
        lng: 2.3295,
        address: "Place Vendôme, Paris",
        phone: "+33-1-5555-0100",
        hours: "Open until 20:00",
      },
    ],
  },
  {
    city: "Lyon",
    country: "France",
    city_lat: 45.764,
    city_lng: 4.8357,
    neighborhoods: [
      {
        name: "Presqu'île Authorized Dealer",
        lat: 45.7578,
        lng: 4.832,
        address: "Rue de la République, Lyon",
        phone: "+33-4-5555-0100",
        hours: "Open until 20:00",
      },
    ],
  },
  {
    city: "Nice",
    country: "France",
    city_lat: 43.7102,
    city_lng: 7.262,
    neighborhoods: [
      {
        name: "Promenade Authorized Dealer",
        lat: 43.6951,
        lng: 7.2656,
        address: "Promenade des Anglais, Nice",
        phone: "+33-4-5555-0200",
        hours: "Open until 20:00",
      },
    ],
  },
];

function mergeDealerCities(a: RiskCityRow[], b: RiskCityRow[]): RiskCityRow[] {
  const map = new Map<string, RiskCityRow>();
  for (const c of [...a, ...b]) {
    map.set(`${c.city}::${c.country}`.toLowerCase(), c);
  }
  return [...map.values()];
}

/** One pin per dealer location (neighborhood coords, else the city center). */
export function dealersToMapMarkers(cities: RiskCityRow[]): MapMarker[] {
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
        out.push({
          id: `dealer::${c.city}::${c.country}::${name}`,
          label: name,
          coordinate: [lng, lat],
          subtitle: `${c.city}, ${c.country}`,
          kind: "dealer",
          dealerAddress: n.address,
          dealerPhone: n.phone,
          dealerHours: n.hours,
          dealerWebsite: n.website,
          dealerSchedule: n.schedule,
          dealerServices: n.services,
        });
      }
      continue;
    }
    const lng = Number(c.city_lng);
    const lat = Number(c.city_lat);
    if (!Number.isFinite(lng) || !Number.isFinite(lat)) continue;
    if (Math.abs(lat) < 1e-8 && Math.abs(lng) < 1e-8) continue;
    out.push({
      id: `dealer::${c.city}::${c.country}`,
      label: c.city,
      coordinate: [lng, lat],
      subtitle: c.country,
      kind: "dealer",
    });
  }
  return out;
}

/** GET /api/mapbox/dealers — separate from GET /api/risk-locations. */
export async function fetchDealerMarkers(): Promise<{
  success: boolean;
  markers: MapMarker[];
  message?: string;
}> {
  const url = `${API_BASE.replace(/\/$/, "")}/api/mapbox/dealers`;
  try {
    const res = await fetch(url, { headers: { Accept: "application/json" } });
    const text = await res.text();
    let parsed: DealersResponse;
    try {
      parsed = JSON.parse(text) as DealersResponse;
    } catch {
      return {
        success: true,
        markers: dealersToMapMarkers(SAMPLE_DEALER_CITIES),
        message: `Dealers: bad response ${res.status}`,
      };
    }
    if (!res.ok || !parsed.success || !Array.isArray(parsed.dealers)) {
      return {
        success: true,
        markers: dealersToMapMarkers(SAMPLE_DEALER_CITIES),
        message: parsed.message || `Dealers: HTTP ${res.status}`,
      };
    }
    return {
      success: true,
      markers: dealersToMapMarkers(mergeDealerCities(SAMPLE_DEALER_CITIES, parsed.dealers)),
    };
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Network error";
    return { success: true, markers: dealersToMapMarkers(SAMPLE_DEALER_CITIES), message: msg };
  }
}
