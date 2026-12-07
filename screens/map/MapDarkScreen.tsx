import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Animated,
  Image,
  Modal,
  PanResponder,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useFocusEffect } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  GEOCODE_PLACE_LABEL_TYPES,
  geocodeFirstFeatureLabel,
  geocodeShortPlaceLabel,
  getGeocodeReverse,
} from "../../api/mapboxClient";
import { buildCityRiskMapContext } from "../../lib/buildCityRiskMapContext";
import {
  CityRiskPopupModalNew,
  type CityRiskMapContext,
} from "../../components/CityRiskPopupModalNew";
import {
  LondonMapboxMap,
  type LondonMapboxMapHandle,
} from "../../components/LondonMapboxMap";
import { RemoteIcon } from "../../components/RemoteIcon";
import { NavMenuIcon } from "../../components/NavMenuIcon";
import { MAIN_NAV_MENU } from "../../constants/navIcons";
import { BottomNavBar } from "../../components/BottomNavBar";
import { TheftZoneEnteredBanner } from "../../components/TheftZoneEnteredBanner";
import { TravelModeAlertPopupModal } from "../../components/TravelModeAlertPopupModal";
import { DARK_MAP_MARKERS, LONDON_CENTER } from "../../constants/londonMapMarkers";
import { images } from "../../constants/images";
import { useDeviceLocation } from "../../hooks/useDeviceLocation";
import { useDealerMarkers } from "../../hooks/useDealerMarkers";
import { useRiskCityMarkers } from "../../hooks/useRiskCityMarkers";
import type { RiskCityRow } from "../../api/riskLocationsClient";
import { riskCitiesToMapMarkers } from "../../api/riskLocationsClient";
import { MapFiltersPopupModal } from "../../components/MapFiltersPopupModal";
import {
  buildLocationOptions,
  cityWatchTheftRiskScore,
  DEFAULT_MAP_FILTERS,
  filterRiskCities,
  type MapFiltersState,
} from "../../lib/mapFilters";
import { haversineMeters } from "../../lib/haversineMeters";
import { useDebouncedValue } from "../../hooks/useDebouncedValue";
import { useTopWatchMapMarkerImage } from "../../hooks/useTopWatchMapMarkerImage";
import type { MapMarker } from "../../types/mapMarker";
import * as session from "../../lib/session";
import { getTravelMode, mapScreenForTravelMode, setTravelMode } from "../../lib/travelMode";
import { getNearestRiskPin, getNearestRiskZoneLabel, isUserInRiskZone, type RiskZoneLevel } from "../../lib/mapRiskProximity";
import {
  ensureRiskZoneNotificationPermissions,
  notifyRiskZoneEntry,
  notifyRiskZoneExit,
} from "../../lib/riskZoneNotifications";
import type { RootStackParamList } from "../../navigation/types";
import { DealerDetailsModal } from "../../components/DealerDetailsModal";
import { DealerPopupCard } from "../../components/DealerPopupCard";
import { Fonts } from "../../constants/typography";

type Props = NativeStackScreenProps<RootStackParamList, "MapDark" | "MapLight"> & {
  appearance?: "dark" | "light";
};

type RiskFilter = "High Risk" | "Medium Risk" | "Low Risk";
type MapLayer = "all" | "dealers" | RiskFilter;
type SheetTopic = "risks" | "dealers";
type DealerListFilter = "all" | "open" | "nearest";

const MAP_LAYERS: { id: MapLayer; label: string }[] = [
  { id: "all", label: "All" },
  { id: "dealers", label: "Authorized Dealers" },
  { id: "High Risk", label: "High Risk" },
  { id: "Medium Risk", label: "Medium Risk" },
  { id: "Low Risk", label: "Low Risk" },
];

function cityAvgRisk(city: RiskCityRow): number {
  return cityWatchTheftRiskScore(city);
}

function cityRiskTier(score: number): RiskFilter {
  if (score > 60) return "High Risk";
  if (score >= 40) return "Medium Risk";
  return "Low Risk";
}

function trendFromScore(score: number): string {
  if (score > 70) return "Rising";
  if (score >= 40) return "Stable";
  return "Declining";
}

function riskTierColors(tier: RiskFilter) {
  if (tier === "High Risk")
    return { dot: "#EF4444", badge: "rgba(239,68,68,0.12)", border: "rgba(239,68,68,0.30)", text: "#EF4444" };
  if (tier === "Medium Risk")
    return { dot: "#D98D1A", badge: "rgba(217,141,26,0.12)", border: "rgba(217,141,26,0.30)", text: "#D98D1A" };
  return { dot: "#3373C7", badge: "rgba(51,115,199,0.12)", border: "rgba(51,115,199,0.30)", text: "#3373C7" };
}

function DealerStoreIcon() {
  return (
    <Svg width={23} height={23} viewBox="0 0 23 23" fill="none">
      <Path
        d="M1.90845 6.67944L6.11646 2.47142C6.294 2.29283 6.50513 2.15114 6.73768 2.05451C6.97023 1.95789 7.2196 1.90825 7.47142 1.90845H15.4294C15.6813 1.90825 15.9306 1.95789 16.1632 2.05451C16.3957 2.15114 16.6069 2.29283 16.7844 2.47142L20.9924 6.67944"
        stroke="#004842"
        strokeWidth={1.4313}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M3.81689 11.4504V19.084C3.81689 19.5902 4.01796 20.0756 4.37585 20.4335C4.73374 20.7914 5.21915 20.9924 5.72529 20.9924H17.1757C17.6818 20.9924 18.1672 20.7914 18.5251 20.4335C18.883 20.0756 19.0841 19.5902 19.0841 19.084V11.4504"
        stroke="#004842"
        strokeWidth={1.4313}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M14.3131 20.9924V17.1756C14.3131 16.6695 14.112 16.1841 13.7541 15.8262C13.3962 15.4683 12.9108 15.2672 12.4047 15.2672H10.4963C9.99015 15.2672 9.50474 15.4683 9.14685 15.8262C8.78895 16.1841 8.58789 16.6695 8.58789 17.1756V20.9924"
        stroke="#004842"
        strokeWidth={1.4313}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M1.90845 6.67944H20.9924"
        stroke="#004842"
        strokeWidth={1.4313}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function DealerRowChevron() {
  return (
    <Svg width={18} height={18} viewBox="0 0 18 18" fill="none">
      <Path
        d="M6.43872 12.8775L10.7313 8.58501L6.43872 4.29248"
        stroke="#525252"
        strokeWidth={1.43084}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

const GOLD = "#BA9156";
const SHEET_GREEN = "#004842";

function isDealerOpenNow(hours?: string): boolean {
  if (!hours) return true;
  if (/closed/i.test(hours)) return false;
  const m = hours.match(/until\s+(\d{1,2}):(\d{2})/i);
  if (!m) return /open/i.test(hours);
  const until = Number(m[1]) * 60 + Number(m[2]);
  const now = new Date();
  return now.getHours() * 60 + now.getMinutes() < until;
}

function FilterIcon({ color = GOLD }: { color?: string }) {
  return (
    <Svg width={12.996} height={12.996} viewBox="0 0 13 13" fill="none">
      <Defs>
        <ClipPath id="clip_filter_icon">
          <Rect width={12.9959} height={12.9959} fill="#fff" />
        </ClipPath>
      </Defs>
      <G clipPath="url(#clip_filter_icon)">
        <Path d="M11.3715 2.16602H7.58105" stroke={color} strokeWidth={1.49966} strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M5.41498 2.16602H1.62451" stroke={color} strokeWidth={1.49966} strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M11.3715 6.49805H6.49805" stroke={color} strokeWidth={1.49966} strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M4.33199 6.49805H1.62451" stroke={color} strokeWidth={1.49966} strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M11.3715 10.8298H8.66406" stroke={color} strokeWidth={1.49966} strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M6.49797 10.8298H1.62451" stroke={color} strokeWidth={1.49966} strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M7.58105 1.08301V3.24899" stroke={color} strokeWidth={1.49966} strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M4.33203 5.41504V7.58102" stroke={color} strokeWidth={1.49966} strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M8.66406 9.74683V11.9128" stroke={color} strokeWidth={1.49966} strokeLinecap="round" strokeLinejoin="round" />
      </G>
    </Svg>
  );
}


export function MapDarkScreen({ navigation, route, appearance = "dark" }: Props) {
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
  const { cities: riskCities, error: riskErr, loaded: riskLoaded } = useRiskCityMarkers();
  const { markers: dealerMarkers } = useDealerMarkers();
  const userMarkerImageUri = useTopWatchMapMarkerImage();
  /** Sample-only: overrides GPS so the puck sits inside a risk zone. */
  const [simulatedUserCoord, setSimulatedUserCoord] = useState<[number, number] | null>(null);
  const mapCenter = useMemo((): [number, number] => {
    if (simulatedUserCoord) return simulatedUserCoord;
    if (coordinate) return coordinate;
    return LONDON_CENTER;
  }, [simulatedUserCoord, coordinate]);
  /** Used for risk-zone proximity — never the London fallback alone. */
  const proximityCoord = simulatedUserCoord ?? (status === "granted" ? coordinate : null);
  /** Search / “go to place” overrides camera until user taps Navigate. */
  const [mapFocus, setMapFocus] = useState<[number, number] | null>(null);
  const mapCameraCenter = useMemo((): [number, number] => {
    if (mapFocus) return mapFocus;
    return mapCenter;
  }, [mapFocus, mapCenter]);
  const userLng = mapCenter[0];
  const userLat = mapCenter[1];
  const debouncedCameraLng = useDebouncedValue(mapCameraCenter[0], 450);
  const debouncedCameraLat = useDebouncedValue(mapCameraCenter[1], 450);
  const debouncedUserLng = useDebouncedValue(userLng, 450);
  const debouncedUserLat = useDebouncedValue(userLat, 450);
  const [mapMountReady, setMapMountReady] = useState(Platform.OS !== "android");

  useEffect(() => {
    if (Platform.OS !== "android") return;
    const idleId = requestIdleCallback(() => setMapMountReady(true));
    return () => cancelIdleCallback(idleId);
  }, []);

  const { height: SCREEN_H } = useWindowDimensions();
  const SHEET_H = SCREEN_H * 0.82;
  // SNAP_EXPANDED: leave ~60px of map above the sheet so the handle is always reachable
  const SNAP_EXPANDED = 60;
  // SNAP_MID: show half the mapArea
  const SNAP_MID = SHEET_H * 0.50;
  // SNAP_COLLAPSED: 60px of sheet visible above tab bar (clears the lifted center circle)
  const SNAP_COLLAPSED = SHEET_H - 60;

  /** Keep user puck + label in the visible map band above the default mid sheet + tab bar. */
  const mapCameraPaddingBottom = useMemo(() => {
    const TAB_BAR_H = 88;
    const visibleSheet = SHEET_H - SNAP_MID;
    return TAB_BAR_H + visibleSheet + 36;
  }, [SHEET_H, SNAP_MID]);

  const sheetAnim = useRef(new Animated.Value(SNAP_MID)).current;

  // Refs that the PanResponder reads without stale-closure issues
  const dragStartY = useRef(SNAP_MID);
  const currentSheetY = useRef(SNAP_MID);          // tracks live animated value
  const currentSnapRef = useRef<"collapsed" | "mid" | "expanded">("mid");
  const snapExpandedRef = useRef(SNAP_EXPANDED);
  const snapMidRef = useRef(SNAP_MID);
  const snapCollapsedRef = useRef(SNAP_COLLAPSED);

  // Keep snap-point refs in sync with dimension changes
  useEffect(() => {
    snapExpandedRef.current = SNAP_EXPANDED;
    snapMidRef.current = SNAP_MID;
    snapCollapsedRef.current = SNAP_COLLAPSED;
  }, [SNAP_EXPANDED, SNAP_MID, SNAP_COLLAPSED]);

  // Mirror every animated frame into currentSheetY so PanResponder
  // always grabs from the correct visual position (even mid-spring).
  useEffect(() => {
    const id = sheetAnim.addListener(({ value }) => {
      currentSheetY.current = value;
    });
    return () => sheetAnim.removeListener(id);
  }, [sheetAnim]);

  const [sheetSnap, setSheetSnap] = useState<"collapsed" | "mid" | "expanded">("mid");
  const [locationFilter, setLocationFilter] = useState<RiskFilter>("High Risk");
  const [mapLayer, setMapLayer] = useState<MapLayer>("all");
  const [sheetTopic, setSheetTopic] = useState<SheetTopic>("risks");
  const [dealerListFilter, setDealerListFilter] = useState<DealerListFilter>("all");
  const [mapFilters, setMapFilters] = useState<MapFiltersState>(DEFAULT_MAP_FILTERS);

  const applyMapFilters = useCallback((patch: Partial<MapFiltersState>) => {
    setMapFilters((prev) => ({ ...prev, ...patch }));
  }, []);

  const resetMapFilters = useCallback(() => {
    setMapFilters(DEFAULT_MAP_FILTERS);
  }, []);
  const [menuOpen, setMenuOpen] = useState(false);

  const filteredRiskCities = useMemo(
    () => filterRiskCities(riskCities, mapFilters),
    [riskCities, mapFilters],
  );

  /** Map always shows every risk location; tier/popup filters apply to the sheet list only. */
  const allRiskMarkers = useMemo(
    () => riskCitiesToMapMarkers(riskCities),
    [riskCities],
  );

  const filterMatchCount = useMemo(
    () =>
      filteredRiskCities.filter(
        (c) => cityRiskTier(cityAvgRisk(c)) === locationFilter,
      ).length,
    [filteredRiskCities, locationFilter],
  );

  const filterLocationOptions = useMemo(
    () => buildLocationOptions(riskCities),
    [riskCities],
  );

  const animateSheet = useCallback(
    (snap: "collapsed" | "mid" | "expanded") => {
      const toValue = snap === "collapsed" ? SNAP_COLLAPSED : snap === "mid" ? SNAP_MID : SNAP_EXPANDED;
      currentSheetY.current = toValue;
      currentSnapRef.current = snap;
      setSheetSnap(snap);
      Animated.spring(sheetAnim, { toValue, useNativeDriver: true, stiffness: 220, damping: 26 }).start();
    },
    [SNAP_COLLAPSED, SNAP_MID, SNAP_EXPANDED, sheetAnim],
  );

  // Draggable bottom-sheet — Waze / Google Maps style
  const sheetPanResponder = useRef(
    PanResponder.create({
      // Capture immediately on the handle; let children handle taps elsewhere
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,

      onPanResponderGrant: () => {
        // Grab current visual position (works even mid-spring)
        const startY = currentSheetY.current;
        dragStartY.current = startY;
        sheetAnim.stopAnimation();
        sheetAnim.setOffset(startY);
        sheetAnim.setValue(0);
      },

      onPanResponderMove: (_, { dy }) => {
        const clamped = Math.max(
          snapExpandedRef.current,
          Math.min(snapCollapsedRef.current, dragStartY.current + dy),
        );
        sheetAnim.setValue(clamped - dragStartY.current);
      },

      onPanResponderRelease: (_, { dy, vy }) => {
        sheetAnim.flattenOffset();
        const clampedY = Math.max(
          snapExpandedRef.current,
          Math.min(snapCollapsedRef.current, dragStartY.current + dy),
        );

        // Tap on handle (barely moved) → cycle snaps: collapsed→mid→expanded→mid
        if (Math.abs(dy) < 8 && Math.abs(vy) < 0.3) {
          const cur = currentSnapRef.current;
          const next: "mid" | "expanded" =
            cur === "mid" ? "expanded" : "mid";
          const toValue =
            next === "expanded" ? snapExpandedRef.current : snapMidRef.current;
          currentSheetY.current = toValue;
          currentSnapRef.current = next;
          setSheetSnap(next);
          Animated.spring(sheetAnim, { toValue, useNativeDriver: true, stiffness: 220, damping: 26 }).start();
          return;
        }

        // Flick velocity → jump two positions
        let snap: "collapsed" | "mid" | "expanded";
        if (vy > 0.5) {
          snap = clampedY < snapMidRef.current ? "mid" : "collapsed";
        } else if (vy < -0.5) {
          snap = clampedY > snapMidRef.current ? "mid" : "expanded";
        } else {
          // Snap to nearest position
          const SE = snapExpandedRef.current;
          const SM = snapMidRef.current;
          const SC = snapCollapsedRef.current;
          const dists: { snap: "collapsed" | "mid" | "expanded"; d: number }[] = [
            { snap: "collapsed", d: Math.abs(clampedY - SC) },
            { snap: "mid", d: Math.abs(clampedY - SM) },
            { snap: "expanded", d: Math.abs(clampedY - SE) },
          ];
          snap = dists.sort((a, b) => a.d - b.d)[0].snap;
        }

        const toValue =
          snap === "collapsed"
            ? snapCollapsedRef.current
            : snap === "mid"
              ? snapMidRef.current
              : snapExpandedRef.current;
        currentSheetY.current = toValue;
        currentSnapRef.current = snap;
        setSheetSnap(snap);
        Animated.spring(sheetAnim, { toValue, useNativeDriver: true, stiffness: 220, damping: 26 }).start();
      },

      onPanResponderTerminate: () => {
        sheetAnim.flattenOffset();
      },
    }),
  ).current;

  // Second pan responder for the content area (travel card, search bar,
  // locations header, filter tabs). Does NOT steal taps from children
  // (Switch, Pressable) — only captures a clear vertical drag gesture.
  const contentPanResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => false,
      onMoveShouldSetPanResponder: (_, { dy }) => Math.abs(dy) > 8,

      onPanResponderGrant: () => {
        const startY = currentSheetY.current;
        dragStartY.current = startY;
        sheetAnim.stopAnimation();
        sheetAnim.setOffset(startY);
        sheetAnim.setValue(0);
      },

      onPanResponderMove: (_, { dy }) => {
        const clamped = Math.max(
          snapExpandedRef.current,
          Math.min(snapCollapsedRef.current, dragStartY.current + dy),
        );
        sheetAnim.setValue(clamped - dragStartY.current);
      },

      onPanResponderRelease: (_, { dy, vy }) => {
        sheetAnim.flattenOffset();
        const clampedY = Math.max(
          snapExpandedRef.current,
          Math.min(snapCollapsedRef.current, dragStartY.current + dy),
        );
        let snap: "collapsed" | "mid" | "expanded";
        if (vy > 0.5) {
          snap = clampedY < snapMidRef.current ? "mid" : "collapsed";
        } else if (vy < -0.5) {
          snap = clampedY > snapMidRef.current ? "mid" : "expanded";
        } else {
          const dists: { snap: "collapsed" | "mid" | "expanded"; d: number }[] = [
            { snap: "collapsed", d: Math.abs(clampedY - snapCollapsedRef.current) },
            { snap: "mid",       d: Math.abs(clampedY - snapMidRef.current) },
            { snap: "expanded",  d: Math.abs(clampedY - snapExpandedRef.current) },
          ];
          snap = dists.sort((a, b) => a.d - b.d)[0].snap;
        }
        const toValue =
          snap === "collapsed"
            ? snapCollapsedRef.current
            : snap === "mid"
              ? snapMidRef.current
              : snapExpandedRef.current;
        currentSheetY.current = toValue;
        currentSnapRef.current = snap;
        setSheetSnap(snap);
        Animated.spring(sheetAnim, { toValue, useNativeDriver: true, stiffness: 220, damping: 26 }).start();
      },

      onPanResponderTerminate: () => {
        sheetAnim.flattenOffset();
      },
    }),
  ).current;

  // Real backend data sorted by distance from user (nearest first), then by score
  const sheetCities = useMemo(
    () =>
      filteredRiskCities
        .map((c) => {
          const score = cityAvgRisk(c);
          const distM = coordinate
            ? haversineMeters(coordinate[0], coordinate[1], Number(c.city_lng), Number(c.city_lat))
            : Infinity;
          return { ...c, score, tier: cityRiskTier(score), distM };
        })
        .filter((c) => c.tier === locationFilter)
        .sort((a, b) => a.distM - b.distM),
    [filteredRiskCities, locationFilter, coordinate],
  );

  const [listSearchQuery, setListSearchQuery] = useState("");

  const visibleSheetCities = useMemo(() => {
    const q = listSearchQuery.trim().toLowerCase();
    if (!q) return sheetCities;
    return sheetCities.filter((city) => {
      const parts = [
        city.city,
        city.country,
        `${city.city}, ${city.country}`,
        ...(city.neighborhoods ?? []).map((n) => n.name ?? ""),
      ];
      return parts.some((part) => part.toLowerCase().includes(q));
    });
  }, [sheetCities, listSearchQuery]);

  const sheetDealers = useMemo(() => {
    const origin = proximityCoord ?? coordinate;
    const rows = dealerMarkers.map((m) => {
      const distM = origin
        ? haversineMeters(origin[0], origin[1], m.coordinate[0], m.coordinate[1])
        : Infinity;
      return { marker: m, distM, open: isDealerOpenNow(m.dealerHours) };
    });
    const filtered =
      dealerListFilter === "open" ? rows.filter((r) => r.open) : rows;
    const sorted =
      dealerListFilter === "all"
        ? [...filtered].sort((a, b) => a.marker.label.localeCompare(b.marker.label))
        : [...filtered].sort((a, b) => a.distM - b.distM);
    const q = listSearchQuery.trim().toLowerCase();
    if (!q) return sorted;
    return sorted.filter((r) => {
      const hay = `${r.marker.label} ${r.marker.subtitle ?? ""} ${r.marker.dealerAddress ?? ""}`.toLowerCase();
      return hay.includes(q);
    });
  }, [dealerMarkers, dealerListFilter, listSearchQuery, proximityCoord, coordinate]);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [cityRiskContext, setCityRiskContext] = useState<CityRiskMapContext | null>(null);
  const [geocodePinLabel, setGeocodePinLabel] = useState<string | null>(null);
  const [geocodePinQuery, setGeocodePinQuery] = useState<string | null>(null);
  const fallbackMarkers = coordinate ? [] : DARK_MAP_MARKERS;
  const [travelOn, setTravelOnState] = useState(appearance === "dark");
  const [travelAlertMode, setTravelAlertMode] = useState<"on" | "off" | null>(null);
  const pendingMapRef = useRef<"MapDark" | "MapLight" | null>(null);

  useFocusEffect(
    useCallback(() => {
      void getTravelMode().then((on) => {
        setTravelOnState(on);
        const want = mapScreenForTravelMode(on);
        const here = appearance === "dark" ? "MapDark" : "MapLight";
        if (want !== here) navigation.replace(want, route.params);
      });
    }, [appearance, navigation, route.params]),
  );

  useFocusEffect(
    useCallback(() => {
      if (!route.params?.openDealers) return;
      setSheetTopic("dealers");
      setMapLayer("dealers");
      animateSheet("mid");
      navigation.setParams({ openDealers: undefined });
    }, [route.params?.openDealers, navigation, animateSheet]),
  );

  const setTravelOn = useCallback((on: boolean) => {
    setTravelOnState(on);
    void setTravelMode(on);
    setTravelAlertMode(on ? "on" : "off");
    if (!on) setSimulatedUserCoord(null);
    const next = mapScreenForTravelMode(on);
    const here = appearance === "dark" ? "MapDark" : "MapLight";
    pendingMapRef.current = next === here ? null : next;
  }, [appearance]);

  const isDark = travelOn;
  const isLightMap = appearance === "light";
  const accent = isLightMap ? "#004842" : GOLD;
  const [selectedDealer, setSelectedDealer] = useState<MapMarker | null>(null);
  const [dealerCardVisible, setDealerCardVisible] = useState(false);
  const [dealerDetailsOpen, setDealerDetailsOpen] = useState(false);

  const markers = useMemo(() => {
    if (riskLoaded) return allRiskMarkers;
    return fallbackMarkers;
  }, [riskLoaded, allRiskMarkers, fallbackMarkers]);
  const defaultZoom = useMemo(() => (coordinate ? 15 : 13), [coordinate]);
  const [zoomLevel, setZoomLevel] = useState(defaultZoom);

  useEffect(() => {
    setZoomLevel(defaultZoom);
  }, [defaultZoom]);

  /** Clears search focus so the map uses GPS (or London fallback); reverse geocode runs for those coords. */
  const recenterOnUserLocation = () => {
    setSimulatedUserCoord(null);
    setMapFocus(null);
    setGeocodePinLabel(null);
    setGeocodePinQuery(null);
    setZoomLevel(defaultZoom);
    const target = coordinate ?? LONDON_CENTER;
    mapRef.current?.flyToCenter(target, defaultZoom);
  };

  const simulateEnterFirstRiskZone = useCallback(() => {
    if (simulatedUserCoord) {
      setSimulatedUserCoord(null);
      setMapFocus(null);
      const target = coordinate ?? LONDON_CENTER;
      mapRef.current?.flyToCenter(target, defaultZoom);
      return;
    }

    // Use the same pin coordinates the proximity check uses (halo center).
    const firstPin = markers.find(
      (m) => m.kind === "risk-city" || m.kind === "london-demo",
    );
    if (!firstPin) return;
    const target = firstPin.coordinate;
    if (!Number.isFinite(target[0]) || !Number.isFinite(target[1])) return;

    // Enable Travel Mode quietly (no Travel Mode popup) so the real proximity
    // check can surface the theft-zone banner once the puck is inside the halo.
    if (!travelOn) {
      setTravelOnState(true);
      void setTravelMode(true);
    }

    setSimulatedUserCoord(target);
    setMapFocus(target);
    setZoomLevel(15.5);
    setGeocodePinLabel(null);
    setGeocodePinQuery(null);
    mapRef.current?.flyToCenter(target, 15.5);
  }, [simulatedUserCoord, markers, coordinate, defaultZoom, travelOn]);

  const [mapAreaLabel, setMapAreaLabel] = useState<string | null>(null);
  const [userPlaceLabel, setUserPlaceLabel] = useState<string | null>(null);
  const [apiErr, setApiErr] = useState<string | null>(null);

  useEffect(() => {
    if (status === "loading") {
      setMapAreaLabel(null);
      setApiErr(null);
      return;
    }
    let cancelled = false;
    const lon = debouncedCameraLng;
    const lat = debouncedCameraLat;
    (async () => {
      const r = await getGeocodeReverse(lon, lat, "en");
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
  }, [status, debouncedCameraLng, debouncedCameraLat, locMessage]);

  /** Resolve a short city/place name for the under-puck label from the user's actual position. */
  useEffect(() => {
    let cancelled = false;
    if (!Number.isFinite(debouncedUserLng) || !Number.isFinite(debouncedUserLat)) {
      setUserPlaceLabel(null);
      return;
    }

    (async () => {
      // Prefer place/locality; if empty (common), fall back to unfiltered reverse geocode.
      let label: string | null = null;
      const placeFirst = await getGeocodeReverse(
        debouncedUserLng,
        debouncedUserLat,
        "en",
        GEOCODE_PLACE_LABEL_TYPES,
      );
      if (cancelled) return;
      if (placeFirst.success) {
        label = geocodeShortPlaceLabel(placeFirst.data);
      }
      if (!label) {
        const any = await getGeocodeReverse(debouncedUserLng, debouncedUserLat, "en");
        if (cancelled) return;
        if (any.success) {
          label = geocodeShortPlaceLabel(any.data) || geocodeFirstFeatureLabel(any.data);
          // "Rothschild Boulevard, Tel Aviv, Israel" → prefer a city-ish segment when possible
          if (label && label.includes(",")) {
            const parts = label.split(",").map((p) => p.trim()).filter(Boolean);
            label = parts.length >= 2 ? parts[parts.length - 2]! : parts[0]!;
          }
        }
      }
      if (!cancelled) setUserPlaceLabel(label);
    })();

    return () => {
      cancelled = true;
    };
  }, [debouncedUserLng, debouncedUserLat]);

  const stripPlaceFallback = useMemo(() => {
    if (!mapAreaLabel) return null;
    const head = mapAreaLabel.split(" · ")[0]?.trim() ?? "";
    if (!head) return null;
    if (!head.includes(",")) return head;
    const parts = head.split(",").map((p) => p.trim()).filter(Boolean);
    return parts.length >= 2 ? parts[parts.length - 2]! : parts[0]!;
  }, [mapAreaLabel]);
  const resolvedUserLocationLabel = userPlaceLabel?.trim() || stripPlaceFallback;

  const riskStripErr = riskLoaded ? riskErr : null;
  const stripErr = apiErr || riskStripErr;
  const stripText =
    stripErr ||
    mapAreaLabel ||
    (status === "loading"
      ? "Getting your location…"
      : !riskLoaded
        ? "Loading risk map…"
        : null) ||
    "Connecting to map API…";

  const mapMarkers = useMemo((): MapMarker[] => {
    const list = [...markers, ...dealerMarkers];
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
  }, [markers, dealerMarkers, mapFocus, geocodePinLabel, geocodePinQuery]);

  const layerMarkers = useMemo(() => {
    return mapMarkers.filter((m) => {
      if (m.kind === "mapbox-geocode") return true;
      if (m.kind === "dealer") return mapLayer === "all" || mapLayer === "dealers";
      if (mapLayer === "dealers") return false;
      if (mapLayer === "all") return true;
      return cityRiskTier(m.riskScore ?? 0) === mapLayer;
    });
  }, [mapMarkers, mapLayer]);

  const onCityRiskPinPress = useCallback(
    (marker: MapMarker) => {
      setSelectedDealer(null);
      setCityRiskContext(buildCityRiskMapContext(marker, riskCities));
    },
    [riskCities],
  );

  const onDealerPress = useCallback(
    (marker: MapMarker) => {
      setCityRiskContext(null);
      setDealerDetailsOpen(false);
      setSelectedDealer(marker);
      setDealerCardVisible(true);
      animateSheet("collapsed");
    },
    [animateSheet],
  );

  const dealerDistanceM = useMemo(() => {
    if (!selectedDealer || !proximityCoord) return null;
    const [lng, lat] = selectedDealer.coordinate;
    return haversineMeters(proximityCoord[0], proximityCoord[1], lng, lat);
  }, [selectedDealer, proximityCoord]);

  const riskZoneNearby = useMemo(
    () => isUserInRiskZone(proximityCoord, mapMarkers),
    [proximityCoord, mapMarkers],
  );

  const nearestRiskPin = useMemo(
    () => getNearestRiskPin(proximityCoord, mapMarkers),
    [proximityCoord, mapMarkers],
  );

  const showTheftZoneAlert = travelOn && riskZoneNearby;

  const theftZoneLabel = useMemo((): "HIGH RISK" | "MEDIUM RISK" | "LOW RISK" => {
    return getNearestRiskZoneLabel(proximityCoord, mapMarkers) ?? "HIGH RISK";
  }, [proximityCoord, mapMarkers]);

  const userRiskZoneName = useMemo(() => {
    if (!showTheftZoneAlert) return null;
    return nearestRiskPin?.label ?? null;
  }, [showTheftZoneAlert, nearestRiskPin]);

  /** Hide the catalog pin you're standing in — its name is on the user puck instead. */
  const displayMapMarkers = useMemo(() => {
    if (!userRiskZoneName || !nearestRiskPin) return layerMarkers;
    return layerMarkers.filter((m) => m.id !== nearestRiskPin.id);
  }, [layerMarkers, userRiskZoneName, nearestRiskPin]);

  const riskZoneTrackingReadyRef = useRef(false);
  const wasInRiskZoneRef = useRef(false);
  const lastRiskLevelRef = useRef<RiskZoneLevel>("HIGH RISK");

  useFocusEffect(
    useCallback(() => {
      if (Platform.OS === "android") {
        const idleId = requestIdleCallback(() => {
          void ensureRiskZoneNotificationPermissions();
        });
        return () => cancelIdleCallback(idleId);
      }
      void ensureRiskZoneNotificationPermissions();
    }, []),
  );

  useEffect(() => {
    if (!riskLoaded || !proximityCoord) return;

    const inZone = riskZoneNearby;
    const level = getNearestRiskZoneLabel(proximityCoord, mapMarkers);

    if (!riskZoneTrackingReadyRef.current) {
      riskZoneTrackingReadyRef.current = true;
      wasInRiskZoneRef.current = inZone;
      if (inZone && level) lastRiskLevelRef.current = level;
      return;
    }

    if (inZone && !wasInRiskZoneRef.current) {
      const entryLevel = level ?? "HIGH RISK";
      lastRiskLevelRef.current = entryLevel;
      void notifyRiskZoneEntry(entryLevel);
    } else if (!inZone && wasInRiskZoneRef.current) {
      void notifyRiskZoneExit(lastRiskLevelRef.current);
    }

    wasInRiskZoneRef.current = inZone;
    if (inZone && level) lastRiskLevelRef.current = level;
  }, [riskLoaded, proximityCoord, riskZoneNearby, mapMarkers]);

  return (
    <SafeAreaView style={[styles.root, !isDark && styles.rootLight]} edges={["top", "left", "right"]}>
      <View style={[styles.header, !isDark && styles.headerLight]}>
        <View style={styles.headerRow}>
          <Pressable
            onPress={() => setMenuOpen(true)}
            style={({ pressed }) => (pressed ? { opacity: 0.7 } : undefined)}
            hitSlop={8}
            accessibilityLabel="Open menu"
          >
            <Ionicons name="menu" size={28} color={isDark ? "#fff" : "#023f3c"} />
          </Pressable>
          <Image
            source={{ uri: isDark ? images.logoMapDark : images.logoMapLight }}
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
        <View style={[styles.headerHairline, isLightMap && styles.headerHairlineLight]} />
     
      </View>

      <View style={styles.mapArea}>
        {mapMountReady ? (
          <LondonMapboxMap
            ref={mapRef}
            variant={isDark ? "dark" : "light"}
            markers={displayMapMarkers}
            center={mapCameraCenter}
            userMarkerCoordinate={mapCenter}
            userInRiskZone={showTheftZoneAlert}
            userRiskZoneName={userRiskZoneName}
            userLocationLabel={resolvedUserLocationLabel}
            zoomLevel={zoomLevel}
            showUserMarker
            userMarkerImageUri={userMarkerImageUri}
            cameraPaddingBottom={mapCameraPaddingBottom}
            onCityRiskPinPress={onCityRiskPinPress}
            onDealerPress={onDealerPress}
            selectedDealerId={selectedDealer?.id ?? null}
            onMapBackgroundPress={() => {
              if (dealerCardVisible) {
                setDealerCardVisible(false);
                setSelectedDealer(null);
              }
              if (currentSnapRef.current !== "collapsed") animateSheet("collapsed");
            }}
          />
        ) : (
          <View style={styles.mapLoading}>
            <Text style={styles.mapLoadingText}>Loading map…</Text>
          </View>
        )}
        <View pointerEvents="box-none" style={StyleSheet.absoluteFill}>
          <LinearGradient
            pointerEvents="none"
            colors={["rgba(0,0,0,0)", "rgba(0,0,0,0.2)"]}
            style={StyleSheet.absoluteFill}
          />
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.layerScroll}
          contentContainerStyle={styles.layerScrollContent}
        >
          {MAP_LAYERS.map((layer) => {
            const active = mapLayer === layer.id;
            const dot =
              layer.id === "High Risk"
                ? "#EF4444"
                : layer.id === "Medium Risk"
                  ? "#D98D1A"
                  : layer.id === "Low Risk"
                    ? "#3373C7"
                    : null;
            return (
              <Pressable
                key={layer.id}
                onPress={() => {
                  setMapLayer(layer.id);
                  if (layer.id !== "all" && layer.id !== "dealers") setLocationFilter(layer.id);
                }}
                style={[styles.layerChip, active && styles.layerChipOn]}
              >
                {layer.id === "dealers" ? (
                  <Ionicons name="storefront-outline" size={14} color="#004842" />
                ) : dot ? (
                  <View style={[styles.layerDot, { backgroundColor: dot }]} />
                ) : null}
                <Text style={[styles.layerChipText, active && styles.layerChipTextOn]}>{layer.label}</Text>
              </Pressable>
            );
          })}
        </ScrollView>
        <TheftZoneEnteredBanner
          visible={showTheftZoneAlert}
          riskLabel={theftZoneLabel}
          onPress={() => setFiltersOpen(true)}
        />
        {/* ── Bottom sheet ── */}
        <Animated.View
          style={[
            styles.sheet,
            isLightMap && styles.sheetLight,
            { height: SHEET_H, transform: [{ translateY: sheetAnim }] },
          ]}
        >
          {/* Drag handle — drag to resize, tap to cycle */}
          <View {...sheetPanResponder.panHandlers} style={styles.sheetHandleArea}>
            <View style={[styles.sheetHandle, isLightMap && styles.sheetHandleLight]} />
          </View>

          {/* Content area — draggable just like the handle, taps still work */}
          <View {...contentPanResponder.panHandlers}>
            <Pressable
              style={[
                styles.simulateZoneBtn,
                simulatedUserCoord != null && styles.simulateZoneBtnActive,
              ]}
              onPress={simulateEnterFirstRiskZone}
              hitSlop={6}
              accessibilityRole="button"
              accessibilityLabel={
                simulatedUserCoord
                  ? "Exit simulated risk zone"
                  : "Simulate entering first risk zone"
              }
            >
              <Ionicons
                name={simulatedUserCoord ? "locate" : "navigate-circle-outline"}
                size={14}
                color={simulatedUserCoord ? "#EF4444" : accent}
              />
              <Text
                style={[
                  styles.simulateZoneBtnText,
                  isLightMap && { color: accent },
                  simulatedUserCoord != null && styles.simulateZoneBtnTextActive,
                ]}
              >
                {simulatedUserCoord ? "Exit simulated zone" : "Simulate zone entry"}
              </Text>
            </Pressable>

            {/* Travel mode row */}
            <View style={[styles.sheetTravelCard, isLightMap && styles.sheetTravelCardLight]}>
              <View style={styles.sheetTravelInfo}>
                <Text style={[styles.sheetTravelTitle, isLightMap && styles.sheetInk]}>
                  Travel Mode {travelOn ? "On" : "Off"}
                </Text>
                <Text style={[styles.sheetTravelSub, isLightMap && styles.sheetMuted]}>
                  Reminders and awareness tools.
                </Text>
              </View>
              <Switch
                value={travelOn}
                onValueChange={setTravelOn}
                trackColor={{ false: isLightMap ? "#d8dddb" : "#3f3f3f", true: accent }}
                thumbColor={isLightMap ? "#fff" : "#f5efea"}
              />
            </View>

            {/* Filter the nearby list */}
            <View style={[styles.sheetSearch, isLightMap && styles.sheetSearchLight]}>
              <Ionicons name="search" size={16} color={accent} />
              <TextInput
                value={listSearchQuery}
                onChangeText={setListSearchQuery}
                placeholder="Filter locations near you"
                placeholderTextColor={isLightMap ? "#8A8A8A" : "rgba(249,249,249,0.35)"}
                style={[styles.sheetSearchInput, isLightMap && styles.sheetInk]}
                autoCapitalize="words"
                autoCorrect={false}
                returnKeyType="search"
                clearButtonMode="while-editing"
              />
            </View>

            <View style={styles.sheetLocHeader}>
              <View style={styles.sheetTopicRow}>
                {(
                  [
                    { id: "risks" as const, label: "Risk Zones" },
                    { id: "dealers" as const, label: "Authorized Dealers" },
                  ] as const
                ).map((tab) => {
                  const on = sheetTopic === tab.id;
                  return (
                    <Pressable
                      key={tab.id}
                      onPress={() => {
                        setSheetTopic(tab.id);
                        if (tab.id === "dealers") setMapLayer("dealers");
                        else setMapLayer("all");
                      }}
                      style={[styles.sheetTopicChip, on && styles.sheetTopicChipOn]}
                    >
                      <Text style={[styles.sheetTopicChipTxt, on && styles.sheetTopicChipTxtOn]}>
                        {tab.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
              <View style={styles.sheetLocActions}>
                <Pressable
                  style={styles.sheetFilterBtn}
                  onPress={() => setFiltersOpen(true)}
                  hitSlop={8}
                >
                  <FilterIcon color={accent} />
                  <Text style={[styles.sheetFilterBtnText, { color: accent }]}>Filter</Text>
                </Pressable>
                <Pressable onPress={recenterOnUserLocation} hitSlop={8}>
                  <Ionicons name="navigate" size={16} color={accent} />
                </Pressable>
              </View>
            </View>

            {sheetTopic === "risks" ? (
              <View style={styles.sheetFilterRow}>
                {(["High Risk", "Medium Risk", "Low Risk"] as RiskFilter[]).map((f) => {
                  const active = locationFilter === f;
                  const c = riskTierColors(f);
                  return (
                    <Pressable
                      key={f}
                      onPress={() => setLocationFilter(f)}
                      style={[
                        styles.sheetFilterTab,
                        { borderColor: c.border },
                        active && { backgroundColor: c.badge },
                      ]}
                    >
                      <Text style={[styles.sheetFilterTabText, { color: active ? c.text : isLightMap ? "rgba(0,72,66,0.45)" : "rgba(255,255,255,0.55)" }]}>
                        {f}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            ) : (
              <View style={styles.sheetFilterRow}>
                {(
                  [
                    { id: "all" as const, label: "All Dealers" },
                    { id: "open" as const, label: "Open Now" },
                    { id: "nearest" as const, label: "Nearest" },
                  ] as const
                ).map((tab) => {
                  const on = dealerListFilter === tab.id;
                  return (
                    <Pressable
                      key={tab.id}
                      onPress={() => setDealerListFilter(tab.id)}
                      style={[styles.sheetTopicChip, on && styles.sheetTopicChipOn]}
                    >
                      <Text style={[styles.sheetTopicChipTxt, on && styles.sheetTopicChipTxtOn]}>
                        {tab.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            )}
          </View>

          {/* City list — only scrollable when sheet is fully open */}
          <ScrollView
            style={styles.sheetScroll}
            contentContainerStyle={styles.sheetScrollContent}
            showsVerticalScrollIndicator={false}
            scrollEnabled={sheetSnap === "expanded"}
          >
            {sheetTopic === "dealers" ? (
              <>
                {sheetDealers.length === 0 && (
                  <Text style={[styles.sheetEmptyText, isLightMap && styles.sheetMuted]}>
                    No authorized dealers found.
                  </Text>
                )}
                {sheetDealers.map(({ marker, distM }) => {
                  const distLabel =
                    distM === Infinity
                      ? null
                      : distM >= 1000
                        ? `${(distM / 1000).toFixed(1)} KM`
                        : `${Math.round(distM)} M`;
                  const hours = marker.dealerHours?.trim() || "Open until 20:00";
                  return (
                    <Pressable
                      key={marker.id}
                      style={styles.dealerRow}
                      onPress={() => {
                        setDealerCardVisible(false);
                        setSelectedDealer(marker);
                        setDealerDetailsOpen(true);
                        mapRef.current?.flyToCenter(marker.coordinate, 14);
                      }}
                    >
                      <View style={styles.dealerRowIcon}>
                        <DealerStoreIcon />
                      </View>
                      <View style={styles.dealerRowCopy}>
                        <Text style={styles.dealerRowName} numberOfLines={1}>
                          {marker.label}
                        </Text>
                        <View style={styles.dealerRowMeta}>
                          {distLabel ? <Text style={styles.dealerRowDist}>{distLabel}</Text> : null}
                          <Text style={styles.dealerRowHours} numberOfLines={1}>
                            {hours}
                          </Text>
                        </View>
                      </View>
                      <DealerRowChevron />
                    </Pressable>
                  );
                })}
              </>
            ) : (
              <>
                {visibleSheetCities.length === 0 && (
                  <Text style={[styles.sheetEmptyText, isLightMap && styles.sheetMuted]}>
                    {listSearchQuery.trim()
                      ? "No high-risk locations found"
                      : `No ${locationFilter} locations found.`}
                  </Text>
                )}
                {visibleSheetCities.map((city) => {
                  const c = riskTierColors(city.tier);
                  const trend = trendFromScore(city.score);
                  return (
                    <Pressable
                      key={`${city.city}::${city.country}`}
                      style={[styles.sheetCityRow, isLightMap && styles.sheetCityRowLight]}
                      onPress={() => {
                        const marker =
                          mapMarkers.find((m) =>
                            m.id.startsWith(`${city.city}::${city.country}`),
                          ) ??
                          mapMarkers.find((m) => m.id === `${city.city}::${city.country}`);
                        if (marker) {
                          setCityRiskContext(buildCityRiskMapContext(marker, riskCities));
                          mapRef.current?.flyToCenter([city.city_lng, city.city_lat], 13);
                        }
                      }}
                    >
                      <View style={[styles.sheetScoreBubble, { borderColor: c.dot }]}>
                        <Text style={[styles.sheetScoreText, isLightMap && styles.sheetInk]}>{city.score}</Text>
                      </View>
                      <View style={styles.sheetCityInfo}>
                        <Text style={[styles.sheetCityName, isLightMap && styles.sheetInk]} numberOfLines={1}>
                          {city.city}, {city.country}
                        </Text>
                        <View style={styles.sheetCityMeta}>
                          <View style={[styles.sheetRiskBadge, { backgroundColor: c.badge, borderColor: c.border }]}>
                            <Text style={[styles.sheetRiskBadgeText, { color: c.text }]}>{city.tier.toUpperCase()}</Text>
                          </View>
                          <Text style={styles.sheetTrendText}>{trend}</Text>
                          {city.distM !== Infinity && (
                            <Text style={styles.sheetTrendText}>
                              · {city.distM >= 1000 ? `${(city.distM / 1000).toFixed(1)} km` : `${Math.round(city.distM)} m`}
                            </Text>
                          )}
                        </View>
                      </View>
                      <Ionicons name="chevron-forward" size={16} color={isLightMap ? "#626B68" : "#a1a1a1"} />
                    </Pressable>
                  );
                })}
              </>
            )}
          </ScrollView>
        </Animated.View>

        {/* ── Locate-me button: floats 16px above the sheet regardless of snap state ── */}
        <Animated.View
          style={[
            styles.locateBtnWrap,
            {
              // translateY tracks the sheet: negative = move up with the sheet
              transform: [{ translateY: Animated.subtract(sheetAnim, SNAP_COLLAPSED) }],
            },
          ]}
          pointerEvents="box-none"
        >
          <Pressable
            onPress={recenterOnUserLocation}
            style={({ pressed }) => [styles.locateBtn, pressed && { opacity: 0.75 }]}
            accessibilityRole="button"
            accessibilityLabel="Re-center map to my location"
          >
            <Svg width={20} height={20} viewBox="0 0 20 20" fill="none">
              <Defs>
                <ClipPath id="locClip">
                  <Rect width="19.9913" height="19.9913" />
                </ClipPath>
              </Defs>
              <G clipPath="url(#locClip)">
                <Path
                  d="M9.99572 18.3254C14.5961 18.3254 18.3254 14.5961 18.3254 9.99572C18.3254 5.39535 14.5961 1.66602 9.99572 1.66602C5.39535 1.66602 1.66602 5.39535 1.66602 9.99572C1.66602 14.5961 5.39535 18.3254 9.99572 18.3254Z"
                  stroke="white" strokeWidth="1.66594" strokeLinecap="round" strokeLinejoin="round"
                />
                <Path d="M18.3255 9.99561H14.9937" stroke="white" strokeWidth="1.66594" strokeLinecap="round" strokeLinejoin="round" />
                <Path d="M4.9979 9.99561H1.66602" stroke="white" strokeWidth="1.66594" strokeLinecap="round" strokeLinejoin="round" />
                <Path d="M9.99561 4.9979V1.66602" stroke="white" strokeWidth="1.66594" strokeLinecap="round" strokeLinejoin="round" />
                <Path d="M9.99561 18.3253V14.9934" stroke="white" strokeWidth="1.66594" strokeLinecap="round" strokeLinejoin="round" />
              </G>
            </Svg>
          </Pressable>
        </Animated.View>

        {selectedDealer && dealerCardVisible && !dealerDetailsOpen ? (
          <View pointerEvents="box-none" style={styles.dealerCardWrap}>
            <DealerPopupCard
              marker={selectedDealer}
              distanceMeters={dealerDistanceM}
              onClose={() => {
                setDealerCardVisible(false);
                setSelectedDealer(null);
              }}
              onDetails={() => setDealerDetailsOpen(true)}
            />
          </View>
        ) : null}

        {/* ── Dark nav bar sits inside mapArea so it beats the sheet's zIndex ── */}
        <View style={styles.navBarWrap}>
          <BottomNavBar active="map" dark={isDark} />
        </View>
      </View>

      <CityRiskPopupModalNew
        visible={cityRiskContext != null}
        context={cityRiskContext}
        onClose={() => setCityRiskContext(null)}
      />

      <DealerDetailsModal
        visible={dealerDetailsOpen && selectedDealer != null}
        marker={selectedDealer}
        distanceMeters={dealerDistanceM}
        onClose={() => setDealerDetailsOpen(false)}
      />

      <TravelModeAlertPopupModal
        visible={travelAlertMode != null}
        mode={travelAlertMode ?? "off"}
        onClose={() => {
          setTravelAlertMode(null);
          const next = pendingMapRef.current;
          pendingMapRef.current = null;
          if (next) navigation.replace(next);
        }}
      />

      {/* ── Side menu ── */}
      <Modal
        visible={menuOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setMenuOpen(false)}
      >
        <View style={styles.menuRoot}>
          <Pressable style={styles.menuDim} onPress={() => setMenuOpen(false)} />
          <View style={styles.menuPanel}>
            <View style={styles.menuHeader}>
              <Pressable onPress={() => setMenuOpen(false)} hitSlop={12}>
                <Ionicons name="close" size={24} color="rgba(255,255,255,0.7)" />
              </Pressable>
            </View>

            {MAIN_NAV_MENU.map(({ label, tab, screen }) => (
              <Pressable
                key={label}
                style={({ pressed }) => [styles.menuItem, pressed && { opacity: 0.65 }]}
                onPress={() => {
                  setMenuOpen(false);
                  navigation.navigate(screen as any);
                }}
              >
                <NavMenuIcon
                  tab={tab}
                  size={22}
                  color={tab === "map" ? undefined : "#fff"}
                />
                <Text style={styles.menuItemTxt}>{label}</Text>
              </Pressable>
            ))}

            <View style={styles.menuDivider} />

            {(
              [
                { label: "Privacy Policy",    icon: "shield-checkmark-outline" as const, screen: "Privacy" },
                { label: "Terms & Conditions", icon: "document-text-outline" as const,   screen: "Terms"   },
              ] as const
            ).map(({ label, icon, screen }) => (
              <Pressable
                key={label}
                style={({ pressed }) => [styles.menuItem, pressed && { opacity: 0.65 }]}
                onPress={() => {
                  setMenuOpen(false);
                  navigation.navigate(screen as any);
                }}
              >
                <Ionicons name={icon} size={20} color="rgba(255,255,255,0.45)" />
                <Text style={styles.menuItemSubTxt}>{label}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      </Modal>

      <MapFiltersPopupModal
        visible={filtersOpen}
        filters={mapFilters}
        locationOptions={filterLocationOptions}
        matchCount={filterMatchCount}
        onChange={applyMapFilters}
        onReset={resetMapFilters}
        onClose={() => setFiltersOpen(false)}
      />

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#1c1c1c", minHeight: 727 },
  rootLight: { backgroundColor: "#fcfcfc" },
  header: { backgroundColor: "#1c1c1c", zIndex: 30 },
  headerLight: { backgroundColor: "#fcfcfc" },
  layerScroll: {
    position: "absolute",
    top: 10,
    left: 0,
    right: 0,
    zIndex: 12,
    maxHeight: 44,
  },
  layerScrollContent: {
    paddingHorizontal: 12,
    gap: 8,
    alignItems: "center",
  },
  layerChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    height: 34,
    paddingHorizontal: 14,
    borderRadius: 999,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#E4E4E4",
  },
  layerChipOn: {
    borderColor: "#004842",
  },
  layerChipText: {
    fontFamily: Fonts.body,
    fontSize: 13,
    color: "#626B68",
  },
  layerChipTextOn: {
    fontFamily: Fonts.bodyMedium,
    color: "#141A19",
  },
  layerDot: { width: 8, height: 8, borderRadius: 4 },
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
  headerAvatarPhTxt: { color: "#fff", fontFamily: Fonts.titleBold, fontSize: 16 },
  headerHairline: { height: StyleSheet.hairlineWidth, backgroundColor: "rgba(255,255,255,0.2)" },
  headerHairlineLight: { backgroundColor: "#E0E0E0" },
  apiStrip: { paddingHorizontal: 16, paddingBottom: 6, paddingTop: 4 },
  apiOkText: { color: "rgba(255,255,255,0.55)", fontSize: 11 },
  apiErrText: { color: "#ff9e9e", fontSize: 11 },
  mapArea: { flex: 1, width: "100%", position: "relative", backgroundColor: "#1c1c1c" },
  mapLoading: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#1c1c1c",
  },
  mapLoadingText: {
    color: "rgba(255,255,255,0.65)",
    fontFamily: Fonts.body,
    fontSize: 14,
  },
  navBarWrap: { position: "absolute", left: 0, right: 0, bottom: 0, zIndex: 20 },
  // Animated wrapper anchored at the collapsed-state position; translateY tracks the sheet
  locateBtnWrap: {
    position: "absolute",
    bottom: 164, // 88 (sheet base) + 60 (handle peek) + 16 (margin)
    left: 16,
    zIndex: 15,
  },
  locateBtn: {
    width: 48,
    height: 48,
    borderRadius: 9999,
    backgroundColor: "#023F3C",
    borderWidth: 1,
    borderColor: "rgba(230, 230, 230, 0.30)",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.35,
    shadowRadius: 6,
    elevation: 8,
  },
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
  modalTitle: { color: "#fff", fontSize: 18, fontFamily: Fonts.titleSemiBold, marginBottom: 12 },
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
  modalBtnPrimaryTxt: { color: "#1c1c1c", fontSize: 16, fontFamily: Fonts.bodyMedium },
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

  /* ── Bottom sheet ── */
  dealerCardWrap: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 108,
    zIndex: 22,
    elevation: 22,
    alignItems: "center",
  },
  sheet: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 88, // sits above the tab bar
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: "#141517",
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    zIndex: 10,
    overflow: "hidden",
  },
  sheetLight: {
    backgroundColor: "#fff",
    borderColor: "rgba(20, 26, 25, 0.10)",
  },
  sheetInk: { color: "#004842" },
  sheetMuted: { color: "#626B68" },
  sheetHandleLight: { backgroundColor: "rgba(0, 72, 66, 0.22)" },
  sheetTravelCardLight: {
    borderColor: "rgba(20, 26, 25, 0.10)",
    backgroundColor: "#F5F6F4",
  },
  sheetSearchLight: {
    borderColor: "rgba(20, 26, 25, 0.10)",
    backgroundColor: "#F5F6F4",
  },
  sheetCityRowLight: {
    borderColor: "rgba(20, 26, 25, 0.10)",
    backgroundColor: "#F5F6F4",
  },
  sheetHandleArea: {
    alignItems: "center",
    paddingVertical: 12,
  },
  sheetHandle: {
    width: 48,
    height: 5,
    borderRadius: 3,
    backgroundColor: "rgba(255,255,255,0.20)",
  },
  sheetTravelCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginHorizontal: 16,
    marginBottom: 10,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.10)",
    backgroundColor: "rgba(255,255,255,0.05)",
  },
  simulateZoneBtn: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "center",
    gap: 6,
    marginHorizontal: 16,
    marginBottom: 10,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "rgba(186,145,86,0.35)",
    backgroundColor: "rgba(186,145,86,0.08)",
  },
  simulateZoneBtnActive: {
    borderColor: "rgba(239,68,68,0.45)",
    backgroundColor: "rgba(239,68,68,0.12)",
  },
  simulateZoneBtnText: {
    color: GOLD,
    fontFamily: Fonts.bodyMedium,
    fontSize: 12,
    lineHeight: 16,
  },
  simulateZoneBtnTextActive: {
    color: "#EF4444",
  },
  sheetTravelInfo: { flex: 1, marginRight: 12 },
  sheetTravelTitle: {
    color: "#fff",
    fontSize: 18,
    fontFamily: Fonts.titleMedium,
    lineHeight: 27,
    letterSpacing: -0.44,
  },
  sheetTravelSub: {
    color: "#8f8f8f",
    fontSize: 13,
    lineHeight: 21,
    letterSpacing: -0.08,
  },
  sheetSearch: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginHorizontal: 16,
    marginBottom: 16,
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.10)",
    backgroundColor: "rgba(255,255,255,0.05)",
  },
  sheetSearchInput: {
    flex: 1,
    color: "#f9f9f9",
    fontSize: 15,
    padding: 0,
  },
  sheetLocHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginHorizontal: 16,
    marginBottom: 10,
    gap: 8,
  },
  sheetTopicRow: {
    flex: 1,
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 8,
  },
  sheetTopicChip: {
    paddingVertical: 6.679,
    paddingHorizontal: 13.359,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 999,
    backgroundColor: "#fff",
  },
  sheetTopicChipOn: {
    backgroundColor: SHEET_GREEN,
  },
  sheetTopicChipTxt: {
    color: SHEET_GREEN,
    fontFamily: Fonts.body,
    fontSize: 13,
  },
  sheetTopicChipTxtOn: {
    color: "#fff",
  },
  sheetLocActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  sheetFilterBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  sheetFilterBtnText: {
    color: GOLD,
    fontFamily: Fonts.bodyMedium,
    fontSize: 15,
    lineHeight: 19.5,
    letterSpacing: -0.076,
  },
  sheetFilterRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginHorizontal: 16,
    marginBottom: 12,
  },
  sheetFilterTab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 7,
    borderRadius: 9999,
    borderWidth: 1,
    backgroundColor: "rgba(255,255,255,0.05)",
  },
  sheetFilterTabText: {
    fontSize: 12,
    fontFamily: Fonts.bodyMedium,
    letterSpacing: 0.2,
  },
  dealerRow: {
    alignSelf: "center",
    width: 330,
    maxWidth: "100%",
    height: 65,
    flexShrink: 0,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 9,
    gap: 10,
    borderRadius: 999,
    borderWidth: 1.14,
    borderColor: "rgba(20, 26, 25, 0.10)",
    backgroundColor: "#F5F6F4",
  },
  dealerRowIcon: {
    width: 47.71,
    height: 47.71,
    borderRadius: 999,
    borderWidth: 1.91,
    borderColor: "#004842",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  dealerRowCopy: {
    flex: 1,
    minWidth: 0,
    justifyContent: "center",
  },
  dealerRowName: {
    color: "#141A19",
    fontFamily: Fonts.body,
    fontSize: 13.36,
    lineHeight: 19.08,
  },
  dealerRowMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  dealerRowDist: {
    color: "#004842",
    fontFamily: Fonts.bodyMedium,
    fontSize: 9.54,
    lineHeight: 14.31,
    letterSpacing: 0.48,
    textTransform: "uppercase",
  },
  dealerRowHours: {
    color: "#626B68",
    fontFamily: Fonts.body,
    fontSize: 11.45,
    lineHeight: 17.18,
    flexShrink: 1,
  },
  sheetScroll: { flex: 1 },
  sheetScrollContent: { paddingHorizontal: 16, paddingBottom: 12, gap: 10 },
  sheetEmptyText: {
    color: "rgba(255,255,255,0.4)",
    fontSize: 14,
    textAlign: "center",
    marginTop: 24,
  },
  sheetCityRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 9999,
    borderWidth: 1.2,
    borderColor: "rgba(255,255,255,0.10)",
    backgroundColor: "rgba(255,255,255,0.05)",
  },
  sheetScoreBubble: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  sheetScoreText: {
    color: "#fff",
    fontSize: 18,
    fontFamily: Fonts.titleBold,
    lineHeight: 27,
  },
  sheetCityInfo: { flex: 1, minWidth: 0 },
  sheetCityName: {
    color: "#fff",
    fontSize: 14,
    fontFamily: Fonts.titleMedium,
    lineHeight: 20,
    marginBottom: 4,
  },
  sheetCityMeta: { flexDirection: "row", alignItems: "center", gap: 8 },
  sheetRiskBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    borderWidth: 1,
  },
  sheetRiskBadgeText: {
    fontSize: 10,
    fontFamily: Fonts.titleBold,
    letterSpacing: 0.5,
    lineHeight: 15,
  },
  sheetTrendText: {
    color: "#a1a1a1",
    fontSize: 12,
    fontFamily: Fonts.bodyMedium,
  },

  /* ── Side menu ── */
  menuRoot: {
    flex: 1,
    flexDirection: "row",
  },
  menuDim: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.55)",
  },
  menuPanel: {
    width: "72%",
    height: "100%",
    backgroundColor: "#141517",
    borderRightWidth: 1,
    borderRightColor: "rgba(255,255,255,0.08)",
    paddingTop: 56,
    paddingHorizontal: 24,
    paddingBottom: 40,
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
  },
  menuHeader: {
    alignItems: "flex-end",
    marginBottom: 32,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    paddingVertical: 14,
  },
  menuItemTxt: {
    color: "#fff",
    fontSize: 18,
    fontFamily: Fonts.titleMedium,
    letterSpacing: 0.3,
  },
  menuDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "rgba(255,255,255,0.12)",
    marginVertical: 16,
  },
  menuItemSubTxt: {
    color: "rgba(255,255,255,0.5)",
    fontSize: 14,
    fontFamily: Fonts.body,
  },
});
