import { lazy, Suspense } from "react";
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

export type { MapMarker };

const MapboxImpl = lazy(() => import("./LondonMapboxMap.impl"));

type Props = {
  /** dark = dark-v11, light = light-v11 (Mapbox hosted styles) */
  variant: "dark" | "light";
  markers: MapMarker[];
  center?: [number, number];
  zoomLevel?: number;
  height?: number;
  showUserMarker?: boolean;
};

const isExpoGo =
  Constants.executionEnvironment === ExecutionEnvironment.StoreClient;

/**
 * @rnmapbox/maps only works in a **development or release build** with native code.
 * It does not run inside the **Expo Go** app. Use: `npx expo prebuild` then `npx expo run:ios` / `run:android`.
 * @see https://rnmapbox.github.io/docs/install?rebuild=expo#rebuild
 */
export function LondonMapboxMap(props: Props) {
  const hasToken = Boolean(
    String(process.env.EXPO_PUBLIC_MAPBOX_ACCESS_TOKEN || "").trim()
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
        center={props.center ?? LONDON_CENTER}
        height={props.height}
        markers={props.markers}
        showUserMarker={props.showUserMarker}
        variant={props.variant}
        zoomLevel={props.zoomLevel}
      />
    </Suspense>
  );
}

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
