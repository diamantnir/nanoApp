import AsyncStorage from "@react-native-async-storage/async-storage";

const TRAVEL_MODE_KEY = "travelModeOn";

/** Default: travel mode off until the user turns it on. */
export async function getTravelMode(): Promise<boolean> {
  const raw = await AsyncStorage.getItem(TRAVEL_MODE_KEY);
  if (raw === null) return false;
  return raw === "true";
}

export async function setTravelMode(on: boolean): Promise<void> {
  await AsyncStorage.setItem(TRAVEL_MODE_KEY, on ? "true" : "false");
}
