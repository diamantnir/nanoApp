const fromEnv = process.env.EXPO_PUBLIC_API_BASE?.replace(/\/$/, "");

/**
 * Backend that proxies Mapbox (see `/server`). Production: https://api.nanoclear.com
 * Local dev: EXPO_PUBLIC_API_BASE=http://YOUR_IP:5000
 */
export const API_BASE = fromEnv || "https://api.nanoclear.com";
