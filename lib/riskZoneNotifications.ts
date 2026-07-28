import * as Notifications from "expo-notifications";
import { Platform } from "react-native";
import type { RiskZoneLevel } from "./mapRiskProximity";

const ANDROID_CHANNEL = "risk-zones";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

function riskAdjective(level: RiskZoneLevel): "High" | "Medium" | "Low" {
  if (level === "HIGH RISK") return "High";
  if (level === "MEDIUM RISK") return "Medium";
  return "Low";
}

export async function ensureRiskZoneNotificationPermissions(): Promise<boolean> {
  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync(ANDROID_CHANNEL, {
      name: "Risk zone alerts",
      importance: Notifications.AndroidImportance.HIGH,
      vibrationPattern: [0, 250, 250, 250],
    });
  }

  const current = await Notifications.getPermissionsAsync();
  if (current.status === "granted") return true;

  const requested = await Notifications.requestPermissionsAsync({
    ios: { allowAlert: true, allowBadge: false, allowSound: true },
  });
  return requested.status === "granted";
}

export async function notifyRiskZoneEntry(level: RiskZoneLevel): Promise<void> {
  const allowed = await ensureRiskZoneNotificationPermissions();
  if (!allowed) return;

  const risk = riskAdjective(level);
  await Notifications.scheduleNotificationAsync({
    content: {
      title: level,
      body: `You Entered a ${risk}-Risk Area\nRecommended to put Nano Secure on your watch`,
      ...(Platform.OS === "android" ? { channelId: ANDROID_CHANNEL } : {}),
    },
    trigger: null,
  });
}

export async function notifyRiskZoneExit(level: RiskZoneLevel): Promise<void> {
  const allowed = await ensureRiskZoneNotificationPermissions();
  if (!allowed) return;

  const risk = riskAdjective(level);
  await Notifications.scheduleNotificationAsync({
    content: {
      title: level,
      body: `You Left the ${risk}-Risk Area`,
      ...(Platform.OS === "android" ? { channelId: ANDROID_CHANNEL } : {}),
    },
    trigger: null,
  });
}
