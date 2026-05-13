import { Fragment, forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from "react";
import {
  Animated,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import {
  Camera,
  FillLayer,
  LineLayer,
  MapView,
  PointAnnotation,
  ShapeSource,
} from "@rnmapbox/maps";
import type { ComponentRef } from "react";
import {
  BACKEND_PIN_HALO_RADIUS_METERS,
  USER_ZONE_RADIUS_METERS,
} from "../constants/mapZones";
import { images } from "../constants/images";
import { LONDON_CENTER } from "../constants/londonMapMarkers";
import { MAPBOX_STYLE } from "../constants/mapboxStyles";
import { circlePolygon } from "../lib/circlePolygon";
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
  zoomLevel?: number;
  height?: number;
  showUserMarker?: boolean;
  userMarkerImageUri?: string;
  /** Red pins (search + catalog + demo): open city-risk popup instead of the inline sheet */
  onCityRiskPinPress?: (marker: MapMarker) => void;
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

function isCityRiskPopupPin(m: MapMarker): boolean {
  return (
    m.kind === "mapbox-geocode" || m.kind === "risk-city" || m.kind === "london-demo"
  );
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
    zoomLevel = 13,
    height,
    showUserMarker = true,
    userMarkerImageUri,
    onCityRiskPinPress,
  },
  ref,
) {
  const cameraRef = useRef<ComponentRef<typeof Camera>>(null);

  useImperativeHandle(
    ref,
    () => ({
      flyToCenter: (coordinate, z = zoomLevel) => {
        cameraRef.current?.setCamera({
          centerCoordinate: coordinate,
          zoomLevel: z,
          animationDuration: 650,
          animationMode: "flyTo",
        });
      },
    }),
    [zoomLevel],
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

  const userZoneGeo = useMemo(
    () => circlePolygon(userMarkerCoordinate, USER_ZONE_RADIUS_METERS),
    [userMarkerCoordinate],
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

  const [detail, setDetail] = useState<DetailState | null>(null);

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
        {backendPinMarkers.map((m) => {
          const safe = m.id.replace(/[^a-zA-Z0-9_-]/g, "_");
          const disk = circlePolygon(m.coordinate, BACKEND_PIN_HALO_RADIUS_METERS);
          const ring = disk.coordinates[0];
          return (
            <Fragment key={`backend-halo-${safe}`}>
              <ShapeSource
                id={`bk-${safe}-disk`}
                shape={{ type: "Feature", properties: {}, geometry: disk }}
              >
                <FillLayer
                  id={`bk-${safe}-fill`}
                  style={{
                    fillColor: "rgba(220, 38, 38, 0.11)",
                    fillOutlineColor: "rgba(248, 113, 113, 0.55)",
                  }}
                />
              </ShapeSource>
              <ShapeSource
                id={`bk-${safe}-ring`}
                shape={{
                  type: "Feature",
                  properties: {},
                  geometry: { type: "LineString", coordinates: ring },
                }}
              >
                <LineLayer
                  id={`bk-${safe}-line`}
                  style={{
                    lineColor: "rgba(239, 68, 68, 0.65)",
                    lineWidth: 1.6,
                    lineDasharray: [1.2, 2.4],
                  }}
                />
              </ShapeSource>
            </Fragment>
          );
        })}
        {showUserMarker ? (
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
          animationDuration={560}
          animationMode="flyTo"
        />
        {markers.map((m) => {
          const isGeocode = m.kind === "mapbox-geocode";
          const backend = isBackendPin(m);
          const labelStyle = isGeocode
            ? variant === "dark"
              ? styles.pinTextGeocodeDark
              : styles.pinTextGeocodeLight
            : backend
              ? variant === "dark"
                ? styles.pinTextBackendDark
                : styles.pinTextBackendLight
              : pinTextStyle;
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
              <View style={styles.annotation}>
                {isGeocode ? (
                  <Animated.View style={[styles.geoPulseWrap, { opacity: geoPulse }]}>
                    <View style={styles.pinGeocodeHalo} />
                    <View style={styles.pinGeocodeDisc} />
                  </Animated.View>
                ) : (
                  <View
                    style={[
                      styles.pinHead,
                      backend
                        ? styles.pinHeadBackend
                        : variant === "dark"
                          ? styles.pinHeadDark
                          : styles.pinHeadLight,
                    ]}
                  />
                )}
                <Text style={labelStyle} numberOfLines={2}>
                  {m.label}
                </Text>
              </View>
            </PointAnnotation>
          );
        })}
        {showUserMarker ? (
          <PointAnnotation
            id="user-center"
            coordinate={userMarkerCoordinate}
            anchor={{ x: 0.5, y: 0.65 }}
            onSelected={() =>
              setDetail({ mode: "user", coordinate: userMarkerCoordinate })
            }
          >
            <View
              collapsable={false}
              style={variant === "dark" ? styles.userDark : styles.userLight}
            >
              <View
                style={[styles.userOuter, userInRiskZone && styles.userOuterRisk]}
              >
                <View style={styles.userInnerDisc}>
                  <View style={styles.userWatchShadowWrap}>
                    <Image
                      key={userMarkerImageUri ?? images.heroWatch}
                      source={{ uri: userMarkerImageUri ?? images.heroWatch }}
                      style={styles.userWatchImg}
                      resizeMode="contain"
                    />
                  </View>
                </View>
              </View>
            </View>
          </PointAnnotation>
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
    fontWeight: "600",
    textAlign: "center",
    maxWidth: 100,
  },
  pinTextGeocodeLight: {
    marginTop: 4,
    fontSize: 11,
    color: "#b91c1c",
    fontWeight: "600",
    textAlign: "center",
    maxWidth: 100,
  },
  pinTextBackendDark: {
    marginTop: 4,
    fontSize: 11,
    color: "#fecaca",
    fontWeight: "600",
    textAlign: "center",
    maxWidth: 80,
  },
  pinTextBackendLight: {
    marginTop: 4,
    fontSize: 11,
    color: "#b91c1c",
    fontWeight: "600",
    textAlign: "center",
    maxWidth: 80,
  },
  userDark: { alignItems: "center", justifyContent: "center" },
  userLight: { alignItems: "center", justifyContent: "center" },
  userOuter: {
    width: 110,
    height: 110,
    borderRadius: 9999,
    backgroundColor: "rgba(186, 145, 86, 0.20)",
    alignItems: "center",
    justifyContent: "center",
  },
  userOuterRisk: {
    backgroundColor: "rgba(227, 90, 79, 0.22)",
  },
  userInnerDisc: {
    width: 50,
    height: 50,
    borderRadius: 9999,
    borderWidth: 4,
    borderColor: "#fff",
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 8,
  },
  userWatchShadowWrap: {
    width: 33,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 2, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 7,
    elevation: 4,
  },
  userWatchImg: {
    width: 33,
    height: 57,
    maxWidth: 33,
    maxHeight: 57,
    flexShrink: 0,
    borderRadius: 2,
    backgroundColor: "#e5e5e5",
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
  kindBadgeText: { fontSize: 10, fontWeight: "700", letterSpacing: 0.6 },
  sheetTitle: { fontSize: 22, fontWeight: "600", letterSpacing: 0.2 },
  sheetSubtitle: { marginTop: 6, fontSize: 14, lineHeight: 20 },
  closeBtn: { padding: 4 },
  closeX: { fontSize: 20, fontWeight: "500" },
  sheetScroll: { maxHeight: 320 },
  sheetScrollContent: { paddingHorizontal: 16, paddingBottom: 8 },
  detailRow: { paddingVertical: 10 },
  detailRowBorder: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "rgba(128,128,128,0.25)",
  },
  rowLabel: { fontSize: 11, fontWeight: "600", letterSpacing: 0.8, marginBottom: 4 },
  rowValue: { fontSize: 15, lineHeight: 22 },
});
