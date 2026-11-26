import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { RiskCityRow } from "../../api/riskLocationsClient";
import { classifyResidence } from "../../lib/insuranceArea";
import {
  DEFAULT_INSURANCE_CONFIG,
  fetchInsuranceConfig,
  type AreaLevel,
  type InsuranceConfig,
  type InsuranceWatch,
} from "../../lib/insuranceConfig";
import { resolveMediaUrl } from "../../lib/mediaUrl";
import * as session from "../../lib/session";
import type { InsuranceFocusWatch } from "../../navigation/types";
import { API_CONFIG, buildApiUrl } from "../../lib/userApi";

type AreaSource = "auto" | "manual" | null;

type InsuranceContextValue = {
  config: InsuranceConfig;
  loading: boolean;
  loadError: string | null;
  watches: InsuranceWatch[];
  importedCount: number;
  setWatchValue: (key: string, value: number) => void;
  setWatchYear: (key: string, year: string) => void;
  removeWatch: (key: string) => void;
  addWatch: (watch: InsuranceWatch) => void;
  placeLabel: string;
  area: AreaLevel | null;
  areaSource: AreaSource;
  nearestRiskLabel: string;
  distanceKm: number | null;
  setAreaManual: (area: AreaLevel) => void;
  applyPlace: (place: { label: string; lat: number; lng: number }, cities: RiskCityRow[]) => void;
  clearPlace: () => void;
  chooseOutside: () => void;
  flightTierId: string | null;
  setFlightTierId: (id: string) => void;
  securityId: string | null;
  setSecurityId: (id: string) => void;
  resetAnswers: () => void;
};

const InsuranceContext = createContext<InsuranceContextValue | null>(null);

type ApiWatch = {
  _id?: string;
  name?: string;
  model?: string;
  value?: number;
  year?: number;
  brandId?: { name?: string } | string;
  images?: string[];
  imageLinks?: string[];
};

function brandName(brandId: ApiWatch["brandId"]): string {
  if (brandId && typeof brandId === "object" && brandId.name) return brandId.name;
  return "";
}

function focusToWatch(focus: InsuranceFocusWatch): InsuranceWatch {
  return {
    key: focus.id || "focused-watch",
    brand: focus.brand || "",
    name: focus.name || focus.model || "Watch",
    model: focus.model || "",
    year: focus.year ? String(focus.year) : "",
    value: Number(focus.value) || 0,
    image: focus.image,
  };
}

function toInsuranceWatch(watch: ApiWatch, index: number): InsuranceWatch | null {
  const name = String(watch.name || watch.model || "").trim();
  if (!name && !watch._id) return null;
  const image = resolveMediaUrl(watch.images?.[0] || watch.imageLinks?.[0] || null);
  return {
    key: watch._id || `watch-${index}`,
    brand: brandName(watch.brandId),
    name: name || "Watch",
    model: String(watch.model || ""),
    year: watch.year ? String(watch.year) : "",
    value: Number(watch.value) || 0,
    image: image || undefined,
  };
}

export function InsuranceProvider({
  children,
  initialWatch,
}: {
  children: ReactNode;
  initialWatch?: InsuranceFocusWatch;
}) {
  const [config, setConfig] = useState<InsuranceConfig>(DEFAULT_INSURANCE_CONFIG);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [watches, setWatches] = useState<InsuranceWatch[]>(() =>
    initialWatch ? [focusToWatch(initialWatch)] : [],
  );
  const [placeLabel, setPlaceLabel] = useState("");
  const [area, setArea] = useState<AreaLevel | null>(null);
  const [areaSource, setAreaSource] = useState<AreaSource>(null);
  const [nearestRiskLabel, setNearestRiskLabel] = useState("");
  const [distanceKm, setDistanceKm] = useState<number | null>(null);
  const [flightTierId, setFlightTierId] = useState<string | null>(null);
  const [securityId, setSecurityId] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [nextConfig, userId] = await Promise.all([fetchInsuranceConfig(), session.getUserId()]);
        if (cancelled) return;
        setConfig(nextConfig);
        if (initialWatch || !userId) return;
        const res = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.USER_WATCHES.BY_USER(userId)));
        const data = (await res.json()) as { success?: boolean; data?: ApiWatch[] };
        if (!res.ok || !data.success || !Array.isArray(data.data)) {
          if (!cancelled) setLoadError("Could not load your watches");
          return;
        }
        const imported = data.data
          .map(toInsuranceWatch)
          .filter((watch): watch is InsuranceWatch => watch != null);
        if (!cancelled) setWatches(imported);
      } catch {
        if (!cancelled) setLoadError("Could not load your watches");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const value = useMemo<InsuranceContextValue>(
    () => ({
      config,
      loading,
      loadError,
      watches,
      importedCount: watches.filter((watch) => !watch.manual).length,
      setWatchValue: (key, next) => {
        setWatches((current) => current.map((watch) => (watch.key === key ? { ...watch, value: next } : watch)));
      },
      setWatchYear: (key, year) => {
        setWatches((current) => current.map((watch) => (watch.key === key ? { ...watch, year } : watch)));
      },
      removeWatch: (key) => {
        setWatches((current) => current.filter((watch) => watch.key !== key));
      },
      addWatch: (watch) => setWatches((current) => [...current, watch]),
      placeLabel,
      area,
      areaSource,
      nearestRiskLabel,
      distanceKm,
      setAreaManual: (next) => {
        setArea(next);
        setAreaSource("manual");
      },
      applyPlace: (place, cities) => {
        setPlaceLabel(place.label);
        const hit = classifyResidence(
          place.lat,
          place.lng,
          cities,
          config.insideRadiusKm,
          config.closeRadiusKm,
        );
        if (!hit) {
          setDistanceKm(null);
          setNearestRiskLabel("");
          if (cities.length > 0) {
            setArea(null);
            setAreaSource(null);
          }
          return;
        }
        setArea(hit.level);
        setAreaSource("auto");
        setDistanceKm(hit.distanceKm);
        setNearestRiskLabel(hit.label);
      },
      clearPlace: () => {
        setPlaceLabel("");
        setDistanceKm(null);
        setNearestRiskLabel("");
        if (areaSource === "auto") {
          setArea(null);
          setAreaSource(null);
        }
      },
      chooseOutside: () => {
        setPlaceLabel("Outside a listed risk area");
        setDistanceKm(null);
        setNearestRiskLabel("");
        setArea("far");
        setAreaSource("manual");
      },
      flightTierId,
      setFlightTierId,
      securityId,
      setSecurityId,
      resetAnswers: () => {
        setPlaceLabel("");
        setArea(null);
        setAreaSource(null);
        setNearestRiskLabel("");
        setDistanceKm(null);
        setFlightTierId(null);
        setSecurityId(null);
      },
    }),
    [
      config,
      loading,
      loadError,
      watches,
      placeLabel,
      area,
      areaSource,
      nearestRiskLabel,
      distanceKm,
      flightTierId,
      securityId,
    ],
  );

  return <InsuranceContext.Provider value={value}>{children}</InsuranceContext.Provider>;
}

export function useInsurance(): InsuranceContextValue {
  const value = useContext(InsuranceContext);
  if (!value) throw new Error("useInsurance must be used inside InsuranceProvider");
  return value;
}
