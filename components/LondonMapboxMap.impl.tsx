import { Fragment, forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from "react";
import { Fonts } from "../constants/typography";
import {
  Animated,
  Image,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { haversineMeters } from "../lib/haversineMeters";
import {
  Camera,
  FillLayer,
  LineLayer,
  MapView,
  MarkerView,
  PointAnnotation,
  ShapeSource,
} from "@rnmapbox/maps";
import type { ComponentRef } from "react";
import { USER_ZONE_RADIUS_METERS } from "../constants/mapZones";
import { images } from "../constants/images";
import { LONDON_CENTER } from "../constants/londonMapMarkers";
import { MAPBOX_STYLE } from "../constants/mapboxStyles";
import { circlePolygon } from "../lib/circlePolygon";
import { DealerHalo } from "./DealerHalo";
import { RiskZoneHalo } from "./RiskZoneHalo";
import type { MapMarker, MapMarkerDetailRow } from "../types/mapMarker";

export type LondonMapboxMapHandle = {
  flyToCenter: (coordinate: [number, number], zoomLevel?: number) => void;
};

type Props = {
  variant: "dark" | "light";
  markers: MapMarker[];
  /** Map camera / viewport center */
  center?: [number, number];
  /** User puck + accuracy radius (GPS or fallback); may differ from `center` when searching elsewhere */
  userMarkerCoordinate: [number, number];
  /** When true, user zone + rings use risk (red) styling */
  userInRiskZone?: boolean;
  /** Area/city name shown under the user puck when in a risk zone */
  userRiskZoneName?: string | null;
  /** Real place name under the puck when not in a risk zone (e.g. "Tel Aviv") */
  userLocationLabel?: string | null;
  /** When false, hide only the under-puck label (rings stay). */
  showUserLocationLabel?: boolean;
  zoomLevel?: number;
  height?: number;
  showUserMarker?: boolean;
  userMarkerImageUri?: string;
  /** Red pins (search + catalog + demo): open city-risk popup instead of the inline sheet */
  onCityRiskPinPress?: (marker: MapMarker) => void;
  onDealerPress?: (marker: MapMarker) => void;
  selectedDealerId?: string | null;
  /** Fired when the user pans/zooms/rotates the map (not programmatic camera moves). */
  onMapUserInteraction?: () => void;
  onMapBackgroundPress?: () => void;
  /** Draw the large geospatial accuracy disk under the user puck */
  showUserZoneDisk?: boolean;
  /** Shift map center upward so the user puck stays above overlays (e.g. bottom sheet). */
  cameraPaddingBottom?: number;
};

type DetailState =
  | { mode: "marker"; marker: MapMarker }
  | { mode: "user"; coordinate: [number, number] };

function userDetailRows(coordinate: [number, number]): MapMarkerDetailRow[] {
  const [lng, lat] = coordinate;
  return [
    {
      label: "Position (lat, lng)",
      value: `${lat.toFixed(5)}, ${lng.toFixed(5)}`,
    },
    {
      label: "Role",
      value: "Map center / your approximate location when GPS is available",
    },
  ];
}

function isBackendPin(m: MapMarker): boolean {
  return m.kind === "risk-city" || m.kind === "london-demo";
}

type RiskPalette = {
  fillColor: string;
  fillOutlineColor: string;
  lineColor: string;
  dotColor: string;
  textColorDark: string;
  textColorLight: string;
  /** Geospatial radius for the halo circle polygon */
  haloRadiusMeters: number;
  /** Pill border color */
  pillBorderColor: string;
  /** Pill background */
  pillBg: string;
};

function riskColors(score: number | undefined): RiskPalette {
  const s = score ?? 100;
  if (s > 60) {
    return {
      fillColor: "rgba(239, 68, 68, 0.16)",
      fillOutlineColor: "rgba(239, 68, 68, 0.50)",
      lineColor: "rgba(239, 68, 68, 0.50)",
      dotColor: "#EF4444",
      textColorDark: "#fecaca",
      textColorLight: "#b91c1c",
      haloRadiusMeters: 600,
      pillBorderColor: "rgba(239, 68, 68, 0.67)",
      pillBg: "#053A38",
    };
  }
  if (s >= 40) {
    return {
      fillColor: "rgba(217, 141, 26, 0.18)",
      fillOutlineColor: "rgba(217, 141, 26, 0.60)",
      lineColor: "rgba(217, 141, 26, 0.60)",
      dotColor: "#D98D1A",
      textColorDark: "#fed7aa",
      textColorLight: "#c2410c",
      haloRadiusMeters: 420,
      pillBorderColor: "rgba(217, 141, 26, 0.60)",
      pillBg: "#053A38",
    };
  }
  return {
    fillColor: "rgba(51, 115, 199, 0.18)",
    fillOutlineColor: "rgba(51, 115, 199, 0.60)",
    lineColor: "rgba(51, 115, 199, 0.60)",
    dotColor: "#3373C7",
    textColorDark: "#bfdbfe",
    textColorLight: "#1d4ed8",
    haloRadiusMeters: 300,
    pillBorderColor: "rgba(51, 115, 199, 0.60)",
    pillBg: "#023F3C",
  };
}

const USER_OUTER_SIZE = 110;
/** Vertical center of the watch disc within the marker stack */
const USER_DISC_ANCHOR_Y = USER_OUTER_SIZE / 2;
const USER_LABEL_MARGIN_TOP = -10;
const USER_LABEL_PILL_HEIGHT = 34;
const USER_MARKER_STACK_HEIGHT =
  USER_OUTER_SIZE + USER_LABEL_MARGIN_TOP + USER_LABEL_PILL_HEIGHT;

function isCityRiskPopupPin(m: MapMarker): boolean {
  return (
    m.kind === "mapbox-geocode" || m.kind === "risk-city" || m.kind === "london-demo"
  );
}

/** MarkerView is expensive on Android — cap visible pill labels near the camera. */
const ANDROID_MAX_BACKEND_PIN_LABELS = 45;

function nearestBackendPins(
  markers: MapMarker[],
  center: [number, number],
  max: number,
): MapMarker[] {
  if (markers.length <= max) return markers;
  return [...markers]
    .sort(
      (a, b) =>
        haversineMeters(center[0], center[1], a.coordinate[0], a.coordinate[1]) -
        haversineMeters(center[0], center[1], b.coordinate[0], b.coordinate[1]),
    )
    .slice(0, max);
}

/**
 * Real Mapbox GL map — only loaded when not in Expo Go (see LondonMapboxMap.tsx).
 */
const LondonMapboxMapImpl = forwardRef<LondonMapboxMapHandle, Props>(function LondonMapboxMapImpl(
  {
    variant,
    markers,
    center = LONDON_CENTER,
    userMarkerCoordinate,
    userInRiskZone = false,
    userRiskZoneName = null,
    userLocationLabel = null,
    showUserLocationLabel = true,
    zoomLevel = 13,
    height,
    showUserMarker = true,
    userMarkerImageUri,
    onCityRiskPinPress,
    onDealerPress,
    selectedDealerId = null,
    onMapUserInteraction,
    onMapBackgroundPress,
    showUserZoneDisk = false,
    cameraPaddingBottom = 0,
  },
  ref,
) {
  const cameraRef = useRef<ComponentRef<typeof Camera>>(null);
  const zoomRef = useRef(zoomLevel);
  const ignoreMapPressUntil = useRef(0);

  useEffect(() => {
    zoomRef.current = zoomLevel;
  }, [zoomLevel]);

  const cameraPadding = useMemo(
    () => ({
      paddingLeft: 0,
      paddingRight: 0,
      paddingTop: 0,
      paddingBottom: cameraPaddingBottom,
    }),
    [cameraPaddingBottom],
  );

  useImperativeHandle(
    ref,
    () => ({
      flyToCenter: (coordinate, z = zoomLevel) => {
        cameraRef.current?.setCamera({
          centerCoordinate: coordinate,
          zoomLevel: z,
          padding: cameraPadding,
          animationDuration: 650,
          animationMode: "flyTo",
        });
      },
    }),
    [zoomLevel, cameraPadding],
  );
  const styleURL = variant === "dark" ? MAPBOX_STYLE.dark : MAPBOX_STYLE.light;
  const pinTextStyle =
    variant === "dark" ? styles.pinTextDark : styles.pinTextLight;
  const isDark = variant === "dark";

  const geocodeMarkers = useMemo(
    () => markers.filter((m) => m.kind === "mapbox-geocode"),
    [markers],
  );

  const backendPinMarkers = useMemo(() => markers.filter(isBackendPin), [markers]);
  const dealerPins = useMemo(() => markers.filter((m) => m.kind === "dealer"), [markers]);

  const labeledBackendPins = useMemo(() => {
    if (Platform.OS !== "android") return backendPinMarkers;
    return nearestBackendPins(backendPinMarkers, center, ANDROID_MAX_BACKEND_PIN_LABELS);
  }, [backendPinMarkers, center]);

  const userZoneGeo = useMemo(
    () => circlePolygon(userMarkerCoordinate, USER_ZONE_RADIUS_METERS),
    [userMarkerCoordinate],
  );

  const [detail, setDetail] = useState<DetailState | null>(null);

  const handleRegionDidChange = useCallback(
    (feature: GeoJSON.Feature<GeoJSON.Point, { isUserInteraction?: boolean; zoomLevel?: number }>) => {
      const z = feature.properties?.zoomLevel;
      if (typeof z === "number" && Number.isFinite(z)) zoomRef.current = z;
      if (feature.properties?.isUserInteraction) {
        onMapUserInteraction?.();
      }
    },
    [onMapUserInteraction],
  );

  const selectDealer = useCallback(
    (marker: MapMarker) => {
      ignoreMapPressUntil.current = Date.now() + 450;
      setDetail(null);
      onDealerPress?.(marker);
    },
    [onDealerPress],
  );

  const handleMapPress = useCallback(
    (feature: GeoJSON.Feature<GeoJSON.Point>) => {
      if (Date.now() < ignoreMapPressUntil.current) return;
      const coords = feature.geometry?.coordinates;
      if (!coords || coords.length < 2) {
        onMapBackgroundPress?.();
        return;
      }
      const [lng, lat] = coords;
      const mpp =
        (156543.03392 * Math.cos((lat * Math.PI) / 180)) / 2 ** zoomRef.current;
      const hitMeters = Math.max(mpp * 62, 40);
      let best: MapMarker | null = null;
      let bestD = Infinity;
      for (const m of dealerPins) {
        const d = haversineMeters(lng, lat, m.coordinate[0], m.coordinate[1]);
        if (d < bestD) {
          bestD = d;
          best = m;
        }
      }
      if (best && bestD <= hitMeters) {
        selectDealer(best);
        return;
      }
      onMapBackgroundPress?.();
    },
    [dealerPins, onMapBackgroundPress, selectDealer],
  );

  const geoPulse = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    if (geocodeMarkers.length === 0) {
      geoPulse.setValue(1);
      return;
    }
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(geoPulse, {
          toValue: 0.48,
          duration: 1200,
          useNativeDriver: true,
        }),
        Animated.timing(geoPulse, {
          toValue: 1,
          duration: 1200,
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [geocodeMarkers.length, geoPulse]);

  const closeDetail = useCallback(() => setDetail(null), []);

  const sheetPalette = useMemo(
    () =>
      isDark
        ? {
            overlay: "rgba(0,0,0,0.55)",
            card: "#12161c",
            border: "rgba(186, 145, 86, 0.45)",
            title: "#fff",
            subtitle: "rgba(255,255,255,0.62)",
            badgeBg: "rgba(186, 145, 86, 0.18)",
            badge: "#e8c27a",
            rowLabel: "rgba(255,255,255,0.45)",
            rowValue: "rgba(255,255,255,0.92)",
            closeHit: "rgba(255,255,255,0.9)",
            geoBadgeBg: "rgba(239, 68, 68, 0.22)",
            geoBadge: "#fecaca",
          }
        : {
            overlay: "rgba(2, 59, 57, 0.25)",
            card: "#f8f9fb",
            border: "rgba(186, 145, 86, 0.65)",
            title: "#0f1720",
            subtitle: "rgba(15, 23, 32, 0.55)",
            badgeBg: "rgba(186, 145, 86, 0.15)",
            badge: "#8a6638",
            rowLabel: "rgba(15, 23, 32, 0.45)",
            rowValue: "#0f1720",
            closeHit: "#0f1720",
            geoBadgeBg: "rgba(239, 68, 68, 0.18)",
            geoBadge: "#b91c1c",
          },
    [isDark],
  );

  const renderRows = (rows: MapMarkerDetailRow[]) =>
    rows.map((row, i) => (
      <View
        key={`${row.label}-${i}`}
        style={[styles.detailRow, i > 0 && styles.detailRowBorder]}
      >
        <Text style={[styles.rowLabel, { color: sheetPalette.rowLabel }]}>
          {row.label.toUpperCase()}
        </Text>
        <Text style={[styles.rowValue, { color: sheetPalette.rowValue }]}>
          {row.value}
        </Text>
      </View>
    ));

  const titleForDetail = (d: DetailState) =>
    d.mode === "marker" ? d.marker.label : "Your position";

  const subtitleForDetail = (d: DetailState) =>
    d.mode === "marker"
      ? d.marker.subtitle
      : "Map focus · device location";

  const badgeForDetail = (d: DetailState) =>
    d.mode === "marker"
      ? d.marker.kind === "mapbox-geocode"
        ? "MAPBOX · SEARCH"
        : d.marker.kind === "risk-city"
          ? "RISK CITY"
          : d.marker.kind === "london-demo"
            ? "REFERENCE"
            : "POINT"
      : "YOU";

  const rowsForDetail = (d: DetailState): MapMarkerDetailRow[] =>
    d.mode === "marker"
      ? (d.marker.details ?? defaultRowsForMarker(d.marker))
      : userDetailRows(d.coordinate);

  return (
    <View
      style={[
        styles.container,
        height != null ? { height, flexGrow: 0 } : { flex: 1, minHeight: 200 },
      ]}
    >
      <MapView
        style={StyleSheet.absoluteFill}
        styleURL={styleURL}
        scaleBarEnabled={false}
        logoEnabled
        logoPosition={{ top: 10, right: 10 }}
        attributionEnabled
        attributionPosition={{ bottom: 4, left: 4 }}
        rotateEnabled
        pitchEnabled
        scrollEnabled
        zoomEnabled
        onRegionDidChange={handleRegionDidChange}
        onPress={handleMapPress}
      >
        {geocodeMarkers.map((m) => {
          const safe = m.id.replace(/[^a-zA-Z0-9_-]/g, "_");
          const outer = circlePolygon(m.coordinate, 300);
          const inner = circlePolygon(m.coordinate, 105);
          const ring = outer.coordinates[0];
          return (
            <Fragment key={`geocode-halos-${safe}`}>
              <ShapeSource
                id={`gco-${safe}-outer`}
                shape={{ type: "Feature", properties: {}, geometry: outer }}
              >
                <FillLayer
                  id={`gco-${safe}-outer-fill`}
                  style={{
                    fillColor: "rgba(220, 38, 38, 0.15)",
                    fillOutlineColor: "rgba(252, 165, 165, 0.55)",
                  }}
                />
              </ShapeSource>
              <ShapeSource
                id={`gco-${safe}-inner`}
                shape={{ type: "Feature", properties: {}, geometry: inner }}
              >
                <FillLayer
                  id={`gco-${safe}-inner-fill`}
                  style={{
                    fillColor: "rgba(239, 68, 68, 0.24)",
                    fillOutlineColor: "rgba(254, 202, 202, 0.4)",
                  }}
                />
              </ShapeSource>
              <ShapeSource
                id={`gco-${safe}-ring`}
                shape={{
                  type: "Feature",
                  properties: {},
                  geometry: { type: "LineString", coordinates: ring },
                }}
              >
                <LineLayer
                  id={`gco-${safe}-ring-line`}
                  style={{
                    lineColor: "rgba(252, 165, 165, 0.92)",
                    lineWidth: 2,
                    lineDasharray: [1.2, 2],
                  }}
                />
              </ShapeSource>
            </Fragment>
          );
        })}
        {showUserMarker && showUserZoneDisk ? (
          <ShapeSource
            id="user-zone-disk"
            shape={{ type: "Feature", properties: {}, geometry: userZoneGeo }}
          >
            <FillLayer
              id="user-zone-fill"
              style={
                userInRiskZone
                  ? {
                      fillColor: "rgba(227, 90, 79, 0.26)",
                      fillOutlineColor: "rgba(227, 90, 79, 0.85)",
                    }
                  : {
                      fillColor: "rgba(186, 145, 86, 0.14)",
                      fillOutlineColor: "rgba(186, 145, 86, 0.55)",
                    }
              }
            />
          </ShapeSource>
        ) : null}
        <Camera
          ref={cameraRef}
          centerCoordinate={center}
          zoomLevel={zoomLevel}
          padding={cameraPadding}
          animationDuration={560}
          animationMode="flyTo"
        />
        {/* ── Non-backend markers: geocode + demo pins via PointAnnotation ── */}
        {markers
          .filter((m) => !isBackendPin(m) && m.kind !== "dealer")
          .map((m) => {
            const isGeocode = m.kind === "mapbox-geocode";
            return (
              <PointAnnotation
                key={m.id}
                id={`pin-${m.id}`}
                coordinate={m.coordinate}
                anchor={{ x: 0.5, y: isGeocode ? 0.92 : 0 }}
                onSelected={() => {
                  if (isCityRiskPopupPin(m) && onCityRiskPinPress) {
                    onCityRiskPinPress(m);
                    return;
                  }
                  setDetail({ mode: "marker", marker: m });
                }}
              >
                <View style={styles.annotation} collapsable={false}>
                  {isGeocode ? (
                    <>
                      <Animated.View style={[styles.geoPulseWrap, { opacity: geoPulse }]}>
                        <View style={styles.pinGeocodeHalo} />
                        <View style={styles.pinGeocodeDisc} />
                      </Animated.View>
                      <Text
                        style={variant === "dark" ? styles.pinTextGeocodeDark : styles.pinTextGeocodeLight}
                        numberOfLines={2}
                      >
                        {m.label}
                      </Text>
                    </>
                  ) : (
                    <>
                      <View
                        style={[
                          styles.pinHead,
                          variant === "dark" ? styles.pinHeadDark : styles.pinHeadLight,
                        ]}
                      />
                      <Text style={pinTextStyle} numberOfLines={2}>
                        {m.label}
                      </Text>
                    </>
                  )}
                </View>
              </PointAnnotation>
            );
          })}

        {dealerPins.map((m) => {
          const selected = selectedDealerId === m.id;
          const anchor = selected ? { x: 0.5, y: 0.78 } : { x: 0.5, y: 0.5 };
          return (
            <PointAnnotation
              key={`${m.id}-${selected ? "on" : "off"}`}
              id={`dealer-${m.id}-${selected ? "on" : "off"}`}
              coordinate={m.coordinate}
              anchor={anchor}
              onSelected={() => selectDealer(m)}
            >
              <View collapsable={false}>
                <DealerHalo label={m.label} selected={selected} />
              </View>
            </PointAnnotation>
          );
        })}
        {/* ── Backend risk-city pins: MarkerView so the pill renders reliably ── */}
        {labeledBackendPins.map((m) => {
          const pal = riskColors(m.riskScore);
          const pill = (
            <Pressable
              onPress={() => {
                if (onCityRiskPinPress) onCityRiskPinPress(m);
                else setDetail({ mode: "marker", marker: m });
              }}
              accessibilityRole="button"
              accessibilityLabel={m.label}
            >
              <RiskZoneHalo score={m.riskScore}>
                <View
                  collapsable={false}
                  style={[
                    styles.pinPill,
                    { borderColor: pal.pillBorderColor, backgroundColor: pal.pillBg },
                  ]}
                >
                  <View style={[styles.pinPillDot, { backgroundColor: pal.dotColor }]} />
                  <Text style={styles.pinPillText} numberOfLines={1}>
                    {m.label}
                  </Text>
                </View>
              </RiskZoneHalo>
            </Pressable>
          );
          if (Platform.OS === "android") {
            return (
              <PointAnnotation
                key={m.id}
                id={`bk-pill-${m.id}`}
                coordinate={m.coordinate}
                anchor={{ x: 0.5, y: 0.5 }}
                onSelected={() => {
                  if (onCityRiskPinPress) onCityRiskPinPress(m);
                  else setDetail({ mode: "marker", marker: m });
                }}
              >
                <View collapsable={false}>{pill}</View>
              </PointAnnotation>
            );
          }
          return (
            <MarkerView
              key={m.id}
              coordinate={m.coordinate}
              anchor={{ x: 0.5, y: 0.5 }}
              allowOverlap
              allowOverlapWithPuck
            >
              {pill}
            </MarkerView>
          );
        })}
        {showUserMarker ? (
          (() => {
            const userPuck = (
              <Pressable
                onPress={() =>
                  setDetail({ mode: "user", coordinate: userMarkerCoordinate })
                }
                accessibilityRole="button"
                accessibilityLabel="Your location"
              >
                <View collapsable={false} style={styles.userMarkerWrap}>
                  <View style={[styles.userOuter, userInRiskZone && styles.userOuterRisk]}>
                    <View style={[styles.userMiddle, userInRiskZone && styles.userMiddleRisk]}>
                      <View style={styles.userDiscShadow}>
                        <View style={styles.userInnerDisc}>
                          <Image
                            key={userMarkerImageUri ?? images.heroWatch}
                            source={{ uri: userMarkerImageUri ?? images.heroWatch }}
                            style={styles.userWatchImg}
                            resizeMode="cover"
                          />
                        </View>
                      </View>
                    </View>
                  </View>
                  {showUserLocationLabel ? (
                    <View
                      style={[
                        styles.userLocationPill,
                        userInRiskZone && userRiskZoneName
                          ? styles.userLocationPillRisk
                          : null,
                      ]}
                    >
                      <Text style={styles.userLocationPillText} numberOfLines={1}>
                        {userInRiskZone && userRiskZoneName
                          ? userRiskZoneName
                          : userLocationLabel?.trim() || "My location"}
                      </Text>
                    </View>
                  ) : null}
                </View>
              </Pressable>
            );
            const anchorY = showUserLocationLabel
              ? USER_DISC_ANCHOR_Y / USER_MARKER_STACK_HEIGHT
              : 0.5;
            if (Platform.OS === "android") {
              return (
                <PointAnnotation
                  id="user-location-puck"
                  coordinate={userMarkerCoordinate}
                  anchor={{ x: 0.5, y: anchorY }}
                  onSelected={() =>
                    setDetail({ mode: "user", coordinate: userMarkerCoordinate })
                  }
                >
                  <View collapsable={false}>{userPuck}</View>
                </PointAnnotation>
              );
            }
            return (
              <MarkerView
                coordinate={userMarkerCoordinate}
                anchor={{ x: 0.5, y: anchorY }}
                allowOverlap
                allowOverlapWithPuck
              >
                {userPuck}
              </MarkerView>
            );
          })()
        ) : null}
      </MapView>

      <Modal
        visible={detail != null}
        transparent
        animationType="fade"
        onRequestClose={closeDetail}
      >
        <View style={styles.modalRoot}>
          <Pressable
            style={[styles.modalBackdrop, { backgroundColor: sheetPalette.overlay }]}
            onPress={closeDetail}
            accessibilityLabel="Dismiss"
          />
          {detail ? (
            <View
              style={[
                styles.sheet,
                {
                  backgroundColor: sheetPalette.card,
                  borderColor: sheetPalette.border,
                },
              ]}
            >
              <View style={styles.sheetHeader}>
                <View style={styles.sheetTitleBlock}>
                  <View
                    style={[
                      styles.kindBadge,
                      {
                        backgroundColor:
                          detail.mode === "marker" && detail.marker.kind === "mapbox-geocode"
                            ? sheetPalette.geoBadgeBg
                            : sheetPalette.badgeBg,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.kindBadgeText,
                        {
                          color:
                            detail.mode === "marker" && detail.marker.kind === "mapbox-geocode"
                              ? sheetPalette.geoBadge
                              : sheetPalette.badge,
                        },
                      ]}
                    >
                      {badgeForDetail(detail)}
                    </Text>
                  </View>
                  <Text style={[styles.sheetTitle, { color: sheetPalette.title }]}>
                    {titleForDetail(detail)}
                  </Text>
                  {subtitleForDetail(detail) ? (
                    <Text
                      style={[styles.sheetSubtitle, { color: sheetPalette.subtitle }]}
                    >
                      {subtitleForDetail(detail)}
                    </Text>
                  ) : null}
                </View>
                <Pressable
                  onPress={closeDetail}
                  hitSlop={12}
                  style={styles.closeBtn}
                  accessibilityLabel="Close details"
                >
                  <Text style={[styles.closeX, { color: sheetPalette.closeHit }]}>✕</Text>
                </Pressable>
              </View>
              <ScrollView
                style={styles.sheetScroll}
                contentContainerStyle={styles.sheetScrollContent}
                keyboardShouldPersistTaps="handled"
              >
                {renderRows(rowsForDetail(detail))}
              </ScrollView>
            </View>
          ) : null}
        </View>
      </Modal>
    </View>
  );
});

export default LondonMapboxMapImpl;

function defaultRowsForMarker(m: MapMarker): MapMarkerDetailRow[] {
  const [lng, lat] = m.coordinate;
  return [
    { label: "Identifier", value: m.id },
    {
      label: "Coordinates (lat, lng)",
      value: `${lat.toFixed(4)}, ${lng.toFixed(4)}`,
    },
  ];
}

const styles = StyleSheet.create({
  container: { width: "100%", overflow: "hidden" },
  annotation: { alignItems: "center" },
  pinHead: {
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: "#fff",
  },
  pinHeadDark: { backgroundColor: "#ba9156" },
  pinHeadLight: { backgroundColor: "#c49a6c" },
  pinHeadBackend: { backgroundColor: "#dc2626" },
  pinPill: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    width: 92,
    height: 34,
    borderRadius: 9999,
    borderWidth: 1.194,
    gap: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 15,
    elevation: 8,
  },
  pinPillDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    flexShrink: 0,
  },
  pinPillText: {
    color: "#FFF",
    fontSize: 11,
    fontFamily: Fonts.bodyMedium,
    lineHeight: 16,
    letterSpacing: 0.2,
    flexShrink: 1,
  },
  pinTextDark: {
    marginTop: 4,
    fontSize: 11,
    color: "#e8c27a",
    textAlign: "center",
    maxWidth: 80,
  },
  pinTextLight: {
    marginTop: 4,
    fontSize: 11,
    color: "#8a6638",
    textAlign: "center",
    maxWidth: 80,
  },
  geoPulseWrap: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 2,
  },
  pinGeocodeHalo: {
    position: "absolute",
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "rgba(239, 68, 68, 0.38)",
    borderWidth: 1.5,
    borderColor: "rgba(254, 202, 202, 0.9)",
  },
  pinGeocodeDisc: {
    width: 15,
    height: 15,
    borderRadius: 8,
    backgroundColor: "#dc2626",
    borderWidth: 2,
    borderColor: "#fff",
  },
  pinTextGeocodeDark: {
    marginTop: 4,
    fontSize: 11,
    color: "#fecaca",
    fontFamily: Fonts.bodyMedium,
    textAlign: "center",
    maxWidth: 100,
  },
  pinTextGeocodeLight: {
    marginTop: 4,
    fontSize: 11,
    color: "#b91c1c",
    fontFamily: Fonts.bodyMedium,
    textAlign: "center",
    maxWidth: 100,
  },
  pinTextBackendDark: {
    marginTop: 4,
    fontSize: 11,
    color: "#fecaca",
    fontFamily: Fonts.bodyMedium,
    textAlign: "center",
    maxWidth: 80,
  },
  pinTextBackendLight: {
    marginTop: 4,
    fontSize: 11,
    color: "#b91c1c",
    fontFamily: Fonts.bodyMedium,
    textAlign: "center",
    maxWidth: 80,
  },
  userMarkerWrap: {
    width: 110,
    alignItems: "center",
    justifyContent: "center",
  },
  userOuter: {
    width: 110,
    height: 110,
    borderRadius: 9999,
    backgroundColor: "rgba(186, 145, 86, 0.20)",
    alignItems: "center",
    justifyContent: "center",
  },
  userOuterRisk: { backgroundColor: "rgba(239, 68, 68, 0.22)" },
  userMiddle: {
    width: 68,
    height: 68,
    borderRadius: 9999,
    backgroundColor: "rgba(186, 145, 86, 0.40)",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  userMiddleRisk: { backgroundColor: "rgba(239, 68, 68, 0.55)" },
  /** Shadow layer — no overflow:hidden so the drop shadow renders on iOS */
  userDiscShadow: {
    borderRadius: 9999,
    backgroundColor: "#FFF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.10,
    shadowRadius: 15,
    elevation: 8,
  },
  /** Clip layer — overflow:hidden trims the portrait watch image to the pill shape */
  userInnerDisc: {
    width: 50,
    borderRadius: 9999,
    borderWidth: 4,
    borderColor: "#FFF",
    backgroundColor: "#FFF",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    flexShrink: 0,
  },
  userWatchImg: {
    width: 33,
    height: 57,
    backgroundColor: "#FFF",
  },
  userLocationPill: {
    marginTop: USER_LABEL_MARGIN_TOP,
    width: 111,
    height: USER_LABEL_PILL_HEIGHT,
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: "#C6A477",
    backgroundColor: "#1E1E1E",
    justifyContent: "center",
    alignItems: "center",
    gap: 9,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 4,
  },
  userLocationPillRisk: {
    borderColor: "#EF4444",
    backgroundColor: "#141517",
  },
  userLocationPillText: {
    color: "#FFF",
    fontFamily: Fonts.bodyMedium,
    fontSize: 13,
    lineHeight: 16,
    textAlign: "center",
    paddingHorizontal: 6,
  },
  modalRoot: {
    flex: 1,
    justifyContent: "flex-end",
  },
  modalBackdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  sheet: {
    marginHorizontal: 12,
    marginBottom: 24,
    maxHeight: "52%",
    borderRadius: 16,
    borderWidth: 1,
    paddingBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 12,
  },
  sheetHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
    gap: 8,
  },
  sheetTitleBlock: { flex: 1 },
  kindBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 8,
  },
  kindBadgeText: { fontSize: 10, fontFamily: Fonts.bodyBold, letterSpacing: 0.6 },
  sheetTitle: { fontSize: 22, fontFamily: Fonts.titleSemiBold, letterSpacing: 0.2 },
  sheetSubtitle: { marginTop: 6, fontSize: 14, lineHeight: 20 },
  closeBtn: { padding: 4 },
  closeX: { fontSize: 20, fontFamily: Fonts.bodyMedium },
  sheetScroll: { maxHeight: 320 },
  sheetScrollContent: { paddingHorizontal: 16, paddingBottom: 8 },
  detailRow: { paddingVertical: 10 },
  detailRowBorder: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "rgba(128,128,128,0.25)",
  },
  rowLabel: { fontSize: 11, fontFamily: Fonts.titleSemiBold, letterSpacing: 0.8, marginBottom: 4 },
  rowValue: { fontSize: 15, lineHeight: 22 },
});
