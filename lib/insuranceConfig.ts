import { API_CONFIG, buildApiUrl } from "./userApi";

/**
 * Insurance estimate math. Keep in sync with nanoApi/utils/insuranceQuote.js.
 * Annual % = base + riskScore * span
 * riskScore = area * (areaWeight/100) + flights * (flightsWeight/100) + security * (securityWeight/100)
 * Annual price = value * annual% / 100. Monthly = annual / 12.
 */

export type AreaLevel = "far" | "close" | "inside";

export type FlightTier = {
  id: string;
  label: string;
  description: string;
  min: number;
  max: number | null;
  score: number;
};

export type SecurityOption = {
  id: string;
  label: string;
  description: string;
  score: number;
};

export type InsuranceConfig = {
  baseAnnualPercent: number;
  scoreSpanPercent: number;
  weights: { area: number; flights: number; security: number };
  areaScores: Record<AreaLevel, number>;
  areaLabels: Record<AreaLevel, string>;
  insideRadiusKm: number;
  closeRadiusKm: number;
  flightTiers: FlightTier[];
  securityOptions: SecurityOption[];
  disclaimer: string;
  partnerName: string;
  partnerUrl: string;
};

export const DEFAULT_INSURANCE_CONFIG: InsuranceConfig = {
  baseAnnualPercent: 1.1,
  scoreSpanPercent: 1,
  weights: { area: 45, flights: 30, security: 25 },
  areaScores: { far: 0, close: 0.5, inside: 1 },
  areaLabels: {
    far: "Far from a risk area",
    close: "Close to a risk area",
    inside: "Inside a risk area",
  },
  insideRadiusKm: 15,
  closeRadiusKm: 80,
  flightTiers: [
    { id: "0-2", label: "0 to 2 flights", description: "They stay close to home", min: 0, max: 2, score: 0 },
    { id: "3-6", label: "3 to 6 flights", description: "A few trips a year", min: 3, max: 6, score: 0.33 },
    { id: "7-12", label: "7 to 12 flights", description: "Often, including trips abroad", min: 7, max: 12, score: 0.67 },
    { id: "13-plus", label: "13 or more flights", description: "Flying most months of the year", min: 13, max: null, score: 1 },
  ],
  securityOptions: [
    { id: "safe-and-alarm", label: "Safe and alarm", description: "A home safe or a bank vault, plus an alarm", score: 0 },
    { id: "safe-only", label: "Safe only", description: "A home safe or a bank vault", score: 0.4 },
    { id: "alarm-only", label: "Alarm only", description: "An alarm, but no safe", score: 0.6 },
    { id: "none", label: "Neither", description: "A drawer, a watch box, or a case", score: 1 },
  ],
  disclaimer: "This is an estimate only. The final price is set by the insurance company.",
  partnerName: "BriteCo",
  partnerUrl: "https://brite.co/jewelry-insurance/watch-insurance/",
};

export type InsuranceWatch = {
  key: string;
  brand: string;
  name: string;
  model: string;
  year: string;
  value: number;
  image?: string;
  manual?: boolean;
};

export type InsuranceQuote = {
  totalScore: number;
  annualPercent: number;
  annual: number;
  monthly: number;
  lines: { key: string; annual: number }[];
};

export function normalizeInsuranceConfig(raw: Partial<InsuranceConfig> | null | undefined): InsuranceConfig {
  const tiers = Array.isArray(raw?.flightTiers) && raw.flightTiers.length > 0
    ? raw.flightTiers
    : DEFAULT_INSURANCE_CONFIG.flightTiers;
  const security = Array.isArray(raw?.securityOptions) && raw.securityOptions.length > 0
    ? raw.securityOptions
    : DEFAULT_INSURANCE_CONFIG.securityOptions;
  return {
    ...DEFAULT_INSURANCE_CONFIG,
    ...raw,
    weights: { ...DEFAULT_INSURANCE_CONFIG.weights, ...raw?.weights },
    areaScores: { ...DEFAULT_INSURANCE_CONFIG.areaScores, ...raw?.areaScores },
    areaLabels: { ...DEFAULT_INSURANCE_CONFIG.areaLabels, ...raw?.areaLabels },
    flightTiers: tiers,
    securityOptions: security,
    disclaimer: raw?.disclaimer?.trim() || DEFAULT_INSURANCE_CONFIG.disclaimer,
    partnerName: raw?.partnerName ?? DEFAULT_INSURANCE_CONFIG.partnerName,
    partnerUrl: raw?.partnerUrl ?? "",
  };
}

export async function fetchInsuranceConfig(): Promise<InsuranceConfig> {
  try {
    const res = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.INSURANCE.CONFIG), {
      headers: { Accept: "application/json" },
    });
    const data = (await res.json()) as { success?: boolean; config?: Partial<InsuranceConfig> };
    if (!res.ok || !data.success || !data.config) return DEFAULT_INSURANCE_CONFIG;
    return normalizeInsuranceConfig(data.config);
  } catch {
    return DEFAULT_INSURANCE_CONFIG;
  }
}

export function buildQuote(
  config: InsuranceConfig,
  input: { area: AreaLevel; flightTierId: string; securityId: string; watches: InsuranceWatch[] },
): InsuranceQuote | null {
  const areaScore = config.areaScores[input.area];
  const flight = config.flightTiers.find((tier) => tier.id === input.flightTierId);
  const security = config.securityOptions.find((option) => option.id === input.securityId);
  if (areaScore == null || !flight || !security) return null;

  const totalScore =
    areaScore * (config.weights.area / 100) +
    flight.score * (config.weights.flights / 100) +
    security.score * (config.weights.security / 100);
  const annualPercent = config.baseAnnualPercent + totalScore * config.scoreSpanPercent;
  const rate = annualPercent / 100;
  const totalValue = input.watches.reduce((sum, watch) => sum + (watch.value || 0), 0);
  const annual = Math.round(totalValue * rate);
  const lines = input.watches.map((watch) => ({
    key: watch.key,
    annual: Math.round((watch.value || 0) * rate),
  }));
  const drift = annual - lines.reduce((sum, line) => sum + line.annual, 0);
  if (lines.length > 0 && drift !== 0) {
    let largest = 0;
    lines.forEach((line, index) => {
      if (line.annual > lines[largest].annual) largest = index;
    });
    lines[largest] = { ...lines[largest], annual: lines[largest].annual + drift };
  }

  return { totalScore, annualPercent, annual, monthly: annual / 12, lines };
}

export function formatUsd(amount: number, digits = 0): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(amount);
}

export function formatPercent(amount: number): string {
  return `${amount.toFixed(2)}%`;
}
