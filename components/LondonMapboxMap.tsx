import { forwardRef, lazy, Suspense } from "react";
import {
  ActivityIndicator,
  Platform,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Constants, { ExecutionEnvironment } from "expo-constants";
import { LONDON_CENTER } from "../constants/londonMapMarkers";
import type { MapMarker } from "../types/mapMarker";
import type { LondonMapboxMapHandle } from "./LondonMapboxMap.impl";

export type { MapMarker, LondonMapboxMapHandle };

const MapboxImpl = lazy(() => import("./LondonMapboxMap.impl"));

type Props = {
  /** dark = dark-v11, light = light-v11 (Mapbox hosted styles) */
  variant: "dark" | "light";
  markers: MapMarker[];
  /** Viewport / camera center (may follow search or user) */
  center?: [number, number];
  /** GPS puck + accuracy disk — usually device fix or fallback hub */
  userMarkerCoordinate: [number, number];
  /** When user accuracy zone overlaps a catalog pin halo */
  userInRiskZone?: boolean;
  zoomLevel?: number;
  height?: number;
  showUserMarker?: boolean;
  /** Watch image inside the location puck; defaults to hero asset in the map impl */
  userMarkerImageUri?: string;
  /** Red pins (search, catalog, demo): open city-risk popup */
  onCityRiskPinPress?: (marker: MapMarker) => void;
};

const isExpoGo =
  Constants.executionEnvironment === ExecutionEnvironment.StoreClient;

/**
 * @rnmapbox/maps only works in a **development or release build** with native code.
 * It does not run inside the **Expo Go** app. Use: `npx expo prebuild` then `npx expo run:ios` / `run:android`.
 * @see https://rnmapbox.github.io/docs/install?rebuild=expo#rebuild
 */
export const LondonMapboxMap = forwardRef<LondonMapboxMapHandle, Props>(
  function LondonMapboxMap(props, ref) {
    const hasToken = Boolean(
      String(process.env.EXPO_PUBLIC_MAPBOX_ACCESS_TOKEN || "").trim(),
    );

    if (Platform.OS === "web") {
      return (
        <View style={[styles.fallback, props.height != null && { height: props.height }]}>
          <Text style={styles.fallbackText}>
            Mapbox GL is not available in web export from this screen; use iOS or Android
            build.
          </Text>
        </View>
      );
    }

    if (isExpoGo) {
      return (
        <View style={[styles.fallback, props.height != null && { height: props.height }]}>
          <Text style={styles.fallbackTitle}>Map needs a dev build</Text>
          <Text style={styles.fallbackText}>
            The Expo Go app does not include @rnmapbox/maps native code. Create a dev build:{"\n\n"}
            npx expo prebuild{"\n"}
            npx expo run:ios{"\n"}
            or npx expo run:android
          </Text>
        </View>
      );
    }

    if (!hasToken) {
      return (
        <View style={[styles.fallback, props.height != null && { height: props.height }]}>
          <Text style={styles.fallbackText}>
            Set EXPO_PUBLIC_MAPBOX_ACCESS_TOKEN (public pk.… token) in a root .env, then
            rebuild.
          </Text>
        </View>
      );
    }

    return (
      <Suspense
        fallback={
          <View
            style={[
              styles.fallback,
              props.height != null && { height: props.height },
              { justifyContent: "center" },
            ]}
          >
            <ActivityIndicator size="large" color="#ba9156" />
          </View>
        }
      >
        <MapboxImpl
          ref={ref}
          center={props.center ?? LONDON_CENTER}
          userMarkerCoordinate={props.userMarkerCoordinate}
          userInRiskZone={props.userInRiskZone}
          height={props.height}
          markers={props.markers}
          showUserMarker={props.showUserMarker}
          userMarkerImageUri={props.userMarkerImageUri}
          variant={props.variant}
          zoomLevel={props.zoomLevel}
          onCityRiskPinPress={props.onCityRiskPinPress}
        />
      </Suspense>
    );
  },
);

const styles = StyleSheet.create({
  fallback: {
    width: "100%",
    flex: 1,
    minHeight: 200,
    backgroundColor: "#1a1a1a",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  fallbackTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
    textAlign: "center",
  },
  fallbackText: { color: "#aaa", fontSize: 13, textAlign: "center", lineHeight: 20 },
});
