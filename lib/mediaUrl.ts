import { API_BASE } from "../constants/apiConfig";

/** Resolve relative API media paths to full URLs for Image components. */
export function resolveMediaUrl(url?: string | null): string | null {
  if (!url) return null;
  if (
    url.startsWith("http://") ||
    url.startsWith("https://") ||
    url.startsWith("file://") ||
    url.startsWith("content://")
  ) {
    return url;
  }
  const base = API_BASE.replace(/\/$/, "");
  return `${base}${url.startsWith("/") ? url : `/${url}`}`;
}
