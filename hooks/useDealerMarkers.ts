import { useEffect, useState } from "react";
import { fetchDealerMarkers } from "../api/dealersClient";
import type { MapMarker } from "../types/mapMarker";

export function useDealerMarkers() {
  const [markers, setMarkers] = useState<MapMarker[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const r = await fetchDealerMarkers();
      if (cancelled) return;
      setLoaded(true);
      setMarkers(r.success ? r.markers : []);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return { markers, loaded };
}
