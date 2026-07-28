import { useMemo } from "react";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Svg, { Path } from "react-native-svg";
import type { RiskCityRow, RiskNeighborhood } from "../../api/riskLocationsClient";
import { Fonts } from "../../constants/typography";
import {
  cityWatchTheftRiskScore,
  neighborhoodWatchTheftRisk,
  resolveNeighborhoodFilterData,
} from "../../lib/mapFilters";
import type { MapMarker } from "../../types/mapMarker";

const ACCENT = "#c6a477";
const MUTED = "#929292";
const CHIP_BG = "#272727";
const CHIP_BORDER = "#363636";
const CHIP_TEXT = "#c5c5c5";

export type CityRiskMapContext = {
  marker: MapMarker;
  riskCity: RiskCityRow | null;
  distanceKm: number | null;
};

type Props = {
  visible: boolean;
  onClose: () => void;
  context: CityRiskMapContext | null;
};

function trendFromScore(score: number): string {
  if (score > 70) return "Rising";
  if (score >= 40) return "Stable";
  return "Declining";
}

function confidenceLabel(nh: RiskNeighborhood | null): string {
  const fd = nh?.filter_data;
  if (fd && typeof fd.watch_theft_risk === "number") return "high confidence";
  if (nh?.crime_types?.length) return "moderate confidence";
  return "limited data";
}

function primaryNeighborhood(context: CityRiskMapContext): RiskNeighborhood | null {
  const list = context.riskCity?.neighborhoods ?? [];
  if (list.length === 0) return null;
  if (list.length === 1) return list[0];
  const byLabel = list.find((n) => n.name && n.name === context.marker.label);
  return byLabel ?? list[0];
}

function uniqueStrings(values: (string | undefined | null)[]): string[] {
  const out: string[] = [];
  const seen = new Set<string>();
  for (const v of values) {
    const s = v?.trim();
    if (!s) continue;
    const key = s.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(s);
  }
  return out;
}

function buildPopupData(context: CityRiskMapContext) {
  const city = context.riskCity;
  const nh = primaryNeighborhood(context);
  const fd = nh ? resolveNeighborhoodFilterData(nh) : null;
  const rawFd = nh?.filter_data;

  const isNeighborhoodPin = Boolean(nh?.name && context.marker.kind === "risk-city");
  const title = isNeighborhoodPin
    ? (nh?.name ?? context.marker.label)
    : (city?.city ?? context.marker.label);
  const subtitleParts: string[] = [];
  if (city?.city && city.country) subtitleParts.push(`${city.city}, ${city.country}`);
  else if (city?.country) subtitleParts.push(city.country);
  else if (context.marker.subtitle) subtitleParts.push(context.marker.subtitle);
  if (nh?.district) subtitleParts.push(String(nh.district));

  const riskScore =
    context.marker.riskScore ??
    (nh ? neighborhoodWatchTheftRisk(nh) : city ? cityWatchTheftRiskScore(city) : 0);

  const incidentVolume =
    typeof rawFd?.incident_volume === "number" ? rawFd.incident_volume : null;
  const incidentPeriod =
    typeof rawFd?.incident_volume_period === "string" && rawFd.incident_volume_period.trim()
      ? rawFd.incident_volume_period.trim()
      : "Last 30 days";

  const peakHours =
    typeof fd?.peak_hours === "string" && fd.peak_hours.trim() ? fd.peak_hours.trim() : null;

  let stolenWatches = uniqueStrings(
    Array.isArray(rawFd?.common_stolen_watches) ? rawFd.common_stolen_watches : [],
  );

  let theftMethods = uniqueStrings(
    Array.isArray(fd?.watch_theft_methods) ? fd.watch_theft_methods : [],
  );

  if (stolenWatches.length === 0 && city?.neighborhoods?.length) {
    stolenWatches = uniqueStrings(
      city.neighborhoods.flatMap((n) =>
        Array.isArray(n.filter_data?.common_stolen_watches)
          ? n.filter_data.common_stolen_watches
          : [],
      ),
    );
  }

  if (theftMethods.length === 0 && city?.neighborhoods?.length) {
    theftMethods = uniqueStrings(
      city.neighborhoods.flatMap((n) => {
        const resolved = resolveNeighborhoodFilterData(n);
        return Array.isArray(resolved.watch_theft_methods) ? resolved.watch_theft_methods : [];
      }),
    );
  }

  return {
    title,
    subtitle: subtitleParts.join(" · "),
    riskScore,
    trend: trendFromScore(riskScore),
    confidence: confidenceLabel(nh),
    incidentVolume,
    incidentPeriod,
    peakHours,
    stolenWatches,
    theftMethods,
    hasBackendRow: city != null,
  };
}

export function CityRiskPopupModalNew({ visible, onClose, context }: Props) {
  const show = visible && context != null;
  const data = useMemo(() => (context ? buildPopupData(context) : null), [context]);

  return (
    <Modal visible={show} transparent animationType="fade" onRequestClose={onClose}>
      {context && data ? (
        <View style={styles.root}>
          <Pressable style={styles.dim} onPress={onClose} accessibilityLabel="Dismiss" />
          <View style={styles.centerWrap}>
            <LinearGradient
              colors={[
                "rgba(30,30,30,1)",
                "rgba(26,26,26,1)",
                "rgba(26,26,26,1)",
                "rgba(29,29,29,1)",
                "rgba(24,24,24,1)",
                "rgba(34,34,34,1)",
              ]}
              style={styles.cardShell}
            >
              <View style={styles.header}>
                <View style={styles.titleBlock}>
                  <Text style={styles.h1}>{data.title}</Text>
                  {data.subtitle ? <Text style={styles.sub}>{data.subtitle}</Text> : null}
                </View>
                <Pressable
                  onPress={onClose}
                  hitSlop={12}
                  style={styles.closeFab}
                  accessibilityLabel="Close city risk"
                  accessibilityRole="button"
                >
                  <Svg width={18} height={18} viewBox="0 0 18 18" fill="none">
                    <Path
                      d="M13.5 4.5L4.5 13.5"
                      stroke="#fff"
                      strokeWidth={1.875}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <Path
                      d="M4.5 4.5L13.5 13.5"
                      stroke="#fff"
                      strokeWidth={1.875}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </Svg>
                </Pressable>
              </View>

              <ScrollView
                style={styles.scroll}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
                bounces={false}
              >
                <LinearGradient
                  colors={[
                    "rgba(34,34,34,0.8)",
                    "rgba(39,39,39,0.8)",
                    "rgba(45,45,45,0.8)",
                    "rgba(40,40,40,0.8)",
                    "rgba(29,29,29,0.8)",
                  ]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.heroCard}
                >
                  <View style={styles.heroRow}>
                    <View style={styles.riskOrb}>
                      <Text style={styles.riskOrbTxt}>{data.riskScore}</Text>
                    </View>
                    <View style={styles.heroTextCol}>
                      <Text style={styles.heroTitle}>Watch Theft Risk</Text>
                      <View style={styles.heroMetaRow}>
                        <Image
                          source={{ uri: "https://c.animaapp.com/mrgl9v4jpuIdi5/img/icon.svg" }}
                          style={styles.heroMetaIcon}
                          resizeMode="contain"
                        />
                        <Text style={styles.rising}>{data.trend}</Text>
                        <Text style={styles.dot}>·</Text>
                        <Text style={styles.confidence}>{data.confidence}</Text>
                      </View>
                    </View>
                  </View>
                </LinearGradient>

                {(data.incidentVolume != null || data.peakHours) && (
                  <View style={styles.statRow}>
                    {data.incidentVolume != null && (
                      <LinearGradient
                        colors={[
                          "rgba(33,33,33,1)",
                          "rgba(35,35,35,1)",
                          "rgba(38,38,38,1)",
                          "rgba(33,33,33,1)",
                          "rgba(37,37,37,1)",
                        ]}
                        style={[styles.statCard, { flex: 1 }]}
                      >
                        <View style={styles.statHead}>
                          <Image
                            source={{ uri: "https://c.animaapp.com/mrgl9v4jpuIdi5/img/icon-1.svg" }}
                            style={styles.statIcon}
                            resizeMode="contain"
                          />
                          <Text style={styles.statLabel}>INCIDENTS</Text>
                        </View>
                        <Text style={styles.statValueLg}>{data.incidentVolume}</Text>
                        <Text style={styles.statDesc}>{data.incidentPeriod}</Text>
                      </LinearGradient>
                    )}
                    {data.peakHours && (
                      <LinearGradient
                        colors={[
                          "rgba(33,33,33,1)",
                          "rgba(35,35,35,1)",
                          "rgba(38,38,38,1)",
                          "rgba(33,33,33,1)",
                          "rgba(37,37,37,1)",
                        ]}
                        style={[styles.statCard, { flex: 1.19 }]}
                      >
                        <View style={styles.statHead}>
                          <Image
                            source={{ uri: "https://c.animaapp.com/mrgl9v4jpuIdi5/img/icon-2.svg" }}
                            style={styles.statIcon}
                            resizeMode="contain"
                          />
                          <Text style={styles.statLabel}>PEAK HOURS</Text>
                        </View>
                        <Text style={styles.statValueSm}>{data.peakHours}</Text>
                        <Text style={styles.statDesc}>Highest watch theft activity</Text>
                      </LinearGradient>
                    )}
                  </View>
                )}

                {data.stolenWatches.length > 0 && (
                  <>
                    <Text style={styles.sectionLabel}>COMMON STOLEN WATCHES</Text>
                    <View style={styles.chipWrap}>
                      {data.stolenWatches.map((watch) => (
                        <View key={watch} style={styles.chip}>
                          <Text style={styles.chipText}>{watch}</Text>
                        </View>
                      ))}
                    </View>
                  </>
                )}

                {data.theftMethods.length > 0 && (
                  <>
                    <Text style={[styles.sectionLabel, styles.sectionSp]}>
                      WATCH THEFT METHODS
                    </Text>
                    <View style={styles.chipWrap}>
                      {data.theftMethods.map((method) => (
                        <View key={method} style={styles.chip}>
                          <Text style={styles.chipText}>{method}</Text>
                        </View>
                      ))}
                    </View>
                  </>
                )}

                {!data.hasBackendRow && (
                  <View style={styles.footerHint}>
                    <Ionicons name="information-circle-outline" size={16} color={MUTED} />
                    <Text style={styles.footerHintText}>
                      No risk catalog entry for this pin. Move the map to a covered city or tap a
                      red risk zone.
                    </Text>
                  </View>
                )}
              </ScrollView>
            </LinearGradient>
          </View>
        </View>
      ) : null}
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 16,
    paddingVertical: 24,
  },
  dim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  centerWrap: {
    maxWidth: 336,
    width: "100%",
    alignSelf: "center",
    maxHeight: "88%",
    borderRadius: 30,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.35,
    shadowRadius: 24,
    elevation: 16,
  },
  cardShell: {
    borderRadius: 30,
    overflow: "hidden",
  },
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 8,
  },
  titleBlock: { flex: 1, paddingRight: 8, gap: 4 },
  h1: {
    fontSize: 22,
    fontFamily: Fonts.titleMedium,
    color: "#f5efea",
    letterSpacing: 0,
    lineHeight: 24,
  },
  sub: {
    fontSize: 13,
    fontFamily: Fonts.body,
    color: "rgba(255,255,255,0.6)",
    lineHeight: 16,
  },
  closeFab: {
    width: 40,
    height: 40,
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: "#FFF",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  scroll: { maxHeight: 560 },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
  heroCard: {
    borderRadius: 24,
    borderWidth: 0.67,
    borderColor: "rgba(255,255,255,0.1)",
    paddingVertical: 21,
    paddingHorizontal: 15,
    marginBottom: 19,
    overflow: "hidden",
  },
  heroRow: { flexDirection: "row", alignItems: "center", gap: 20 },
  riskOrb: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
    borderColor: ACCENT,
    backgroundColor: "rgba(198, 164, 119, 0.1)",
    alignItems: "center",
    justifyContent: "center",
  },
  riskOrbTxt: {
    fontSize: 24,
    fontFamily: Fonts.bodyMedium,
    color: "#fff",
    lineHeight: 36,
  },
  heroTextCol: { flex: 1, gap: 6 },
  heroTitle: {
    fontSize: 18,
    fontFamily: Fonts.titleMedium,
    color: "#f5efea",
    lineHeight: 24,
  },
  heroMetaRow: { flexDirection: "row", alignItems: "center", flexWrap: "wrap", gap: 5 },
  heroMetaIcon: { width: 14, height: 14 },
  rising: { fontSize: 12, fontFamily: Fonts.bodyMedium, color: ACCENT, lineHeight: 18 },
  dot: { fontSize: 12, fontFamily: Fonts.bodyMedium, color: MUTED, lineHeight: 18 },
  confidence: { fontSize: 12, fontFamily: Fonts.bodyMedium, color: MUTED, lineHeight: 18 },
  statRow: { flexDirection: "row", gap: 14, marginBottom: 31 },
  statCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#2a2a2a",
    padding: 17,
    minHeight: 118,
  },
  statHead: { flexDirection: "row", alignItems: "center", gap: 6 },
  statIcon: { width: 14, height: 14 },
  statLabel: {
    fontSize: 10,
    fontFamily: Fonts.bodyMedium,
    letterSpacing: 0.5,
    color: MUTED,
    lineHeight: 15,
  },
  statValueLg: {
    marginTop: 12,
    fontSize: 24,
    fontFamily: Fonts.bodyMedium,
    color: "#fff",
    lineHeight: 36,
  },
  statValueSm: {
    marginTop: 12,
    fontSize: 15,
    fontFamily: Fonts.bodyMedium,
    color: "#fff",
    lineHeight: 22.5,
  },
  statDesc: {
    marginTop: 4,
    fontSize: 11,
    fontFamily: Fonts.bodyMedium,
    color: "#757575",
    lineHeight: 16.5,
  },
  sectionLabel: {
    fontSize: 11,
    fontFamily: Fonts.bodyMedium,
    letterSpacing: 0.55,
    color: MUTED,
    lineHeight: 16.5,
    marginBottom: 12,
  },
  sectionSp: { marginTop: 31 },
  chipWrap: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 6 },
  chip: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: CHIP_BORDER,
    backgroundColor: CHIP_BG,
    paddingHorizontal: 15,
    paddingVertical: 9,
    minHeight: 36,
    justifyContent: "center",
  },
  chipText: {
    fontSize: 13,
    fontFamily: Fonts.bodyMedium,
    color: CHIP_TEXT,
    lineHeight: 18,
  },
  footerHint: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 20,
    opacity: 0.85,
  },
  footerHintText: { fontSize: 11, fontFamily: Fonts.body, color: MUTED, flex: 1, lineHeight: 16 },
});
