import type { RiskNeighborhood } from "../api/riskLocationsClient";

export type AggregatedCityRisk = {
  totalIncidents: number | null;
  incidentPeriod: string | null;
  peakHours: string | null;
  commonStolenWatches: string[];
  theftMethods: string[];
  confidenceLabel: string | null;
};

export function trendFromScore(score: number) {
  if (score > 70) return { label: "Rising", color: "#b88a45", icon: "trending-up" as const };
  if (score >= 40) return { label: "Stable", color: "#7a7a7a", icon: "remove" as const };
  return { label: "Declining", color: "#23a55a", icon: "trending-down" as const };
}

export function scoreCircleBorder(score: number) {
  if (score > 60) return "#ff4e4e";
  if (score >= 40) return "#f97316";
  return "#23a55a";
}

export function aggregateCityRiskData(neighborhoods: RiskNeighborhood[]): AggregatedCityRisk {
  const watchesMap = new Map<string, number>();
  const methodsSet = new Set<string>();

  let totalIncidents = 0;
  let hasIncidents = false;
  let incidentPeriod: string | null = null;
  let bestPeakHours: { hours: string; risk: number } | null = null;
  let riskDataCount = 0;

  for (const n of neighborhoods) {
    const fd = n.filter_data;
    if (!fd) continue;

    if (typeof fd.watch_theft_risk === "number") riskDataCount += 1;

    if (typeof fd.incident_volume === "number") {
      totalIncidents += fd.incident_volume;
      hasIncidents = true;
      if (!incidentPeriod && fd.incident_volume_period) {
        incidentPeriod = String(fd.incident_volume_period).trim();
      }
    }

    if (fd.peak_hours) {
      const hours = String(fd.peak_hours).trim();
      if (hours) {
        const risk = typeof fd.watch_theft_risk === "number" ? fd.watch_theft_risk : 0;
        if (!bestPeakHours || risk > bestPeakHours.risk) {
          bestPeakHours = { hours, risk };
        }
      }
    }

    for (const watch of fd.common_stolen_watches ?? []) {
      const label = String(watch).trim();
      if (label) watchesMap.set(label, (watchesMap.get(label) ?? 0) + 1);
    }

    for (const method of fd.watch_theft_methods ?? []) {
      const label = String(method).trim();
      if (label) methodsSet.add(label);
    }
  }

  const commonStolenWatches = [...watchesMap.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([name]) => name)
    .slice(0, 12);

  const theftMethods = [...methodsSet].slice(0, 12);

  const confidenceLabel =
    riskDataCount >= 4
      ? "high confidence"
      : riskDataCount >= 2
        ? "medium confidence"
        : riskDataCount >= 1
          ? "low confidence"
          : null;

  return {
    totalIncidents: hasIncidents ? totalIncidents : null,
    incidentPeriod,
    peakHours: bestPeakHours?.hours ?? null,
    commonStolenWatches,
    theftMethods,
    confidenceLabel,
  };
}
