import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useRef, useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { fetchRiskLocationCityMarkers, type RiskCityRow } from "../../api/riskLocationsClient";
import type { GeocodeFeature } from "../../api/mapboxClient";
import { getGeocodeForward } from "../../api/mapboxClient";
import { Fonts } from "../../constants/typography";
import { useDebouncedValue } from "../../hooks/useDebouncedValue";
import type { AreaLevel } from "../../lib/insuranceConfig";
import type { InsuranceStackParamList } from "./insuranceNavigation";
import { useInsurance } from "./InsuranceContext";
import { Eyebrow, Ins, InsuranceScreen, PrimaryButton, ProgressBar, QuestionHeader } from "./ui";

type Props = NativeStackScreenProps<InsuranceStackParamList, "InsuranceLocation">;

const AREA_ORDER: AreaLevel[] = ["far", "close", "inside"];
const AREA_SHORT: Record<AreaLevel, string> = {
  far: "Lower risk",
  close: "Average",
  inside: "Higher risk",
};

type PlaceHit = { id: string; label: string; lat: number; lng: number };

function featureLabel(feature: GeocodeFeature): string {
  if (feature.place_name) return feature.place_name;
  const props = feature.properties;
  if (props?.full_address) return props.full_address;
  if (props?.name && props.place_formatted) return `${props.name}, ${props.place_formatted}`;
  return props?.name || feature.text || "";
}

function featurePoint(feature: GeocodeFeature): { lat: number; lng: number } | null {
  const coords = feature.geometry?.coordinates;
  if (!coords || coords.length < 2) return null;
  const lng = Number(coords[0]);
  const lat = Number(coords[1]);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
  return { lat, lng };
}

function distancePhrase(km: number): string {
  if (km < 1) return "less than 1 km";
  return `${Math.round(km)} km`;
}

export function InsuranceLocationScreen({ navigation }: Props) {
  const {
    config,
    placeLabel,
    area,
    areaSource,
    nearestRiskLabel,
    distanceKm,
    applyPlace,
    clearPlace,
    chooseOutside,
    setAreaManual,
  } = useInsurance();
  const [query, setQuery] = useState(placeLabel);
  const [hits, setHits] = useState<PlaceHit[]>([]);
  const [searching, setSearching] = useState(false);
  const [cities, setCities] = useState<RiskCityRow[]>([]);
  const picked = useRef<PlaceHit | null>(null);
  const debounced = useDebouncedValue(query, 350);

  useEffect(() => {
    const place = picked.current;
    if (!place || cities.length === 0 || areaSource === "manual") return;
    applyPlace(place, cities);
  }, [cities, areaSource, applyPlace]);

  useEffect(() => {
    let cancelled = false;
    fetchRiskLocationCityMarkers().then((result) => {
      if (!cancelled && result.success) setCities(result.cities);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const q = debounced.trim();
    if (q.length < 2 || q === placeLabel) {
      setHits([]);
      setSearching(false);
      return;
    }
    let cancelled = false;
    setSearching(true);
    getGeocodeForward(q, "en", 5).then((result) => {
      if (cancelled) return;
      const next: PlaceHit[] = [];
      for (const feature of result.data?.features || []) {
        const label = featureLabel(feature);
        const point = featurePoint(feature);
        if (!label || !point) continue;
        next.push({ id: `${label}-${point.lat}-${point.lng}`, label, ...point });
        if (next.length === 5) break;
      }
      setHits(next);
      setSearching(false);
    });
    return () => {
      cancelled = true;
    };
  }, [debounced, placeLabel]);

  const badgeColor = area === "inside" ? Ins.danger : Ins.green;
  const badgeBg = area === "inside" ? "rgba(155,59,34,0.1)" : "rgba(0,72,66,0.08)";

  return (
    <InsuranceScreen>
      <QuestionHeader step={2} onBack={() => navigation.goBack()} />
      <ProgressBar step={2} />
      <View style={styles.copy}>
        <Eyebrow>WHERE YOU LIVE</Eyebrow>
        <Text style={styles.h1}>Where do you live?</Text>
        <Text style={styles.lead}>
          Distance from a known risk area is the largest part of this estimate. A city is enough. We never need your street address.
        </Text>
      </View>

      <View style={styles.search}>
        <Ionicons name="search" size={18} color={Ins.muted} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="City or ZIP code"
          placeholderTextColor={Ins.muted}
          style={styles.searchInput}
          autoCorrect={false}
        />
        {searching ? <ActivityIndicator size="small" color={Ins.green} /> : null}
        {query ? (
          <Pressable
        onPress={() => {
          picked.current = null;
          setQuery("");
          setHits([]);
          clearPlace();
        }}
            accessibilityLabel="Clear location"
            hitSlop={8}
          >
            <Ionicons name="close" size={16} color={Ins.muted} />
          </Pressable>
        ) : null}
      </View>

      {hits.length > 0 ? (
        <View style={styles.hits}>
          {hits.map((hit) => (
            <Pressable
              key={hit.id}
              onPress={() => {
                picked.current = hit;
                setQuery(hit.label);
                setHits([]);
                applyPlace(hit, cities);
              }}
              style={styles.hit}
            >
              <Ionicons name="location-outline" size={16} color={Ins.green} />
              <Text style={styles.hitTxt}>{hit.label}</Text>
            </Pressable>
          ))}
        </View>
      ) : null}

      {placeLabel ? (
        <View style={styles.place}>
          <Ionicons name="location-outline" size={20} color={Ins.green} />
          <View style={styles.placeCopy}>
            <Text style={styles.placeTitle}>{placeLabel}</Text>
            <Text style={styles.placeSub}>
              {areaSource === "auto" && nearestRiskLabel && distanceKm != null
                ? `${distancePhrase(distanceKm)} from ${nearestRiskLabel}`
                : areaSource === "manual"
                  ? "You chose this area type"
                  : "Choose how close this is to a risk area"}
            </Text>
            {area ? (
              <View style={[styles.badge, { backgroundColor: badgeBg }]}>
                <Text style={[styles.badgeTxt, { color: badgeColor }]}>{config.areaLabels[area].toUpperCase()}</Text>
              </View>
            ) : null}
          </View>
        </View>
      ) : null}

      <View style={styles.override}>
        <Text style={styles.overrideLabel}>Not right? Choose your area type</Text>
        <View style={styles.toggle}>
          {AREA_ORDER.map((level) => {
            const selected = area === level;
            return (
              <Pressable
                key={level}
                onPress={() => setAreaManual(level)}
                style={[styles.toggleItem, selected && styles.toggleOn]}
              >
                <Text style={[styles.toggleTxt, selected && styles.toggleTxtOn]}>{AREA_SHORT[level]}</Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <Pressable
        onPress={() => {
          picked.current = null;
          setQuery("Outside a listed risk area");
          setHits([]);
          chooseOutside();
        }}
      >
        <Text style={styles.link}>I live outside a listed risk area</Text>
      </Pressable>
      <Text style={styles.note}>
        Inside means within {config.insideRadiusKm} km of a listed risk area. Close means within {config.closeRadiusKm} km. What you type is only used to place you on the map for this estimate.
      </Text>
      <PrimaryButton
        label="Continue"
        disabled={!area}
        onPress={() => navigation.navigate("InsuranceFlights")}
      />
    </InsuranceScreen>
  );
}

const styles = StyleSheet.create({
  copy: { gap: 6 },
  h1: { fontFamily: Fonts.titleLight, fontSize: 30, lineHeight: 36, color: Ins.green },
  lead: { fontFamily: Fonts.bodyLight, fontSize: 14, lineHeight: 20, color: Ins.muted },
  search: {
    height: 48,
    borderRadius: 999,
    backgroundColor: Ins.mist,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 16,
  },
  searchInput: { flex: 1, fontFamily: Fonts.body, fontSize: 14, color: Ins.ink, paddingVertical: 0 },
  hits: { backgroundColor: Ins.mist, borderRadius: 16, overflow: "hidden" },
  hit: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "rgba(20,26,25,0.08)",
  },
  hitTxt: { flex: 1, fontFamily: Fonts.body, fontSize: 14, color: Ins.ink },
  place: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: "rgba(0,72,66,0.08)",
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  placeCopy: { flex: 1, gap: 2 },
  placeTitle: { fontFamily: Fonts.body, fontSize: 15, color: Ins.ink },
  placeSub: { fontFamily: Fonts.bodyLight, fontSize: 12, color: Ins.muted },
  badge: { alignSelf: "flex-start", borderRadius: 999, paddingHorizontal: 8, paddingVertical: 4, marginTop: 4 },
  badgeTxt: { fontFamily: Fonts.bodyMedium, fontSize: 9, letterSpacing: 0.6 },
  override: { gap: 10 },
  overrideLabel: { fontFamily: Fonts.body, fontSize: 13, color: Ins.green, textDecorationLine: "underline" },
  toggle: { flexDirection: "row", backgroundColor: Ins.mist, borderRadius: 999, padding: 4 },
  toggleItem: { flex: 1, height: 36, borderRadius: 999, alignItems: "center", justifyContent: "center" },
  toggleOn: { backgroundColor: "#fff" },
  toggleTxt: { fontFamily: Fonts.bodyLight, fontSize: 12, color: Ins.muted, textAlign: "center" },
  toggleTxtOn: { fontFamily: Fonts.body, color: Ins.ink },
  link: { fontFamily: Fonts.body, fontSize: 13, color: Ins.green, textDecorationLine: "underline" },
  note: { fontFamily: Fonts.bodyLight, fontSize: 11, lineHeight: 16, color: Ins.muted },
});
