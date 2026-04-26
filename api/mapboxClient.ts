import { API_BASE } from "../constants/apiConfig";

export type GeocodeResponse = {
  success: boolean;
  message?: string;
  data?: {
    type?: string;
    features?: { place_name?: string; text?: string }[];
  };
};

function buildUrl(path: string, params: Record<string, string | number | undefined>) {
  const u = new URL(`${API_BASE}/api/mapbox${path}`);
  for (const [k, v] of Object.entries(params)) {
    if (v != null && v !== "") u.searchParams.set(k, String(v));
  }
  return u.toString();
}

export async function getGeocodeReverse(lon: number, lat: number, language = "en") {
  const url = buildUrl("/geocode/reverse", { lon, lat, limit: 1, language });
  const res = await fetch(url);
  return (await res.json()) as GeocodeResponse;
}
