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
import type { RiskCityRow } from "../api/riskLocationsClient";
import type { MapMarker } from "../types/mapMarker";

const ACCENT = "#c6a477";
const MUTED = "#8ea69f";
const BORDER = "#1d3b31";
const CHIP_BG = "#162d26";
const CHIP_BORDER = "#224238";
const CHIP_TEXT = "#a6c0b8";

export type CityRiskMapContext = {
  marker: MapMarker;
  riskCity: RiskCityRow | null;
  distanceKm: number | null;
};

type CityRiskPopupModalProps = {
  visible: boolean;
  onClose: () => void;
  /** Set when user taps a red (Mapbox search) pin on the map */
  context: CityRiskMapContext | null;
};

function detailLookup(marker: MapMarker, label: string): string | null {
  const row = marker.details?.find((d) => d.label === label);
  const v = row?.value?.trim();
  return v || null;
}

const DEFAULT_THEFT = ["Distraction grab", "Wrist snatch", "E-bike grab", "Night venue"] as const;

export function CityRiskPopupModal({
  visible,
  onClose,
  context,
}: CityRiskPopupModalProps) {
  const c = context;
  const show = visible && c != null;

  const title = useMemo(() => {
    if (!c) return "";
    if (c.riskCity?.city) return c.riskCity.city;
    const parts = c.marker.label.split(",").map((s) => s.trim());
    return parts[0] || c.marker.label;
  }, [c]);

  const subtitle = useMemo(() => {
    if (!c) return "";
    const parts: string[] = [];
    if (c.riskCity?.country) parts.push(c.riskCity.country);
    if (c.distanceKm != null && c.riskCity)
      parts.push(`~${c.distanceKm.toFixed(0)} km to catalog center`);
    return parts.join(" · ") || c.marker.subtitle || "";
  }, [c]);

  const searchQuery = c ? detailLookup(c.marker, "Your search") : null;

  const nh = c?.riskCity?.neighborhoods ?? [];
  const nhNames = nh
    .map((x) => (x?.name ? String(x.name).trim() : ""))
    .filter(Boolean);

  const riskOrbNum = useMemo(() => {
    const n = nh.length;
    return Math.min(95, 28 + n * 7);
  }, [nh.length]);

  const areaChips =
    nhNames.length > 0
      ? nhNames.slice(0, 14)
      : searchQuery
        ? [searchQuery]
        : ["Map search location"];

  const statCardsDyn = useMemo(() => {
    if (!c) return [];
    return [
      {
        title: "COVERAGE ZONES",
        icon: "https://c.animaapp.com/mp34l8u2tD7VTu/img/icon-1.svg",
        value: String(Math.max(nh.length, 0)),
        description: "Neighborhoods in risk API for this city",
        flex: 1,
        valueIsLarge: true,
      },
      {
        title: "CATALOG MATCH",
        icon: "https://c.animaapp.com/mp34l8u2tD7VTu/img/icon-2.svg",
        value: c.riskCity ? `${(c.distanceKm ?? 0).toFixed(0)} km` : "None",
        description: c.riskCity ? "To city center in our DB" : "Outside / no city row",
        flex: 1.15,
        valueIsLarge: false,
      },
    ];
  }, [c, nh.length]);

  return (
    <Modal visible={show} transparent animationType="fade" onRequestClose={onClose}>
      {c ? (
      <View style={styles.root}>
        <Pressable style={styles.dim} onPress={onClose} accessibilityLabel="Dismiss" />
        <View style={styles.centerWrap}>
          <LinearGradient
            colors={[
              "rgb(17,26,24)",
              "rgb(14,22,20)",
              "rgb(11,18,16)",
              "rgb(10,16,14)",
            ]}
            style={styles.cardShell}
          >
            <View style={styles.header}>
              <View style={styles.titleBlock}>
                <Text style={styles.h1}>{title}</Text>
                {subtitle ? <Text style={styles.sub}>{subtitle}</Text> : null}
              </View>
              <Pressable
                onPress={onClose}
                hitSlop={12}
                style={styles.closeFab}
                accessibilityLabel="Close city risk"
              >
                <Image
                  source={{
                    uri: "https://c.animaapp.com/mp34l8u2tD7VTu/img/button.svg",
                  }}
                  style={styles.closeImg}
                  resizeMode="contain"
                />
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
                  "rgb(17,35,30)",
                  "rgb(14,29,25)",
                  "rgb(10,22,18)",
                ]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.heroCard}
              >
                <View style={styles.heroGlow} />
                <View style={styles.heroRow}>
                  <View style={styles.riskOrb}>
                    <Text style={styles.riskOrbTxt}>{riskOrbNum}</Text>
                  </View>
                  <View style={styles.heroTextCol}>
                    <Text style={styles.heroTitle}>Watch Theft Risk</Text>
                    <View style={styles.heroMetaRow}>
                      <Image
                        source={{
                          uri: "https://c.animaapp.com/mp34l8u2tD7VTu/img/icon.svg",
                        }}
                        style={styles.heroMetaIcon}
                        resizeMode="contain"
                      />
                      <Text style={styles.rising}>Rising</Text>
                      <Text style={styles.dot}>·</Text>
                      <Text style={styles.confidence}>high confidence</Text>
                    </View>
                  </View>
                </View>
              </LinearGradient>

              <View style={styles.statRow}>
                {statCardsDyn.map((card) => (
                  <LinearGradient
                    key={card.title}
                    colors={[
                      "rgb(17,35,30)",
                      "rgb(14,30,25)",
                      "rgb(12,26,22)",
                    ]}
                    style={[styles.statCard, { flex: card.flex }]}
                  >
                    <View style={styles.statHead}>
                      <Image
                        source={{ uri: card.icon }}
                        style={styles.statIcon}
                        resizeMode="contain"
                      />
                      <Text style={styles.statLabel}>{card.title}</Text>
                    </View>
                    <Text style={card.valueIsLarge ? styles.statValueLg : styles.statValueSm}>
                      {card.value}
                    </Text>
                    <Text style={styles.statDesc}>{card.description}</Text>
                  </LinearGradient>
                ))}
              </View>

              <Text style={styles.sectionLabel}>NEIGHBORHOODS / SEARCH AREA</Text>
              <View style={styles.chipWrap}>
                {areaChips.map((w, i) => (
                  <View key={`${i}-${w}`} style={styles.chip}>
                    <Text style={styles.chipText}>{w}</Text>
                  </View>
                ))}
              </View>

              <Text style={[styles.sectionLabel, styles.sectionSp]}>WATCH THEFT METHODS</Text>
              <View style={styles.chipWrap}>
                {DEFAULT_THEFT.map((m) => (
                  <View key={m} style={styles.chip}>
                    <Text style={styles.chipText}>{m}</Text>
                  </View>
                ))}
              </View>

              <View style={styles.footerHint}>
                <Ionicons name="information-circle-outline" size={16} color={MUTED} />
                <Text style={styles.footerHintText}>
                  Risk zones from our catalog; pin from Mapbox search. Score is a neighborhood-count
                  heuristic, not a police statistic.
                </Text>
              </View>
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
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },
  titleBlock: { flex: 1, paddingRight: 8, gap: 4 },
  h1: {
    fontSize: 22,
    fontWeight: "600",
    color: "#f5efea",
    letterSpacing: 0.2,
  },
  sub: { fontSize: 13, color: "rgba(255,255,255,0.6)" },
  closeFab: { padding: 4 },
  closeImg: { width: 52, height: 52 },
  scroll: { maxHeight: 560 },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    gap: 0,
  },
  heroCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: BORDER,
    paddingVertical: 21,
    paddingHorizontal: 15,
    marginBottom: 16,
    overflow: "hidden",
  },
  heroGlow: {
    position: "absolute",
    left: -15,
    top: -15,
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: ACCENT,
    opacity: 0.2,
  },
  heroRow: { flexDirection: "row", alignItems: "center", gap: 16 },
  riskOrb: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
    borderColor: ACCENT,
    backgroundColor: "rgba(198, 164, 119, 0.12)",
    alignItems: "center",
    justifyContent: "center",
  },
  riskOrbTxt: { fontSize: 24, fontWeight: "600", color: "#fff" },
  heroTextCol: { flex: 1, gap: 6 },
  heroTitle: { fontSize: 18, fontWeight: "600", color: "#f5efea" },
  heroMetaRow: { flexDirection: "row", alignItems: "center", flexWrap: "wrap", gap: 5 },
  heroMetaIcon: { width: 14, height: 14 },
  rising: { fontSize: 12, fontWeight: "600", color: ACCENT },
  dot: { fontSize: 12, color: MUTED },
  confidence: { fontSize: 12, fontWeight: "500", color: MUTED },
  statRow: { flexDirection: "row", gap: 12, marginBottom: 18 },
  statCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: BORDER,
    padding: 17,
    minHeight: 118,
  },
  statHead: { flexDirection: "row", alignItems: "center", gap: 6 },
  statIcon: { width: 14, height: 14 },
  statLabel: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.5,
    color: MUTED,
  },
  statValueLg: {
    marginTop: 10,
    fontSize: 24,
    fontWeight: "600",
    color: "#fff",
  },
  statValueSm: {
    marginTop: 10,
    fontSize: 15,
    fontWeight: "600",
    color: "#fff",
  },
  statDesc: {
    marginTop: 4,
    fontSize: 11,
    fontWeight: "500",
    color: "#65857c",
    lineHeight: 16,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.55,
    color: MUTED,
    marginBottom: 10,
  },
  sectionSp: { marginTop: 6 },
  chipWrap: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 6 },
  chip: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: CHIP_BORDER,
    backgroundColor: CHIP_BG,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  chipText: { fontSize: 13, fontWeight: "500", color: CHIP_TEXT },
  footerHint: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 14,
    opacity: 0.85,
  },
  footerHintText: { fontSize: 11, color: MUTED, flex: 1 },
});
