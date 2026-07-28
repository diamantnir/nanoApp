import { Ionicons } from "@expo/vector-icons";
import type { ReactNode } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import Svg, { ClipPath, Defs, G, Path, Rect } from "react-native-svg";
import type { RiskNeighborhood } from "../../api/riskLocationsClient";
import { Fonts } from "../../constants/typography";
import {
  aggregateCityRiskData,
  scoreCircleBorder,
  trendFromScore,
} from "../../lib/riskLocationAggregate";

function IncidentsIcon() {
  return (
    <Svg width={14} height={14} viewBox="0 0 14 14" fill="none">
      <Defs>
        <ClipPath id="incidentsIconClip">
          <Rect width={14} height={14} fill="#fff" />
        </ClipPath>
      </Defs>
      <G clipPath="url(#incidentsIconClip)">
        <Path
          d="M12.6759 10.5L8.00925 2.33338C7.90749 2.15384 7.75993 2.00449 7.58162 1.90059C7.40331 1.79669 7.20062 1.74194 6.99425 1.74194C6.78787 1.74194 6.58519 1.79669 6.40688 1.90059C6.22856 2.00449 6.081 2.15384 5.97925 2.33338L1.31258 10.5C1.20973 10.6782 1.1558 10.8803 1.15625 11.086C1.15671 11.2917 1.21153 11.4936 1.31517 11.6713C1.41881 11.8489 1.56758 11.9961 1.7464 12.0977C1.92522 12.1993 2.12774 12.2519 2.33341 12.25H11.6667C11.8714 12.2498 12.0725 12.1958 12.2497 12.0933C12.4269 11.9908 12.574 11.8435 12.6762 11.6662C12.7785 11.4889 12.8323 11.2878 12.8322 11.0831C12.8322 10.8784 12.7783 10.6773 12.6759 10.5Z"
          stroke="#B88A45"
          strokeWidth={1.16667}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Path
          d="M7 5.25V7.58333"
          stroke="#B88A45"
          strokeWidth={1.16667}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Path
          d="M7 9.91675H7.00583"
          stroke="#B88A45"
          strokeWidth={1.16667}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </G>
    </Svg>
  );
}

type Props = {
  city: string;
  country: string;
  score: number;
  neighborhoods: RiskNeighborhood[];
  onClose: () => void;
};

export function RiskPopupSheet({ city, country, score, neighborhoods, onClose }: Props) {
  const trend = trendFromScore(score);
  const aggregated = aggregateCityRiskData(neighborhoods);

  const statCards: {
    key: string;
    icon: ReactNode;
    label: string;
    value: string;
    description: string;
    valueLarge: boolean;
  }[] = [];

  if (aggregated.totalIncidents !== null) {
    statCards.push({
      key: "incidents",
      icon: <IncidentsIcon />,
      label: "INCIDENTS",
      value: String(aggregated.totalIncidents),
      description: aggregated.incidentPeriod ?? "Reported incidents",
      valueLarge: true,
    });
  }

  if (aggregated.peakHours) {
    statCards.push({
      key: "peak-hours",
      icon: <Ionicons name="time-outline" size={14} color="#7b7b7b" />,
      label: "PEAK HOURS",
      value: aggregated.peakHours,
      description: "Highest watch theft activity",
      valueLarge: false,
    });
  }

  return (
    <View style={styles.root}>
      <Pressable style={styles.dim} onPress={onClose} accessibilityLabel="Dismiss" />

      <View style={styles.sheet}>
        <View style={styles.pillWrap}>
          <View style={styles.pill} />
        </View>

        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.city}>{city}</Text>
            <Text style={styles.country}>{country}</Text>
          </View>
          <Pressable
            style={({ pressed }) => [styles.closeBtn, pressed && { opacity: 0.7 }]}
            onPress={onClose}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Close"
          >
            <Ionicons name="close" size={20} color="#5f5f5f" />
          </Pressable>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.body}
        >
          <View style={styles.riskCard}>
            <View style={[styles.scoreCircle, { borderColor: scoreCircleBorder(score) }]}>
              <Text style={styles.scoreNum}>{score}</Text>
            </View>
            <View style={styles.riskInfo}>
              <Text style={styles.riskTitle}>Watch Theft Risk</Text>
              <View style={styles.riskMeta}>
                <Ionicons name={trend.icon} size={14} color={trend.color} />
                <Text style={[styles.trendTxt, { color: trend.color }]}>{trend.label}</Text>
                {aggregated.confidenceLabel ? (
                  <>
                    <Text style={styles.dot}>·</Text>
                    <Text style={styles.confidenceTxt}>{aggregated.confidenceLabel}</Text>
                  </>
                ) : null}
              </View>
            </View>
          </View>

          {statCards.length > 0 ? (
            <View style={styles.statsRow}>
              {statCards.map((card) => (
                <View key={card.key} style={styles.statCard}>
                  <View style={styles.statHead}>
                    {card.icon}
                    <Text style={styles.statLabel}>{card.label}</Text>
                  </View>
                  <Text style={card.valueLarge ? styles.statValueLg : styles.statValueSm}>
                    {card.value}
                  </Text>
                  <Text style={styles.statDesc}>{card.description}</Text>
                </View>
              ))}
            </View>
          ) : null}

          {aggregated.commonStolenWatches.length > 0 ? (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>COMMON STOLEN WATCHES</Text>
              <View style={styles.chips}>
                {aggregated.commonStolenWatches.map((watch) => (
                  <View key={watch} style={styles.chip}>
                    <Text style={styles.chipTxt}>{watch}</Text>
                  </View>
                ))}
              </View>
            </View>
          ) : null}

          {aggregated.theftMethods.length > 0 ? (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>WATCH THEFT METHODS</Text>
              <View style={styles.chips}>
                {aggregated.theftMethods.map((method) => (
                  <View key={method} style={styles.chip}>
                    <Text style={styles.chipTxt}>{method}</Text>
                  </View>
                ))}
              </View>
            </View>
          ) : null}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: "flex-end",
  },
  dim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.40)",
  },
  sheet: {
    backgroundColor: "#fcfbf9",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderTopWidth: 1,
    borderColor: "#ece9e3",
    maxHeight: "85%",
    shadowColor: "#111",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 20,
  },
  pillWrap: { alignItems: "center", paddingTop: 12, paddingBottom: 4 },
  pill: {
    width: 40,
    height: 5,
    borderRadius: 3,
    backgroundColor: "rgba(0,0,0,0.15)",
  },
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 20,
  },
  headerLeft: { flex: 1 },
  city: {
    fontSize: 26,
    fontFamily: Fonts.titleBold,
    color: "#111",
    letterSpacing: -0.28,
    lineHeight: 28,
  },
  country: {
    fontSize: 15,
    fontFamily: Fonts.bodyMedium,
    color: "#7b7b7b",
    marginTop: 4,
  },
  closeBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "#d9d5cf",
    backgroundColor: "#f4f2ef",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
    shadowColor: "#111",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  body: {
    paddingHorizontal: 24,
    paddingBottom: 36,
    gap: 22,
  },
  riskCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 18,
    backgroundColor: "#fff",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#ece9e3",
    padding: 18,
    shadowColor: "#111",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 25,
    elevation: 2,
  },
  scoreCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 1.35,
    backgroundColor: "rgba(246,240,231,0.40)",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  scoreNum: {
    fontSize: 22,
    fontFamily: Fonts.titleBold,
    color: "#111",
  },
  riskInfo: { flex: 1, gap: 10 },
  riskTitle: {
    fontSize: 17,
    fontFamily: Fonts.title,
    color: "#111",
  },
  riskMeta: { flexDirection: "row", alignItems: "center", gap: 6, flexWrap: "wrap" },
  trendTxt: { fontSize: 13, fontFamily: Fonts.body },
  dot: { fontSize: 13, fontFamily: Fonts.bodyBold, color: "#7b7b7b" },
  confidenceTxt: { fontSize: 13, fontFamily: Fonts.bodyMedium, color: "#7b7b7b" },
  statsRow: { flexDirection: "row", gap: 12 },
  statCard: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#ece9e3",
    padding: 17,
    minHeight: 120,
    shadowColor: "#111",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 25,
    elevation: 1,
  },
  statHead: { flexDirection: "row", alignItems: "center", gap: 6 },
  statLabel: {
    fontSize: 10,
    fontFamily: Fonts.titleBold,
    color: "#7b7b7b",
    letterSpacing: 0.62,
  },
  statValueLg: {
    marginTop: 18,
    fontSize: 24,
    fontFamily: Fonts.titleBold,
    color: "#111",
    lineHeight: 30,
    paddingTop: 2,
  },
  statValueSm: {
    marginTop: 18,
    fontSize: 16,
    fontFamily: Fonts.titleBold,
    color: "#111",
    lineHeight: 22,
    paddingTop: 2,
  },
  statDesc: {
    marginTop: 14,
    fontSize: 12,
    fontFamily: Fonts.bodyMedium,
    color: "#7b7b7b",
    lineHeight: 16.5,
  },
  section: { gap: 12 },
  sectionTitle: {
    fontSize: 11,
    fontFamily: Fonts.titleBold,
    color: "#7b7b7b",
    letterSpacing: 0.56,
  },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  chip: {
    backgroundColor: "#fff",
    borderRadius: 50,
    borderWidth: 1,
    borderColor: "#ece9e3",
    paddingHorizontal: 16,
    paddingVertical: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 10,
    elevation: 1,
  },
  chipTxt: { fontSize: 13, fontFamily: Fonts.bodyMedium, color: "#111" },
});
