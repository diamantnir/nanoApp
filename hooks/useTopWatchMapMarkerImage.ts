import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useState } from "react";
import { images } from "../constants/images";
import { API_BASE } from "../constants/apiConfig";
import * as session from "../lib/session";
import { API_CONFIG, buildApiUrl } from "../lib/userApi";

type WatchRow = {
  value?: number;
  images?: string[];
  imageLinks?: string[];
};

function resolveWatchImageUrl(raw: string): string {
  const u = raw.trim();
  if (!u) return u;
  if (u.startsWith("http://") || u.startsWith("https://")) return u;
  if (u.startsWith("/")) return `${API_BASE.replace(/\/$/, "")}${u}`;
  return u;
}

function pickTopWatchImageUri(rows: unknown[]): string | null {
  const watches = rows.filter(
    (r): r is WatchRow => r != null && typeof r === "object",
  );
  if (watches.length === 0) return null;
  watches.sort((a, b) => (Number(b.value) || 0) - (Number(a.value) || 0));
  const top = watches[0]!;
  // Same resolution order as Home: local images[] then remote imageLinks[]
  const img = top.images?.find((u) => typeof u === "string" && u.trim().length > 0);
  const link = top.imageLinks?.find((u) => typeof u === "string" && u.trim().length > 0);
  const raw = img?.trim() || link?.trim();
  return raw ? resolveWatchImageUrl(raw) : null;
}

/**
 * Image URI for the map “you are here” puck: most expensive watch in the user’s
 * collection (from GET /api/user-watches/user/:id). Falls back to marketing hero watch.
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
