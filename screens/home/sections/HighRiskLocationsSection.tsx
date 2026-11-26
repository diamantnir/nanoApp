import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import * as Location from "expo-location";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { LoadingPassImage } from "../../../components/LoadingPassImage";
import { API_CONFIG, buildApiUrl } from "../../../lib/userApi";
import type { RootStackParamList } from "../../../navigation/types";
import { Fonts } from "../../../constants/typography";
import type { RiskCityRow } from "../../../api/riskLocationsClient";
import { HomeAreaPopupModal } from "../../../components/HomeAreaPopupModal";
import { getTravelMode, mapScreenForTravelMode } from "../../../lib/travelMode";

type RiskCityWithScore = RiskCityRow & {
  score: number;
  distanceKm: number;
};

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, keyof RootStackParamList>;
};

/** Haversine distance in km between two lat/lng points. */
function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

/** Average watch_theft_risk across all neighborhoods that have it. */
function cityRiskScore(neighborhoods: RiskCityRow["neighborhoods"]): number {
  const list = neighborhoods ?? [];
  const scores = list
    .map((n) =>
      typeof n.filter_data?.watch_theft_risk === "number"
        ? n.filter_data.watch_theft_risk
        : null,
    )
    .filter((s): s is number => s !== null);
  if (scores.length === 0) return 0;
  return scores.reduce((a, b) => a + b, 0) / scores.length;
}

/** Color tokens by score threshold. */
function riskStyle(score: number) {
  if (score > 60)
    return {
      border: "#ff4e4e",
      badgeBg: "#fde2e2",
      badgeText: "#ff4e4e",
      label: "HIGH RISK",
    };
  if (score >= 40)
    return {
      border: "#f97316",
      badgeBg: "#fff3e0",
      badgeText: "#f97316",
      label: "MEDIUM RISK",
    };
  return {
    border: "#23a55a",
    badgeBg: "#dce9df",
    badgeText: "#1d8e62",
    label: "LOW RISK",
  };
}

export function HighRiskLocationsSection({ navigation }: Props) {
  const [locations, setLocations] = useState<RiskCityWithScore[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<RiskCityWithScore | null>(null);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      setLoading(true);
      setError(null);

      try {
        // Fetch all risk cities from backend
        const res = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.RISK_LOCATIONS.LIST));
        const data = await res.json();
        if (!data.success || !Array.isArray(data.data)) {
          if (!cancelled) setError("Could not load locations");
          return;
        }
        const cities = data.data as RiskCityRow[];

        // Try to get device location; fall back to score-only sort if denied
        let userLat: number | null = null;
        let userLng: number | null = null;

        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status === "granted") {
          const pos = await Location.getCurrentPositionAsync({
            accuracy: Location.Accuracy.Balanced,
          });
          userLat = pos.coords.latitude;
          userLng = pos.coords.longitude;
        }

        if (cancelled) return;

        const scored: RiskCityWithScore[] = cities.map((c) => ({
          ...c,
          score: Math.round(cityRiskScore(c.neighborhoods)),
          distanceKm:
            userLat !== null && userLng !== null
              ? haversineKm(userLat, userLng, c.city_lat, c.city_lng)
              : Infinity,
        }));

        // Sort: if location available → by distance; otherwise → by score desc
        scored.sort((a, b) =>
          a.distanceKm !== Infinity
            ? a.distanceKm - b.distanceKm
            : b.score - a.score,
        );

        if (!cancelled) setLocations(scored.slice(0, 3));
      } catch {
        if (!cancelled) setError("Network error");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <Text style={styles.title}>High Risk Locations</Text>
        <Pressable
          onPress={() => {
            void getTravelMode().then((on) => navigation.navigate(mapScreenForTravelMode(on)));
          }}
          style={styles.mapBtn}
          hitSlop={8}
        >
          <Text style={styles.mapBtnTxt}>Explore Map</Text>
          <Ionicons name="chevron-forward" size={16} color="#014d47" />
        </Pressable>
      </View>

      {loading ? (
        <LoadingPassImage size="card" style={styles.loader} />
      ) : error ? (
        <Text style={styles.errTxt}>{error}</Text>
      ) : (
        <View style={styles.list}>
          {locations.map((loc, i) => {
            const rs = riskStyle(loc.score);
            return (
              <Pressable
                key={i}
                style={({ pressed }) => [styles.card, pressed && { opacity: 0.85 }]}
                onPress={() => setSelected(loc)}
              >
                <View style={[styles.scoreCircle, { borderColor: rs.border }]}>
                  <Text style={styles.scoreText}>{loc.score}</Text>
                </View>

                <View style={styles.cardBody}>
                  <Text style={styles.cityName} numberOfLines={1}>
                    {loc.city}, {loc.country}
                  </Text>
                  <View style={styles.tagsRow}>
                    <View style={[styles.riskBadge, { backgroundColor: rs.badgeBg }]}>
                      <Text style={[styles.riskBadgeTxt, { color: rs.badgeText }]}>
                        {rs.label}
                      </Text>
                    </View>
                    {loc.distanceKm !== Infinity && (
                      <Text style={styles.distanceTxt}>
                        {loc.distanceKm < 1
                          ? `${Math.round(loc.distanceKm * 1000)}m`
                          : `${Math.round(loc.distanceKm)}km`}
                      </Text>
                    )}
                  </View>
                </View>

                <Ionicons name="chevron-forward" size={20} color="#5f5f5f" />
              </Pressable>
            );
          })}
        </View>
      )}

      <HomeAreaPopupModal
        visible={selected !== null}
        location={selected}
        onClose={() => setSelected(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    fontSize: 22,
    fontFamily: Fonts.title,
    color: "#023F3C",
    lineHeight: 30,
  },
  mapBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  mapBtnTxt: {
    fontSize: 16,
    fontFamily: Fonts.bodyMedium,
    color: "#014d47",
  },
  loader: {
    marginVertical: 20,
  },
  errTxt: {
    fontSize: 14,
    color: "#c62828",
    marginVertical: 8,
  },
  list: {
    gap: 12,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "#d8d5d0",
    backgroundColor: "#f8f7f5",
    paddingHorizontal: 16,
    paddingVertical: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },
  scoreCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 3,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  scoreText: {
    fontSize: 14,
    fontFamily: Fonts.bodyBold,
    color: "#1f1f1f",
  },
  cardBody: {
    flex: 1,
    minWidth: 0,
    gap: 6,
  },
  cityName: {
    fontSize: 15,
    fontFamily: Fonts.titleSemiBold,
    color: "#242424",
  },
  tagsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  riskBadge: {
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  riskBadgeTxt: {
    fontSize: 10,
    fontFamily: Fonts.titleBold,
    letterSpacing: 0.6,
  },
  distanceTxt: {
    fontSize: 13,
    color: "#7a7a7a",
  },
});
