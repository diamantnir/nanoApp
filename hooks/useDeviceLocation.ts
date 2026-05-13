import * as Location from "expo-location";
import { useEffect, useState } from "react";

export type DeviceLocationStatus = "loading" | "granted" | "denied" | "error";

export type DeviceLocationResult = {
  /** [longitude, latitude] WGS84 — same order as Mapbox */
  coordinate: [number, number] | null;
  status: DeviceLocationStatus;
  message?: string;
};

/**
 * Requests foreground location and returns the current fix once.
 * Map screens fall back to a default center when `coordinate` is null.
 */
export function useDeviceLocation(): DeviceLocationResult {
  const [state, setState] = useState<DeviceLocationResult>({
    coordinate: null,
    status: "loading",
  });

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (cancelled) return;

        if (status !== "granted") {
          setState({
            coordinate: null,
            status: "denied",
            message: "Location off — enable it to see your area on the map.",
          });
          return;
        }

        const loc = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });
        if (cancelled) return;

        setState({
          coordinate: [loc.coords.longitude, loc.coords.latitude],
          status: "granted",
        });
      } catch (e) {
        if (cancelled) return;
        setState({
          coordinate: null,
          status: "error",
          message: e instanceof Error ? e.message : "Could not read location",
        });
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}
