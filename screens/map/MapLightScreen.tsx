import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  Share,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useFocusEffect } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  geocodeBestForwardCenter,
  geocodeBestForwardLabel,
  geocodeFirstFeatureLabel,
  getGeocodeForward,
  getGeocodeReverse,
} from "../../api/mapboxClient";
import { buildCityRiskMapContext } from "../../lib/buildCityRiskMapContext";
import {
  CityRiskPopupModal,
  type CityRiskMapContext,
} from "../../components/CityRiskPopupModal";
import {
  LondonMapboxMap,
  type LondonMapboxMapHandle,
} from "../../components/LondonMapboxMap";
import { RemoteIcon } from "../../components/RemoteIcon";
import { RiskZoneProximityBanner } from "../../components/RiskZoneProximityBanner";
import { LIGHT_MAP_MARKERS, LONDON_CENTER } from "../../constants/londonMapMarkers";
import { API_BASE } from "../../constants/apiConfig";
import { images } from "../../constants/images";
import { useDeviceLocation } from "../../hooks/useDeviceLocation";
import { useRiskCityMarkers } from "../../hooks/useRiskCityMarkers";
import { useTopWatchMapMarkerImage } from "../../hooks/useTopWatchMapMarkerImage";
import type { MapMarker } from "../../types/mapMarker";
import * as session from "../../lib/session";
import { isUserInRiskZone } from "../../lib/mapRiskProximity";
import type { RootStackParamList } from "../../navigation/types";

type Props = NativeStackScreenProps<RootStackParamList, "MapLight">;

const bottomNav: {
  id: string;
  label: string;
  icon: string;
  active: boolean;
  w: number;
  h: number;
}[] = [
  { id: "home", label: "Home", icon: images.navIconHome4, active: false, w: 24, h: 24 },
  { id: "value", label: "Value", icon: images.container5, active: false, w: 23, h: 23 },
  { id: "travel", label: "", icon: images.travelNav, active: true, w: 81, h: 105 },
  { id: "watchs", label: "Watchs", icon: images.icon6, active: false, w: 23, h: 22 },
  { id: "profile", label: "Profile", icon: images.icon2, active: false, w: 23, h: 23 },
];

export function MapLightScreen({ navigation }: Props) {
  const mapRef = useRef<LondonMapboxMapHandle>(null);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [avatarInitial, setAvatarInitial] = useState("U");

  const refreshSessionAvatar = useCallback(async () => {
    const d = await session.getUserDataJson();
    const raw = d?.profileImage?.trim();
    if (raw?.startsWith("http://") || raw?.startsWith("https://")) {
      setProfileImage(raw);
    } else if (raw?.startsWith("/")) {
      setProfileImage(`${API_BASE.replace(/\/$/, "")}${raw}`);
    } else {
      setProfileImage(null);
    }
    setAvatarInitial((d?.email && d.email[0] ? d.email[0] : "U").toUpperCase());
  }, []);

  useFocusEffect(
    useCallback(() => {
      void refreshSessionAvatar();
    }, [refreshSessionAvatar]),
  );

  const { coordinate, status, message: locMessage } = useDeviceLocation();
  const { markers: riskMarkers, cities: riskCities, error: riskErr, loaded: riskLoaded } =
    useRiskCityMarkers();
  const userMarkerImageUri = useTopWatchMapMarkerImage();
  const mapCenter: [number, number] = coordinate ?? LONDON_CENTER;
  const [mapFocus, setMapFocus] = useState<[number, number] | null>(null);
  const mapCameraCenter = useMemo((): [number, number] => mapFocus ?? mapCenter, [mapFocus, mapCenter]);

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchBusy, setSearchBusy] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [cityRiskContext, setCityRiskContext] = useState<CityRiskMapContext | null>(null);
  const [geocodePinLabel, setGeocodePinLabel] = useState<string | null>(null);
  const [geocodePinQuery, setGeocodePinQuery] = useState<string | null>(null);

  const fallbackMarkers = coordinate ? [] : LIGHT_MAP_MARKERS;
  const [travelOn, setTravelOn] = useState(false);
  const markers = travelOn ? riskMarkers : fallbackMarkers;
  const defaultZoom = useMemo(() => (coordinate ? 15 : 13), [coordinate]);
  const [zoomLevel, setZoomLevel] = useState(defaultZoom);

  useEffect(() => {
    setZoomLevel(defaultZoom);
  }, [defaultZoom]);

  const recenterOnUserLocation = () => {
    setMapFocus(null);
    setGeocodePinLabel(null);
    setGeocodePinQuery(null);
    setZoomLevel(defaultZoom);
    const target = coordinate ?? LONDON_CENTER;
    mapRef.current?.flyToCenter(target, defaultZoom);
  };

  const [mapAreaLabel, setMapAreaLabel] = useState<string | null>(null);
  const [apiErr, setApiErr] = useState<string | null>(null);

  useEffect(() => {
    if (status === "loading") {
      setMapAreaLabel(null);
      setApiErr(null);
      return;
    }
    let cancelled = false;
    const [lon, lat] = mapCameraCenter;
    (async () => {
      const r = await getGeocodeReverse(lon, lat);
      if (cancelled) return;
      const label = geocodeFirstFeatureLabel(r.data);
      if (r.success && label) {
        const suffix =
          status === "denied" || status === "error"
            ? locMessage
              ? ` · ${locMessage}`
              : ""
            : "";
        setMapAreaLabel(`${label}${suffix}`);
        setApiErr(null);
      } else {
        setMapAreaLabel(null);
        setApiErr(r.message || "Geocode: no result");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [status, mapCameraCenter, locMessage]);

  const riskStripErr = travelOn && riskLoaded ? riskErr : null;
  const stripErr = apiErr || riskStripErr;
  const stripText =
    stripErr ||
    mapAreaLabel ||
    (status === "loading"
      ? "Getting your location…"
      : travelOn && !riskLoaded
        ? "Loading risk map…"
        : null) ||
    "Connecting to map API…";

  const submitSearch = async () => {
    const q = searchQuery.trim();
    if (!q) return;
    setSearchBusy(true);
    try {
      const res = await getGeocodeForward(q);
      if (!res.success) {
        Alert.alert("Search", res.message ?? "Could not search");
        return;
      }
      const pt = geocodeBestForwardCenter(res.data, q);
      if (!pt) {
        Alert.alert("Search", "No matching place found.");
        return;
      }
      const title = geocodeBestForwardLabel(res.data, q) ?? q;
      setMapFocus(pt);
      setGeocodePinLabel(title);
      setGeocodePinQuery(q);
      setZoomLevel(15.5);
      setSearchOpen(false);
      setSearchQuery("");
    } finally {
      setSearchBusy(false);
    }
  };

  const mapMarkers = useMemo((): MapMarker[] => {
    const list = [...markers];
    if (mapFocus != null && geocodePinLabel) {
      const [lng, lat] = mapFocus;
      list.push({
        id: "mapbox-geocode-active",
        label: geocodePinLabel,
        coordinate: mapFocus,
        subtitle: "Resolved with Mapbox (via nanoApi)",
        kind: "mapbox-geocode",
        details: [
          { label: "Your search", value: geocodePinQuery ?? "—" },
          {
            label: "Coordinates (lat, lng)",
            value: `${lat.toFixed(5)}, ${lng.toFixed(5)}`,
          },
          {
            label: "API",
            value: "GET /api/mapbox/geocode/forward · Mapbox Geocoding",
          },
        ],
      });
    }
    return list;
  }, [markers, mapFocus, geocodePinLabel, geocodePinQuery]);

  const onCityRiskPinPress = useCallback(
    (marker: MapMarker) => {
      setCityRiskContext(buildCityRiskMapContext(marker, riskCities));
    },
    [riskCities],
  );

  const riskZoneNearby = useMemo(
    () =>
      isUserInRiskZone(
        status === "granted" ? coordinate : null,
        mapMarkers,
      ),
    [status, coordinate, mapMarkers],
  );

  return (
    <SafeAreaView style={styles.root} edges={["top", "left", "right"]}>
      <View style={styles.body}>
        <View style={styles.header}>
          <View style={styles.headerMain}>
            <Pressable
              onPress={() => navigation.navigate("Home")}
              style={({ pressed }) => (pressed ? { opacity: 0.7 } : undefined)}
            >
              <RemoteIcon uri={images.menu} width={24} height={24} />
            </Pressable>
            <Image
              source={{ uri: images.logoMapLight }}
              style={{ width: 164, height: 26 }}
              resizeMode="contain"
            />
            {profileImage ? (
              <Image
                source={{ uri: profileImage }}
                style={styles.smAvatar}
                resizeMode="cover"
              />
            ) : (
              <View style={[styles.smAvatar, styles.smAvatarPh]}>
                <Text style={styles.smAvatarPhTxt}>{avatarInitial}</Text>
              </View>
            )}
          </View>
          <View style={styles.hairline} />
          <View style={styles.apiStrip}>
            <Text style={stripErr ? styles.apiErrText : styles.apiOkText} numberOfLines={1}>
              {stripText}
            </Text>
          </View>
        </View>

        <View style={styles.mapBlock}>
          <LondonMapboxMap
            ref={mapRef}
            variant="light"
            markers={mapMarkers}
            center={mapCameraCenter}
            userMarkerCoordinate={mapCenter}
            userInRiskZone={riskZoneNearby}
            zoomLevel={zoomLevel}
            showUserMarker
            userMarkerImageUri={userMarkerImageUri}
            onCityRiskPinPress={onCityRiskPinPress}
          />
          <View pointerEvents="none" style={StyleSheet.absoluteFill}>
            <LinearGradient
              colors={["rgba(2, 63, 60, 0.06)", "rgba(0,0,0,0)"]}
              style={StyleSheet.absoluteFill}
              start={{ x: 0.5, y: 0 }}
              end={{ x: 0.5, y: 0.35 }}
            />
          </View>
          <View pointerEvents="box-none" style={StyleSheet.absoluteFill}>
            <View style={styles.travelBar}>
              <View style={styles.travelRow}>
                <RemoteIcon uri={images.container4} width={34} height={33} />
                <View style={styles.tTextWrap}>
                  <Text style={styles.tTitle}>
                    Travel Mode {travelOn ? "On" : "Off"}
                  </Text>
                </View>
                <Switch
                  value={travelOn}
                  onValueChange={setTravelOn}
                  trackColor={{ false: "#e5e5ea", true: "#ba9156" }}
                  thumbColor="#f5f6fa"
                />
              </View>
              <RiskZoneProximityBanner visible={riskZoneNearby} />
            </View>
            <View style={styles.mapFabWrap} pointerEvents="box-none">
              <View style={styles.mapFabPanel}>
                <View style={styles.mapFabColumn}>
                <Pressable
                  accessibilityLabel="Search place"
                  onPress={() => setSearchOpen(true)}
                  style={({ pressed }) => [
                    styles.mapFabCircle,
                    pressed && styles.mapFabCirclePressed,
                  ]}
                >
                  <Ionicons name="search" size={18} color="#BA9156" />
                </Pressable>
                <Pressable
                  accessibilityLabel="Follow your location"
                  onPress={recenterOnUserLocation}
                  style={({ pressed }) => [
                    styles.mapFabCircle,
                    pressed && styles.mapFabCirclePressed,
                  ]}
                >
                  <Ionicons name="navigate" size={18} color="#BA9156" />
                </Pressable>
                <Pressable
                  accessibilityLabel="Map filters"
                  onPress={() => {
                    recenterOnUserLocation();
                    setFiltersOpen(true);
                  }}
                  style={({ pressed }) => [
                    styles.mapFabCircle,
                    pressed && styles.mapFabCirclePressed,
                  ]}
                >
                  <MaterialCommunityIcons name="tune-vertical" size={18} color="#BA9156" />
                </Pressable>
                <Pressable
                  accessibilityLabel="Share this map view"
                  onPress={async () => {
                    const [lng, lat] = mapCameraCenter;
                    const label = mapAreaLabel || "Nano map";
                    try {
                      await Share.share({
                        message: `${label}\n${lat.toFixed(5)}, ${lng.toFixed(5)}\n`,
                      });
                    } catch {
                      /* user dismissed */
                    }
                  }}
                  style={({ pressed }) => [
                    styles.mapFabCircle,
                    pressed && styles.mapFabCirclePressed,
                  ]}
                >
                  <Ionicons name="share-outline" size={18} color="#BA9156" />
                </Pressable>
                </View>
              </View>
            </View>
          </View>
        </View>

        <CityRiskPopupModal
          visible={cityRiskContext != null}
          context={cityRiskContext}
          onClose={() => setCityRiskContext(null)}
        />

        <Modal
          visible={searchOpen}
          transparent
          animationType="fade"
          onRequestClose={() => setSearchOpen(false)}
        >
          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : undefined}
            style={styles.modalRoot}
          >
            <Pressable style={styles.modalDim} onPress={() => setSearchOpen(false)} />
            <View style={styles.searchCard}>
              <Text style={styles.modalTitle}>Search map</Text>
              <TextInput
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder="City, address, place…"
                placeholderTextColor="#9ca3af"
                style={styles.searchInput}
                autoCapitalize="words"
                returnKeyType="search"
                onSubmitEditing={() => {
                  void submitSearch();
                }}
              />
              <View style={styles.modalActions}>
                <Pressable
                  onPress={() => setSearchOpen(false)}
                  style={({ pressed }) => [styles.modalBtnGhost, pressed && { opacity: 0.75 }]}
                >
                  <Text style={styles.modalBtnGhostTxt}>Cancel</Text>
                </Pressable>
                <Pressable
                  onPress={() => {
                    void submitSearch();
                  }}
                  style={({ pressed }) => [
                    styles.modalBtnPrimary,
                    searchBusy && styles.modalBtnDisabled,
                    pressed && !searchBusy && { opacity: 0.9 },
                  ]}
                  disabled={searchBusy}
                >
                  {searchBusy ? (
                    <ActivityIndicator color="#fff" />
                  ) : (
                    <Text style={styles.modalBtnPrimaryTxt}>Go</Text>
                  )}
                </Pressable>
              </View>
            </View>
          </KeyboardAvoidingView>
        </Modal>

        <Modal
          visible={filtersOpen}
          transparent
          animationType="fade"
          onRequestClose={() => setFiltersOpen(false)}
        >
          <View style={styles.modalRoot}>
            <Pressable style={styles.modalDim} onPress={() => setFiltersOpen(false)} />
            <View style={styles.filterCard}>
              <Text style={styles.modalTitle}>Map options</Text>
              <View style={styles.filterRow}>
                <Text style={styles.filterLabel}>Travel mode (risk pins)</Text>
                <Switch
                  value={travelOn}
                  onValueChange={setTravelOn}
                  trackColor={{ false: "#e5e5ea", true: "#ba9156" }}
                  thumbColor="#f5f6fa"
                />
              </View>
              <Pressable
                onPress={() => {
                  recenterOnUserLocation();
                  setFiltersOpen(false);
                  navigation.navigate("MapDark");
                }}
                style={({ pressed }) => [styles.filterLink, pressed && { opacity: 0.85 }]}
              >
                <Text style={styles.filterLinkTxt}>Dark basemap</Text>
                <Ionicons name="chevron-forward" size={18} color="#ba9156" />
              </Pressable>
              <Pressable
                onPress={() => setFiltersOpen(false)}
                style={({ pressed }) => [styles.modalBtnPrimaryWide, pressed && { opacity: 0.92 }]}
              >
                <Text style={styles.modalBtnPrimaryTxtLight}>Done</Text>
              </Pressable>
            </View>
          </View>
        </Modal>

        <View style={styles.footer}>
          <View style={styles.navRow}>
            {bottomNav.map((item) => (
              <Pressable
                key={item.id}
                onPress={() => {
                  if (item.id === "home") navigation.navigate("Home");
                  if (item.id === "value") navigation.navigate("Value");
                  if (item.id === "watchs") navigation.navigate("Tutorials");
                  if (item.id === "profile") navigation.navigate("Profile");
                  if (item.id === "travel") navigation.navigate("MapDark");
                }}
                style={({ pressed }) => [
                  item.id === "travel" ? styles.navCenter : styles.navItem,
                  pressed && { opacity: 0.7 },
                ]}
              >
                {item.id === "travel" ? (
                  <RemoteIcon
                    uri={item.icon}
                    width={item.w}
                    height={item.h}
                    style={{ marginTop: -24 }}
                  />
                ) : (
                  <>
                    <RemoteIcon uri={item.icon} width={item.w} height={item.h} />
                    <Text style={styles.navTxt}>{item.label}</Text>
                  </>
                )}
              </Pressable>
            ))}
          </View>
          <View style={styles.bottomBar} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#dedede" },
  body: { flex: 1, maxWidth: 375, width: "100%", alignSelf: "center", backgroundColor: "#fff" },
  header: { backgroundColor: "#fcfcfc" },
  headerMain: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 19,
    paddingTop: 16,
    paddingBottom: 0,
  },
  smAvatar: { width: 40, height: 36, borderRadius: 18 },
  smAvatarPh: {
    backgroundColor: "#e8eceb",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(2, 63, 60, 0.12)",
  },
  smAvatarPhTxt: { color: "#023f3c", fontWeight: "700", fontSize: 15 },
  hairline: { height: StyleSheet.hairlineWidth, backgroundColor: "#e0e0e0", marginHorizontal: 23, marginTop: 8 },
  apiStrip: { paddingHorizontal: 16, paddingBottom: 6, paddingTop: 4, backgroundColor: "#fcfcfc" },
  apiOkText: { color: "#6b7280", fontSize: 11 },
  apiErrText: { color: "#b91c1c", fontSize: 11 },
  mapBlock: { flex: 1, minHeight: 280, position: "relative" },
  travelBar: {
    position: "absolute",
    top: 14,
    left: "50%",
    marginLeft: -151.5,
    width: 303,
    zIndex: 2,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.9)",
    backgroundColor: "rgba(255,255,255,0.9)",
    paddingLeft: 11,
    paddingRight: 7,
    paddingBottom: 8,
  },
  travelRow: { flexDirection: "row", alignItems: "center", minHeight: 48, gap: 6 },
  tTextWrap: { flex: 1, marginLeft: 8 },
  tTitle: { fontSize: 18, fontWeight: "500", color: "#023f3c" },
  mapFabWrap: {
    position: "absolute",
    left: 13,
    bottom: 24,
    zIndex: 3,
  },
  mapFabPanel: {
    width: 44,
    height: 173,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  mapFabColumn: {
    flexDirection: "column",
    alignItems: "center",
    gap: 8,
  },
  mapFabCircle: {
    width: 33,
    height: 33,
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: "#E6E6E6",
    backgroundColor: "#FFF",
    justifyContent: "center",
    alignItems: "center",
    flexShrink: 0,
  },
  mapFabCirclePressed: { opacity: 0.78 },
  modalRoot: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  modalDim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  searchCard: {
    backgroundColor: "#fff",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    padding: 18,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 6,
  },
  filterCard: {
    backgroundColor: "#fff",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    padding: 18,
    marginHorizontal: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 6,
  },
  modalTitle: { color: "#023f3c", fontSize: 18, fontWeight: "600", marginBottom: 12 },
  searchInput: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: "#111827",
    marginBottom: 16,
    backgroundColor: "#fafafa",
  },
  modalActions: { flexDirection: "row", justifyContent: "flex-end", gap: 12, alignItems: "center" },
  modalBtnGhost: { paddingVertical: 10, paddingHorizontal: 14 },
  modalBtnGhostTxt: { color: "#6b7280", fontSize: 16 },
  modalBtnPrimary: {
    backgroundColor: "#ba9156",
    paddingVertical: 10,
    paddingHorizontal: 22,
    borderRadius: 10,
    minWidth: 72,
    alignItems: "center",
  },
  modalBtnPrimaryWide: {
    backgroundColor: "#ba9156",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 8,
  },
  modalBtnDisabled: { opacity: 0.55 },
  modalBtnPrimaryTxt: { color: "#fff", fontSize: 16, fontWeight: "600" },
  modalBtnPrimaryTxtLight: { color: "#fff", fontSize: 16, fontWeight: "600" },
  filterRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
    paddingVertical: 4,
  },
  filterLabel: { color: "#374151", fontSize: 15, flex: 1, marginRight: 12 },
  filterLink: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#e5e7eb",
    marginBottom: 8,
  },
  filterLinkTxt: { color: "#023f3c", fontSize: 15, fontWeight: "500" },
  footer: {
    minHeight: 111,
    borderTopWidth: 1,
    borderColor: "#f5efea",
    backgroundColor: "#fff",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    marginTop: -1,
  },
  navRow: { flexDirection: "row", justifyContent: "space-between", paddingHorizontal: 20, paddingTop: 18 },
  navItem: { alignItems: "center", minWidth: 48, minHeight: 44, gap: 4 },
  navCenter: { alignItems: "center", justifyContent: "flex-start" },
  navTxt: { fontSize: 12, lineHeight: 16.5, color: "#023f3c" },
  bottomBar: {
    position: "absolute",
    bottom: 13,
    left: "50%",
    marginLeft: -67,
    width: 135,
    height: 5,
    borderRadius: 3,
    backgroundColor: "#e6e6e6",
  },
});
