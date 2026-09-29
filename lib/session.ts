import AsyncStorage from "@react-native-async-storage/async-storage";

const K = {
  userId: "userId",
  userData: "userData",
  selectedWatches: "selectedWatches",
  showVerificationPopup: "showVerificationPopup",
  authToken: "authToken",
} as const;

export type StoredUserData = {
  id?: string;
  email?: string;
  name?: string;
  firstName?: string;
  lastName?: string;
  dateOfBirth?: string;
  profileImage?: string | null;
  purchaseOption?: string;
};

export async function getUserId(): Promise<string | null> {
  return AsyncStorage.getItem(K.userId);
}

export async function getUserDataJson(): Promise<StoredUserData | null> {
  const raw = await AsyncStorage.getItem(K.userData);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as StoredUserData;
  } catch {
    return null;
  }
}

export async function setSession(userId: string, userData: StoredUserData): Promise<void> {
  await AsyncStorage.multiSet([
    [K.userId, userId],
    [K.userData, JSON.stringify({ ...userData, id: userId })],
  ]);
}

export async function setAuthToken(token: string): Promise<void> {
  await AsyncStorage.setItem(K.authToken, token);
}

export async function getAuthToken(): Promise<string | null> {
  return AsyncStorage.getItem(K.authToken);
}

export async function authHeaders(): Promise<Record<string, string>> {
  const token = await getAuthToken();
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (token) headers["Authorization"] = `Bearer ${token}`;
  return headers;
}

/** Auth headers for multipart FormData — do not set Content-Type (fetch sets boundary). */
export async function authFormHeaders(): Promise<Record<string, string>> {
  const token = await getAuthToken();
  const headers: Record<string, string> = {};
  if (token) headers["Authorization"] = `Bearer ${token}`;
  return headers;
}

export async function clearSession(): Promise<void> {
  await AsyncStorage.multiRemove([K.userId, K.userData, K.selectedWatches, K.showVerificationPopup, K.authToken]);
}

export async function getSelectedWatchIds(): Promise<string[]> {
  const raw = await AsyncStorage.getItem(K.selectedWatches);
  if (!raw) return [];
  try {
    const v = JSON.parse(raw) as unknown;
    return Array.isArray(v) ? (v as string[]) : [];
  } catch {
    return [];
  }
}

export async function setSelectedWatchIds(ids: string[]): Promise<void> {
  if (ids.length === 0) await AsyncStorage.removeItem(K.selectedWatches);
  else await AsyncStorage.setItem(K.selectedWatches, JSON.stringify(ids));
}

export async function setShowVerificationPopupFlag(): Promise<void> {
  await AsyncStorage.setItem(K.showVerificationPopup, "true");
}

export async function consumeShowVerificationPopupFlag(): Promise<boolean> {
  const v = await AsyncStorage.getItem(K.showVerificationPopup);
  if (v === "true") {
    await AsyncStorage.removeItem(K.showVerificationPopup);
    return true;
  }
  return false;
}
