const BASE = "https://api.mapbox.com";

function getToken() {
  const t = process.env.MAPBOX_ACCESS_TOKEN;
  if (!t || !String(t).trim()) {
    const e = new Error("Mapbox access token not configured. Set MAPBOX_ACCESS_TOKEN.");
    e.statusCode = 503;
    throw e;
  }
  return t.trim();
}

/**
 * @param {string} url
 * @returns {Promise<{ status: number, data: unknown }>}
 */
async function mapboxJson(url) {
  const res = await fetch(url, { method: "GET" });
  const data = await res.json().catch(() => ({}));
  return { status: res.status, data };
}

const mapboxService = {
  /**
   * @param {string} originPair  "lon,lat"
   * @param {string} destPair     "lon,lat"
   * @param {string} profile     e.g. "driving-traffic"
   * @param {{ language?: string }} [opts]
   */
  async getDirections(originPair, destPair, profile, opts = {}) {
    const token = getToken();
    const pathCoords = `${originPair.replace(/\s/g, "")};${destPair.replace(/\s/g, "")}`;
    const prof = String(profile || "driving-traffic").trim() || "driving-traffic";
    // Path must keep "lon,lat;lon,lat" — do not encode the whole segment (semicolon is the waypoint separator).
    const url = new URL(`${BASE}/directions/v5/mapbox/${prof}/${pathCoords}`);
    url.searchParams.set("access_token", token);
    url.searchParams.set("geometries", "geojson");
    if (opts.language) url.searchParams.set("language", String(opts.language));
    return mapboxJson(url.toString());
  },

  /**
   * @param {string} q
   * @param {string} sessionToken
   * @param {{ language?: string, country?: string, limit?: number }} [opts]
   */
  async searchSuggest(q, sessionToken, opts = {}) {
    const token = getToken();
    const url = new URL(`${BASE}/search/searchbox/v1/suggest`);
    url.searchParams.set("q", q);
    url.searchParams.set("session_token", String(sessionToken));
    url.searchParams.set("access_token", token);
    if (opts.language) url.searchParams.set("language", String(opts.language));
    if (opts.country) url.searchParams.set("country", String(opts.country));
    const limit =
      Number.isFinite(opts.limit) && opts.limit > 0
        ? Math.min(10, Math.floor(opts.limit))
        : 5;
    url.searchParams.set("limit", String(limit));
    return mapboxJson(url.toString());
  },

  /**
   * @param {string} mapboxId
   * @param {string} sessionToken
   */
  async searchRetrieve(mapboxId, sessionToken) {
    const token = getToken();
    const id = encodeURIComponent(String(mapboxId).replace(/^\s+|\s+$/g, ""));
    const url = new URL(`${BASE}/search/searchbox/v1/retrieve/${id}`);
    url.searchParams.set("session_token", String(sessionToken));
    url.searchParams.set("access_token", token);
    return mapboxJson(url.toString());
  },

  /**
   * @param {string} q
   * @param {{ country?: string, language?: string, limit?: number }} [opts]
   */
  async geocodeForward(q, opts = {}) {
    const token = getToken();
    const path = encodeURIComponent(q);
    const url = new URL(`${BASE}/geocoding/v5/mapbox.places/${path}.json`);
    url.searchParams.set("access_token", token);
    if (opts.country) url.searchParams.set("country", String(opts.country));
    if (opts.language) url.searchParams.set("language", String(opts.language));
    const limit =
      Number.isFinite(opts.limit) && opts.limit > 0
        ? Math.min(10, Math.floor(opts.limit))
        : 5;
    url.searchParams.set("limit", String(limit));
    return mapboxJson(url.toString());
  },

  /**
   * @param {number} lon
   * @param {number} lat
   * @param {{ language?: string, types?: string }} [opts]
   */
  async geocodeReverse(lon, lat, opts = {}) {
    const token = getToken();
    // v5 path is literal {longitude},{latitude}.json — comma must not be %2C-encoded.
    const pathCoords = `${Number(lon)},${Number(lat)}`;
    const url = new URL(`${BASE}/geocoding/v5/mapbox.places/${pathCoords}.json`);
    url.searchParams.set("access_token", token);
    if (opts.language) url.searchParams.set("language", String(opts.language));
    if (opts.types) url.searchParams.set("types", String(opts.types));
    return mapboxJson(url.toString());
  },
};

module.exports = mapboxService;
