import { API_BASE } from "../constants/apiConfig";

/** Mapbox geocoding v5 feature, or v6 GeoJSON feature (labels under `properties`). */
export type GeocodeFeature = {
  place_name?: string;
  text?: string;
  geometry?: {
    type?: string;
    coordinates?: number[];
  };
  properties?: {
    full_address?: string;
    name?: string;
    name_preferred?: string;
    place_formatted?: string;
    /** v6: country, region, place, locality, street, address, … */
    feature_type?: string;
    context?: {
      place?: { name?: string };
      locality?: { name?: string };
      district?: { name?: string };
      region?: { name?: string };
      neighborhood?: { name?: string };
      country?: { name?: string };
    };
  };
};

export type GeocodeResponse = {
  success: boolean;
  message?: string;
  data?: {
    type?: string;
    features?: GeocodeFeature[];
  };
};

/** Prefer cities/places over hyper-local streets (e.g. "London" vs "London St, Sderot"). */
const FEATURE_TYPE_RANK: Record<string, number> = {
  country: 100,
  region: 85,
  district: 75,
  place: 70,
  locality: 68,
  neighborhood: 55,
  postcode: 45,
  block: 35,
  address: 12,
  street: 12,
};

function featureTypeRank(feature: GeocodeFeature): number {
  const t = feature.properties?.feature_type;
  const key = typeof t === "string" ? t.toLowerCase() : "";
  if (key in FEATURE_TYPE_RANK) {
    return FEATURE_TYPE_RANK[key]!;
  }
  return 30;
}

function pickBestForwardGeocodeFeature(
  features: GeocodeFeature[] | undefined,
  query: string,
): GeocodeFeature | undefined {
  if (!features?.length) return undefined;
  const q = query.trim().toLowerCase();
  const tokens = q.split(/\s+/).filter(Boolean);
  const singlePlaceLike = tokens.length <= 2 && !/\d/.test(q);

  const scored = features.map((f, idx) => {
    const p = f.properties ?? {};
    const ftRaw = typeof p.feature_type === "string" ? p.feature_type.toLowerCase() : "";
    const name = String(p.name ?? p.name_preferred ?? f.text ?? "").toLowerCase();
    const placeFmt = String(p.place_formatted ?? "").toLowerCase();
    let score = featureTypeRank(f) - idx * 0.15;

    if (singlePlaceLike && q) {
      if (name === q) score += 80;
      else if (name.startsWith(`${q},`) || name.startsWith(`${q} `)) score += 55;
      if (placeFmt.includes("united kingdom") || placeFmt.includes("england")) {
        if (q === "london") score += 35;
      }
      if (placeFmt.includes("italy") && q === "rome") score += 35;
      if (ftRaw === "street" || ftRaw === "address") score -= 70;
      if (ftRaw === "street" && name.includes(q) && name !== q) score -= 40;
    }

    return { f, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored[0]?.f;
}

function featureCenter(f: GeocodeFeature | undefined): [number, number] | null {
  if (!f) return null;
  const c = "geometry" in f ? f.geometry?.coordinates : undefined;
  if (!Array.isArray(c) || c.length < 2) return null;
  const lng = Number(c[0]);
  const lat = Number(c[1]);
  if (!Number.isFinite(lng) || !Number.isFinite(lat)) return null;
  return [lng, lat];
}

function featureLabel(f: GeocodeFeature | undefined): string | null {
  if (!f) return null;
  if (typeof f.place_name === "string" && f.place_name) return f.place_name;
  const p = f.properties;
  if (p?.full_address) return p.full_address;
  if (p?.name != null && p?.place_formatted) return `${p.name}, ${p.place_formatted}`;
  if (p?.name) return p.name;
  return null;
}

/** First feature center [lng, lat] from Mapbox Geocoding `features` (v5). */
export function geocodeFirstFeatureCenter(
  data: GeocodeResponse["data"] | undefined,
): [number, number] | null {
  return featureCenter(data?.features?.[0]);
}

/** Center of the best-matching feature for forward search (v5/v6). */
export function geocodeBestForwardCenter(
  data: GeocodeResponse["data"] | undefined,
  originalQuery: string,
): [number, number] | null {
  const best = pickBestForwardGeocodeFeature(data?.features, originalQuery);
  return featureCenter(best);
}

/** Readable label from Mapbox v5 (`place_name`) or v6 (`properties.*`). */
export function geocodeFirstFeatureLabel(data: GeocodeResponse["data"] | undefined): string | null {
  return featureLabel(data?.features?.[0]);
}

/**
 * Short place name for the user puck (e.g. "Tel Aviv", "London") — prefers place/locality
 * over full street addresses.
 */
export function geocodeShortPlaceLabel(data: GeocodeResponse["data"] | undefined): string | null {
  const features = data?.features;
  if (!features?.length) return null;

  const preferred = [...features].sort(
    (a, b) => featureTypeRank(b) - featureTypeRank(a),
  );

  const shortFromFeature = (f: GeocodeFeature): string | null => {
    const ctx = f.properties?.context;
    const fromContext =
      ctx?.place?.name?.trim() ||
      ctx?.locality?.name?.trim() ||
      ctx?.district?.name?.trim() ||
      ctx?.neighborhood?.name?.trim() ||
      ctx?.region?.name?.trim();

    const ft = String(f.properties?.feature_type ?? "").toLowerCase();
    const isPlaceLike =
      ft === "place" ||
      ft === "locality" ||
      ft === "district" ||
      ft === "neighborhood" ||
      ft === "region";

    const fromProps =
      f.properties?.name_preferred?.trim() ||
      f.properties?.name?.trim() ||
      f.text?.trim();

    // For street/address hits, prefer the containing city from context.
    if (!isPlaceLike && fromContext) return fromContext;
    if (fromProps && isPlaceLike) return fromProps;
    if (fromContext) return fromContext;
    if (fromProps) return fromProps;

    // v5 / fallback: "Tel Aviv, Israel" → "Tel Aviv"
    const long =
      (typeof f.place_name === "string" && f.place_name.trim()) ||
      f.properties?.full_address?.trim() ||
      f.properties?.place_formatted?.trim() ||
      "";
    if (!long) return null;
    const head = long.split(",")[0]?.trim();
    return head || null;
  };

  for (const f of preferred) {
    const ft = String(f.properties?.feature_type ?? "").toLowerCase();
    if ((ft === "street" || ft === "address") && preferred.length > 1) continue;
    const short = shortFromFeature(f);
    if (short) return short;
  }

  return shortFromFeature(features[0]!);
}

export function geocodeBestForwardLabel(
  data: GeocodeResponse["data"] | undefined,
  originalQuery: string,
): string | null {
  const best = pickBestForwardGeocodeFeature(data?.features, originalQuery);
  const label = featureLabel(best);
  if (label) return label;
  return geocodeFirstFeatureLabel(data);
}

/** Path after host (no leading slash). Default matches local Express `app.use('/api/mapbox', ...)`. */
const MAPBOX_PATH =
  process.env.EXPO_PUBLIC_MAPBOX_API_PREFIX?.replace(/^\/|\/$/g, "") ||
  "api/mapbox";

function buildUrl(path: string, params: Record<string, string | number | undefined>) {
  const base = `${API_BASE.replace(/\/$/, "")}/${MAPBOX_PATH}`;
  const u = new URL(`${base}${path}`);
  for (const [k, v] of Object.entries(params)) {
    if (v != null && v !== "") u.searchParams.set(k, String(v));
  }
  return u.toString();
}

/** Reverse geocode via nanoApi → Mapbox. `lon`/`lat` are WGS84 (e.g. from `expo-location`). */
export async function getGeocodeReverse(
  lon: number,
  lat: number,
  language = "en",
  types?: string,
): Promise<GeocodeResponse> {
  const url = buildUrl("/geocode/reverse", {
    lon,
    lat,
    limit: 5,
    language,
    ...(types ? { types } : {}),
  });
  try {
    const res = await fetch(url);
    const text = await res.text();
    let data: GeocodeResponse;
    try {
      data = JSON.parse(text) as GeocodeResponse;
    } catch {
      return {
        success: false,
        message: `Bad response ${res.status} from API (not JSON). Is /${MAPBOX_PATH} deployed on ${API_BASE}?`,
      };
    }
    if (!res.ok) {
      return {
        success: false,
        message:
          data.message || `API error ${res.status}: ${text.slice(0, 120)}`,
      };
    }
    return data;
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Network error";
    return { success: false, message: `${msg} (${API_BASE})` };
  }
}

/** Prefer city / locality names for the under-puck label. */
export const GEOCODE_PLACE_LABEL_TYPES = "place,locality,neighborhood,district";

/** Map search: administrative areas only — excludes street & address so "London" → city, not "London St". */
export const GEOCODE_PLACE_FIRST_TYPES =
  "country,region,postcode,district,place,locality,neighborhood";

/** Forward geocode (place search) via nanoApi → Mapbox. */
export async function getGeocodeForward(
  q: string,
  language = "en",
  limit = 10,
): Promise<GeocodeResponse> {
  const query = q.trim();
  if (!query) {
    return { success: false, message: "Search text is required" };
  }

  async function doFetch(
    types: string | undefined,
  ): Promise<GeocodeResponse> {
    const url = buildUrl("/geocode/forward", {
      q: query,
      limit,
      language,
      ...(types ? { types } : {}),
    });
    try {
      const res = await fetch(url);
      const text = await res.text();
      let data: GeocodeResponse;
      try {
        data = JSON.parse(text) as GeocodeResponse;
      } catch {
        return {
          success: false,
          message: `Bad response ${res.status} from API (not JSON). Is /${MAPBOX_PATH} deployed on ${API_BASE}?`,
        };
      }
      if (!res.ok) {
        return {
          success: false,
          message:
            data.message || `API error ${res.status}: ${text.slice(0, 120)}`,
        };
      }
      return data;
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Network error";
      return { success: false, message: `${msg} (${API_BASE})` };
    }
  }

  const placeFirst = await doFetch(GEOCODE_PLACE_FIRST_TYPES);
  if (placeFirst.success && (placeFirst.data?.features?.length ?? 0) > 0) {
    return placeFirst;
  }
  return doFetch(undefined);
}
