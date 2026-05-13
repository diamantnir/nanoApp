import { useEffect, useState } from "react";
import {
  fetchRiskLocationCityMarkers,
  type RiskCityRow,
} from "../api/riskLocationsClient";
import type { MapMarker } from "../types/mapMarker";

export function useRiskCityMarkers() {
  const [markers, setMarkers] = useState<MapMarker[]>([]);
  const [cities, setCities] = useState<RiskCityRow[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const r = await fetchRiskLocationCityMarkers();
      if (cancelled) return;
      setLoaded(true);
      if (r.success) {
        setMarkers(r.markers);
        setCities(r.cities);
        setError(null);
      } else {
        setMarkers([]);
        setCities([]);
        setError(r.message ?? "Risk locations unavailable");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return { markers, cities, error, loaded };
}
