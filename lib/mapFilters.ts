import type { RiskCityRow, RiskNeighborhood } from "../api/riskLocationsClient";

export const ENVIRONMENT_TAGS = [
  "Bars & clubs",
  "Restaurants",
  "Crowded streets",
  "Tourist areas",
] as const;

export const THEFT_METHODS = [
  "Wrist snatch",
  "Distraction grab",
  "E-bike grab",
  "Night venue",
] as const;

export const ACTIVITY_TIMES = [
  { value: "night" as const, label: "Night" },
  { value: "day" as const, label: "Day" },
] as const;

export type ActivityTime = "night" | "day";

export type MapFiltersState = {
  location: string;
  environments: string[];
  /** Max risk score to include; 100 = no cap (show all). */
  riskLevelMax: number;
  activityTime: ActivityTime | null;
  incidentVolumeMin: number;
  incidentVolumeMax: number;
  theftMethods: string[];
};

export const DEFAULT_MAP_FILTERS: MapFiltersState = {
  location: "Any area",
  environments: [],
  riskLevelMax: 100,
  activityTime: null,
  incidentVolumeMin: 0,
  incidentVolumeMax: 100,
  theftMethods: [],
};

type NeighborhoodFilterData = {
  watch_theft_risk?: number;
  watch_theft_methods?: string[];
  peak_hours?: string;
  environment?: string[];
  incident_volume?: number;
};

const THEFT_METHOD_KEYWORDS: Record<string, string[]> = {
  "Wrist snatch": ["wrist", "snatch", "street robbery", "robbery"],
  "Distraction grab": ["distraction", "grab", "pickpocket", "purse"],
  "E-bike grab": ["bike", "e-bike", "scooter", "moped", "cycle"],
  "Night venue": ["night", "venue", "club", "bar", "restaurant"],
};

const ENVIRONMENT_KEYWORDS: Record<string, string[]> = {
  "Bars & clubs": ["bar", "club", "nightlife", "venue"],
  Restaurants: ["restaurant", "dining", "cafe", "café"],
  "Crowded streets": ["crowd", "street", "pickpocket", "purse", "market"],
  "Tourist areas": ["tourist", "landmark", "museum", "attraction"],
};

function normalize(s: string): string {
  return s.trim().toLowerCase();
}

function riskLevelToScore(level: string | undefined): number | undefined {
  const l = (level ?? "").toUpperCase();
  if (l === "HIGH") return 75;
  if (l === "MEDIUM") return 50;
  if (l === "LOW") return 25;
  return undefined;
}

/** Merge API filter_data with neighborhood crime_types / risk_level fallbacks. */
export function resolveNeighborhoodFilterData(n: RiskNeighborhood): NeighborhoodFilterData {
  const fd = (n.filter_data ?? {}) as NeighborhoodFilterData;
  const crimeTypes = Array.isArray(n.crime_types) ? n.crime_types.map(String) : [];
  const fromLevel = riskLevelToScore(n.risk_level);

  let environment = Array.isArray(fd.environment) ? [...fd.environment] : [];
  if (environment.length === 0 && crimeTypes.length > 0) {
    const blob = crimeTypes.map(normalize).join(" ");
    for (const [tag, keywords] of Object.entries(ENVIRONMENT_KEYWORDS)) {
      if (keywords.some((k) => blob.includes(k))) environment.push(tag);
    }
  }

  const watch_theft_methods =
    Array.isArray(fd.watch_theft_methods) && fd.watch_theft_methods.length > 0
      ? fd.watch_theft_methods
      : crimeTypes;

  const watch_theft_risk =
    typeof fd.watch_theft_risk === "number" ? fd.watch_theft_risk : fromLevel ?? 0;

  return {
    ...fd,
    watch_theft_risk,
    watch_theft_methods,
    environment,
    peak_hours: fd.peak_hours,
    incident_volume: fd.incident_volume,
  };
}

function matchesEnvironment(envs: string[] | undefined, selected: string[]): boolean {
  if (selected.length === 0) return true;
  const list = Array.isArray(envs) ? envs.map(normalize) : [];
  if (list.length === 0) return false;
  return selected.some((tag) =>
    list.some((e) => e.includes(normalize(tag)) || normalize(tag).includes(e)),
  );
}

function matchesTheftMethod(methods: string[] | undefined, selected: string[]): boolean {
  if (selected.length === 0) return true;
  const list = Array.isArray(methods) ? methods.map(normalize) : [];
  if (list.length === 0) return false;
  return selected.some((filterMethod) => {
    const keywords = THEFT_METHOD_KEYWORDS[filterMethod] ?? [normalize(filterMethod)];
    return list.some((m) => keywords.some((k) => m.includes(k)));
  });
}

function matchesActivityTime(peakHours: string | undefined, time: ActivityTime | null): boolean {
  if (!time) return true;
  const p = (peakHours ?? "").toLowerCase();
  if (!p) return false;
  const isNight =
    p.includes("night") ||
    p.includes("am") ||
    p.includes("pm") ||
    /\b(1[0-2]|0?[0-9])\s*(pm|am)\b/.test(p);
  return time === "night" ? isNight : !isNight;
}

function incidentVolumeActive(filters: MapFiltersState): boolean {
  return filters.incidentVolumeMin > 0 || filters.incidentVolumeMax < 100;
}

function matchesIncidentVolume(volume: number | undefined, filters: MapFiltersState): boolean {
  if (!incidentVolumeActive(filters)) return true;
  if (typeof volume !== "number") return false;
  return volume >= filters.incidentVolumeMin && volume <= filters.incidentVolumeMax;
}

export function neighborhoodWatchTheftRisk(n: RiskNeighborhood): number {
  return resolveNeighborhoodFilterData(n).watch_theft_risk ?? 0;
}

export function cityWatchTheftRiskScore(city: RiskCityRow): number {
  const nh = Array.isArray(city.neighborhoods) ? city.neighborhoods : [];
  if (nh.length === 0) return 0;
  const scores = nh.map(neighborhoodWatchTheftRisk);
  return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
}

function riskCapActive(max: number): boolean {
  return max < 100;
}

function neighborhoodMatchesFilters(n: RiskNeighborhood, filters: MapFiltersState): boolean {
  const fd = resolveNeighborhoodFilterData(n);
  const risk = fd.watch_theft_risk ?? 0;

  if (riskCapActive(filters.riskLevelMax) && risk > filters.riskLevelMax) return false;
  if (!matchesEnvironment(fd.environment, filters.environments)) return false;
  if (!matchesActivityTime(fd.peak_hours, filters.activityTime)) return false;
  if (!matchesTheftMethod(fd.watch_theft_methods, filters.theftMethods)) return false;
  if (!matchesIncidentVolume(fd.incident_volume, filters)) return false;

  return true;
}

function cityMatchesLocation(city: RiskCityRow, location: string): boolean {
  if (location === "Any area") return true;
  return city.city === location || `${city.city}, ${city.country}` === location;
}

function hasNeighborhoodFilters(filters: MapFiltersState): boolean {
  return (
    filters.environments.length > 0 ||
    riskCapActive(filters.riskLevelMax) ||
    filters.activityTime !== null ||
    filters.theftMethods.length > 0 ||
    incidentVolumeActive(filters)
  );
}

export function filterRiskCities(cities: RiskCityRow[], filters: MapFiltersState): RiskCityRow[] {
  const neighborhoodFiltersActive = hasNeighborhoodFilters(filters);

  return cities
    .filter((city) => cityMatchesLocation(city, filters.location))
    .map((city) => {
      const neighborhoods = Array.isArray(city.neighborhoods) ? city.neighborhoods : [];
      if (!neighborhoodFiltersActive) return city;
      const matching = neighborhoods.filter((n) => neighborhoodMatchesFilters(n, filters));
      if (matching.length === 0) return null;
      return { ...city, neighborhoods: matching };
    })
    .filter((c): c is RiskCityRow => {
      if (!c) return false;
      if (!riskCapActive(filters.riskLevelMax)) return true;
      return cityWatchTheftRiskScore(c) <= filters.riskLevelMax;
    });
}

/** Cities that pass popup filters (before risk-tier tabs or pin expansion). */
export function countMapFilterMatches(cities: RiskCityRow[], filters: MapFiltersState): number {
  return filterRiskCities(cities, filters).length;
}

export function buildLocationOptions(cities: RiskCityRow[]): string[] {
  const names = cities.map((c) => c.city).filter(Boolean);
  return ["Any area", ...Array.from(new Set(names))];
}

export function isDefaultMapFilters(filters: MapFiltersState): boolean {
  return (
    filters.location === DEFAULT_MAP_FILTERS.location &&
    filters.environments.length === 0 &&
    filters.riskLevelMax === 100 &&
    filters.activityTime === null &&
    filters.incidentVolumeMin === 0 &&
    filters.incidentVolumeMax === 100 &&
    filters.theftMethods.length === 0
  );
}
