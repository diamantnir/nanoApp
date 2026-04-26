import { Platform } from "react-native";

const trimmed = process.env.EXPO_PUBLIC_API_BASE?.replace(/\/$/, "");

/**
 * Mapbox proxy API (Express). Default: localhost:5000.
 * - iOS simulator: localhost works.
 * - Android emulator: 10.0.2.2 maps to host machine.
 * - Physical device: set EXPO_PUBLIC_API_BASE=http://<your-PC-LAN-IP>:5000 in .env
 */
export const API_BASE =
  trimmed ??
  (Platform.OS === "android" ? "http://10.0.2.2:5000" : "http://localhost:5000");
