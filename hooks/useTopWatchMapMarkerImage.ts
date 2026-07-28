import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useState } from "react";
import { images } from "../constants/images";
import { API_BASE } from "../constants/apiConfig";
import * as session from "../lib/session";
import { API_CONFIG, buildApiUrl } from "../lib/userApi";

function resolveWatchImageUrl(raw: string): string {
  const u = raw.trim();
  if (!u) return u;
  if (u.startsWith("http://") || u.startsWith("https://") || u.startsWith("file:"))
    return u;
  if (u.startsWith("/")) return `${API_BASE.replace(/\/$/, "")}${u}`;
  return u;
}

function firstImageFromList(arr: unknown): string | null {
  if (!Array.isArray(arr)) return null;
  for (const item of arr) {
    if (typeof item === "string") {
      const s = item.trim();
      if (s.length > 0) return s;
    }
    if (item != null && typeof item === "object" && "url" in item) {
      const u = (item as { url?: unknown }).url;
      if (typeof u === "string") {
        const s = u.trim();
        if (s.length > 0) return s;
      }
    }
  }
  return null;
}

function pickTopWatchImageUri(rows: unknown[]): string | null {
  type Norm = { value: number; raw: string | null };
  const watches: Norm[] = [];
  for (const r of rows) {
    if (r == null || typeof r !== "object") continue;
    const rec = r as Record<string, unknown>;
    const w =
      rec.watch != null && typeof rec.watch === "object"
        ? (rec.watch as Record<string, unknown>)
        : rec;
    const raw =
      firstImageFromList(w.images) ??
      firstImageFromList(w.imageLinks) ??
      (typeof w.image === "string" && w.image.trim() ? w.image.trim() : null);
    watches.push({
      value: Number(w.value) || 0,
      raw,
    });
  }
  if (watches.length === 0) return null;
  watches.sort((a, b) => b.value - a.value);
  for (const watch of watches) {
    if (watch.raw) return resolveWatchImageUrl(watch.raw);
  }
  return null;
}

/**
 * Image URI for the map “you are here” puck: highest-value watch in the user’s
 * collection that has an image (from GET /api/user-watches/user/:id). Falls back to hero watch.
 * Refreshes when the map screen gains focus.
 */
export function useTopWatchMapMarkerImage(): string {
  const [uri, setUri] = useState<string>(images.heroWatch);

  const refresh = useCallback(async () => {
    const uid = await session.getUserId();
    if (!uid) {
      setUri(images.heroWatch);
      return;
    }
    try {
      const res = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.USER_WATCHES.BY_USER(uid)));
      const data = (await res.json()) as { success?: boolean; data?: unknown[] };
      if (!data.success || !Array.isArray(data.data)) {
        setUri(images.heroWatch);
        return;
      }
      const picked = pickTopWatchImageUri(data.data);
      setUri(picked ?? images.heroWatch);
    } catch {
      setUri(images.heroWatch);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      void refresh();
    }, [refresh]),
  );

  return uri;
}
