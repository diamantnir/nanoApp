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
import { DARK_MAP_MARKERS, LONDON_CENTER } from "../../constants/londonMapMarkers";
import { images } from "../../constants/images";
import { useDeviceLocation } from "../../hooks/useDeviceLocation";
import { useRiskCityMarkers } from "../../hooks/useRiskCityMarkers";
import { useTopWatchMapMarkerImage } from "../../hooks/useTopWatchMapMarkerImage";
import type { MapMarker } from "../../types/mapMarker";
import * as session from "../../lib/session";
import { isUserInRiskZone } from "../../lib/mapRiskProximity";
import type { RootStackParamList } from "../../navigation/types";

type Props = NativeStackScreenProps<RootStackParamList, "MapDark">;

const navLeft = [
  { label: "Home", icon: images.navIconHome3, w: 24, h: 24, active: false as const, big: false as const },
  { label: "Value", icon: images.container5, w: 23, h: 23, active: false, big: false },
  {
    label: "",
    icon: images.container3,
    w: 54,
    h: 70,
    active: true,
    big: true,
  },
  { label: "Watchs", icon: images.icon6, w: 23, h: 22, active: false, big: false },
  { label: "Profile", icon: images.icon2, w: 23, h: 23, active: false, big: false },
];

export function MapDarkScreen({ navigation }: Props) {
  const mapRef = useRef<LondonMapboxMapHandle>(null);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [avatarInitial, setAvatarInitial] = useState("U");

  const refreshSessionAvatar = useCallback(async () => {
    const d = await session.getUserDataJson();
    if (d?.profileImage?.startsWith("http")) setProfileImage(d.profileImage);
    else setProfileImage(null);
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
  /** Search / “go to place” overrides camera until user taps Navigate. */
  const [mapFocus, setMapFocus] = useState<[number, number] | null>(null);
  const mapCameraCenter = useMemo((): [number, number] => mapFocus ?? mapCenter, [mapFocus, mapCenter]);

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchBusy, setSearchBusy] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [cityRiskContext, setCityRiskContext] = useState<CityRiskMapContext | null>(null);
  const [geocodePinLabel, setGeocodePinLabel] = useState<string | null>(null);
  const [geocodePinQuery, setGeocodePinQuery] = useState<string | null>(null);
  const fallbackMarkers = coordinate ? [] : DARK_MAP_MARKERS;
  const [travelOn, setTravelOn] = useState(true);
  const markers = travelOn ? riskMarkers : fallbackMarkers;
  const defaultZoom = useMemo(() => (coordinate ? 15 : 13), [coordinate]);
  const [zoomLevel, setZoomLevel] = useState(defaultZoom);

  useEffect(() => {
    setZoomLevel(defaultZoom);
  }, [defaultZoom]);

  /** Clears search focus so the map uses GPS (or London fallback); reverse geocode runs for those coords. */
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
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <Pressable
            onPress={() => navigation.navigate("Home")}
            style={({ pressed }) => (pressed ? { opacity: 0.7 } : undefined)}
            hitSlop={8}
            accessibilityLabel="Back to home"
          >
            <RemoteIcon uri={images.menu} width={24} height={24} />
          </Pressable>
          <Image
            source={{ uri: images.logoMapDark }}
            style={{ width: 164, height: 26 }}
            resizeMode="contain"
          />
          {profileImage ? (
            <Image source={{ uri: profileImage }} style={styles.headerAvatar} resizeMode="cover" />
          ) : (
            <View style={[styles.headerAvatar, styles.headerAvatarPh]}>
              <Text style={styles.headerAvatarPhTxt}>{avatarInitial}</Text>
            </View>
          )}
        </View>
        <View style={styles.headerHairline} />
        <View style={styles.apiStrip}>
          <Text style={stripErr ? styles.apiErrText : styles.apiOkText} numberOfLines={1}>
            {stripText}
          </Text>
        </View>
      </View>

      <View style={styles.mapArea}>
        <LondonMapboxMap
          ref={mapRef}
          variant="dark"
          markers={mapMarkers}
          center={mapCameraCenter}
          userMarkerCoordinate={mapCenter}
          userInRiskZone={riskZoneNearby}
          height={590}
          zoomLevel={zoomLevel}
          showUserMarker
          userMarkerImageUri={userMarkerImageUri}
          onCityRiskPinPress={onCityRiskPinPress}
        />
        <View pointerEvents="box-none" style={StyleSheet.absoluteFill}>
          <LinearGradient
            pointerEvents="none"
            colors={["rgba(0,0,0,0)", "rgba(0,0,0,0.2)"]}
            style={StyleSheet.absoluteFill}
          />
        </View>
        <View style={styles.travelPill} pointerEvents="box-none">
          <View style={styles.travelPillCard}>
            <View style={styles.travelRow}>
              <RemoteIcon uri={images.container4} width={34} height={33} />
              <View style={styles.travelTextCol}>
                <Text style={styles.travelTitle}>
                  Travel Mode {travelOn ? "On" : "Off"}
                </Text>
              </View>
              <View style={styles.switchWrap}>
                <Switch
                  value={travelOn}
                  onValueChange={setTravelOn}
                  trackColor={{ false: "#555", true: "#ba9156" }}
                  thumbColor="#f5efea"
                />
              </View>
            </View>
            <RiskZoneProximityBanner visible={riskZoneNearby} />
          </View>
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
                <Ionicons name="search" size={18} color="#fff" />
              </Pressable>
              <Pressable
                accessibilityLabel="Follow your location"
                onPress={recenterOnUserLocation}
                style={({ pressed }) => [
                  styles.mapFabCircle,
                  pressed && styles.mapFabCirclePressed,
                ]}
              >
                <Ionicons name="navigate" size={18} color="#fff" />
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
                <MaterialCommunityIcons name="tune-vertical" size={18} color="#fff" />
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
                <Ionicons name="share-outline" size={18} color="#fff" />
              </Pressable>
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
              placeholderTextColor="rgba(255,255,255,0.45)"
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
                  <ActivityIndicator color="#1c1c1c" />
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
                trackColor={{ false: "#555", true: "#ba9156" }}
                thumbColor="#f5efea"
              />
            </View>
            <Pressable
              onPress={() => {
                recenterOnUserLocation();
                setFiltersOpen(false);
                navigation.navigate("MapLight");
              }}
              style={({ pressed }) => [styles.filterLink, pressed && { opacity: 0.85 }]}
            >
              <Text style={styles.filterLinkTxt}>Light basemap</Text>
              <Ionicons name="chevron-forward" size={18} color="#ba9156" />
            </Pressable>
            <Pressable
              onPress={() => setFiltersOpen(false)}
              style={({ pressed }) => [styles.modalBtnPrimaryWide, pressed && { opacity: 0.92 }]}
            >
              <Text style={styles.modalBtnPrimaryTxt}>Done</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      <View style={styles.tabBar}>
        <View style={styles.tabRow}>
          {navLeft.map((item, index) => (
            <Pressable
              key={index}
              onPress={() => {
                if (item.label === "Home") navigation.navigate("Home");
                if (item.label === "Value") navigation.navigate("Value");
                if (item.label === "Watchs") navigation.navigate("Tutorials");
                if (item.label === "Profile") navigation.navigate("Profile");
                if (item.big) navigation.navigate("MapLight");
              }}
              style={({ pressed }) => [
                item.big ? { paddingTop: 0 } : styles.tabItem,
                pressed && { opacity: 0.7 },
              ]}
            >
              {item.big ? (
                <RemoteIcon uri={item.icon} width={item.w} height={item.h} />
              ) : (
                <>
                  <RemoteIcon uri={item.icon} width={item.w} height={item.h} />
                  <Text style={styles.tabLabel}>{item.label}</Text>
                </>
              )}
            </Pressable>
          ))}
        </View>
        <View style={styles.homeIndicator} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#1c1c1c", minHeight: 727 },
  header: { backgroundColor: "#1c1c1c", zIndex: 30 },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 19,
    paddingTop: 12,
    paddingBottom: 8,
  },
  headerAvatar: { width: 40, height: 40, borderRadius: 20, borderWidth: 1, borderColor: "#fff" },
  headerAvatarPh: {
    backgroundColor: "#282931",
    alignItems: "center",
    justifyContent: "center",
  },
  headerAvatarPhTxt: { color: "#fff", fontWeight: "700", fontSize: 16 },
  headerHairline: { height: StyleSheet.hairlineWidth, backgroundColor: "rgba(255,255,255,0.2)" },
  apiStrip: { paddingHorizontal: 16, paddingBottom: 6, paddingTop: 4 },
  apiOkText: { color: "rgba(255,255,255,0.55)", fontSize: 11 },
  apiErrText: { color: "#ff9e9e", fontSize: 11 },
  mapArea: { height: 590, width: "100%", position: "relative", backgroundColor: "#1c1c1c" },
  travelPill: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    paddingTop: 14,
    alignItems: "center",
    zIndex: 2,
  },
  travelPillCard: {
    width: 303,
    minHeight: 48,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
    backgroundColor: "rgba(2, 63, 60, 0.8)",
    paddingHorizontal: 11,
    paddingTop: 6,
    paddingBottom: 10,
  },
  travelRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  travelTextCol: { flex: 1, marginLeft: 16, justifyContent: "center" },
  travelTitle: { fontSize: 18, fontWeight: "500", color: "#fff" },
  switchWrap: { transform: [{ scale: 0.9 }] },
  mapFabWrap: {
    position: "absolute",
    bottom: 92,
    left: 13,
    zIndex: 3,
  },
  mapFabPanel: {
    width: 44,
    height: 173,
    borderRadius: 20,
    backgroundColor: "#224238",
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
    borderColor: "rgba(230, 230, 230, 0.3)",
    backgroundColor: "#023F3C",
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
    backgroundColor: "rgba(0,0,0,0.55)",
  },
  searchCard: {
    backgroundColor: "#2e2e2e",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    padding: 18,
  },
  filterCard: {
    backgroundColor: "#2e2e2e",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    padding: 18,
    marginHorizontal: 8,
  },
  modalTitle: { color: "#fff", fontSize: 18, fontWeight: "600", marginBottom: 12 },
  searchInput: {
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: "#fff",
    marginBottom: 16,
  },
  modalActions: { flexDirection: "row", justifyContent: "flex-end", gap: 12, alignItems: "center" },
  modalBtnGhost: { paddingVertical: 10, paddingHorizontal: 14 },
  modalBtnGhostTxt: { color: "rgba(255,255,255,0.75)", fontSize: 16 },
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
  modalBtnPrimaryTxt: { color: "#1c1c1c", fontSize: 16, fontWeight: "600" },
  filterRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
    paddingVertical: 4,
  },
  filterLabel: { color: "rgba(255,255,255,0.9)", fontSize: 15, flex: 1, marginRight: 12 },
  filterLink: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "rgba(255,255,255,0.12)",
    marginBottom: 8,
  },
  filterLinkTxt: { color: "#fff", fontSize: 15 },
  tabBar: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 88,
    backgroundColor: "#1c1c1c",
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.15)",
    zIndex: 20,
  },
  tabRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  tabItem: { alignItems: "center", width: 48, paddingTop: 6, gap: 4 },
  tabLabel: { color: "rgba(255,255,255,0.7)", fontSize: 13, lineHeight: 16.5 },
  homeIndicator: {
    position: "absolute",
    left: 100,
    top: 75,
    width: 135,
    height: 5,
    borderRadius: 3,
    backgroundColor: "rgba(255,255,255,0.2)",
  },
});
