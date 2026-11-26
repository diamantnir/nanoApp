import type { ReactNode } from "react";
import { StyleSheet, View } from "react-native";
import Svg, { Circle } from "react-native-svg";

export type RiskHaloTier = "high" | "medium" | "low";

const HIGH_SIZE = 162.214;
const MID_LOW_SIZE = 106.87;

type Spec = {
  size: number;
  fill: string;
  stroke: string;
  strokeWidth: number;
};

function specFor(tier: RiskHaloTier): Spec {
  if (tier === "high") {
    return {
      size: HIGH_SIZE,
      fill: "rgba(239, 68, 68, 0.16)",
      stroke: "rgba(239, 68, 68, 0.50)",
      strokeWidth: 1.431,
    };
  }
  if (tier === "medium") {
    return {
      size: MID_LOW_SIZE,
      fill: "rgba(217, 141, 26, 0.18)",
      stroke: "rgba(217, 141, 26, 0.60)",
      strokeWidth: 1,
    };
  }
  return {
    size: MID_LOW_SIZE,
    fill: "rgba(51, 115, 199, 0.18)",
    stroke: "rgba(51, 115, 199, 0.60)",
    strokeWidth: 1,
  };
}

export function riskHaloTier(score: number | undefined): RiskHaloTier {
  const s = score ?? 100;
  if (s > 60) return "high";
  if (s >= 40) return "medium";
  return "low";
}

export function riskHaloSize(score: number | undefined): number {
  return specFor(riskHaloTier(score)).size;
}

/** Screen-fixed dashed risk disc. Does not scale with map zoom. */
export function RiskZoneHalo({
  score,
  children,
}: {
  score?: number;
  children?: ReactNode;
}) {
  const spec = specFor(riskHaloTier(score));
  const r = (spec.size - spec.strokeWidth) / 2;
  return (
    <View style={[styles.wrap, { width: spec.size, height: spec.size }]} collapsable={false}>
      <Svg width={spec.size} height={spec.size} style={StyleSheet.absoluteFill}>
        <Circle
          cx={spec.size / 2}
          cy={spec.size / 2}
          r={r}
          fill={spec.fill}
          stroke={spec.stroke}
          strokeWidth={spec.strokeWidth}
          strokeDasharray="4 4"
        />
      </Svg>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: "center",
    justifyContent: "center",
  },
});
