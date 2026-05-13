import Constants, { ExecutionEnvironment } from "expo-constants";
import { Platform } from "react-native";

const isExpoGo =
  Constants.executionEnvironment === ExecutionEnvironment.StoreClient;

/** @rnmapbox/maps web bundle pulls mapbox-gl (heavy); map screens use a web placeholder instead. */
if (!isExpoGo && Platform.OS !== "web") {
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const Mapbox = require("@rnmapbox/maps").default;
    const token = process.env.EXPO_PUBLIC_MAPBOX_ACCESS_TOKEN;
    if (token) {
      void Mapbox.setAccessToken(String(token).trim());
    }
  } catch {
    // Dev build but native module not linked; LondonMapboxMap will show a fallback.
  }
}
