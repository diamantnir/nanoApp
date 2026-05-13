import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppHeader } from "../../components/AppHeader";
import { BottomNavBar } from "../../components/BottomNavBar";
import { webAsset } from "../../constants/webOrigin";
import { API_CONFIG, buildApiUrl } from "../../lib/userApi";
import * as session from "../../lib/session";
import type { RootStackParamList } from "../../navigation/types";

type Watch = {
  _id: string;
  name: string;
  value: number;
  year: number;
  brandId: { name: string; imageUrl?: string };
  images?: string[];
  imageLinks?: string[];
};

type Props = NativeStackScreenProps<RootStackParamList, "Value">;

export function ValueScreen({ navigation }: Props) {
  const [uid, setUid] = useState<string | null>(null);
  const [watches, setWatches] = useState<Watch[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);
  const [editing, setEditing] = useState<string | null>(null);
  const [yearInput, setYearInput] = useState("");
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const id = await session.getUserId();
      if (!id) {
        navigation.replace("Onboarding");
        return;
      }
      setUid(id);
      try {
        const res = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.USER_WATCHES.BY_USER(id)));
        const data = await res.json();
        if (!cancelled && data.success) setWatches([...data.data].reverse());
        else if (!cancelled) setErr("Failed to load watches");
      } catch {
        if (!cancelled) setErr("Network error");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [navigation]);

  const total = watches.reduce((s, w) => s + (w.value || 0), 0);
  const fmt = (n: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

  const saveYear = async (watchId: string) => {
    const y = parseInt(yearInput, 10);
    if (!uid || Number.isNaN(y) || y < 1900 || y > new Date().getFullYear() + 1) {
      Alert.alert("Invalid year");
      return;
    }
    setUpdating(true);
    try {
      const res = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.USER_WATCHES.UPDATE_YEAR), {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: uid, watchId, year: y }),
      });
      const data = await res.json();
      if (data.success) {
        setWatches((prev) => prev.map((w) => (w._id === watchId ? { ...w, year: y } : w)));
        setEditing(null);
      } else Alert.alert("Error", "Could not update year");
    } catch {
      Alert.alert("Error", "Network error");
    } finally {
      setUpdating(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <AppHeader />
      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.h1}>Total Value Of  Watch Collection</Text>
        <View style={styles.card}>
          <Image source={{ uri: webAsset("/brand-logos/usa.png") }} style={styles.flag} resizeMode="contain" />
          <Text style={styles.big}>{fmt(total)}</Text>
          <Text style={styles.sub}>Updated as of {new Date().toLocaleDateString()}</Text>
        </View>
        <Text style={styles.section}>Watch collection</Text>
        {loading ? (
          <ActivityIndicator />
        ) : err ? (
          <Text style={styles.err}>{err}</Text>
        ) : (
          watches.map((w) => (
            <View key={w._id} style={styles.row}>
              <Text style={styles.watchName}>{w.name}</Text>
              <Text style={styles.meta}>{w.brandId?.name}</Text>
              {editing === w._id ? (
                <View style={styles.yearEdit}>
                  <TextInput
                    value={yearInput}
                    onChangeText={setYearInput}
                    keyboardType="number-pad"
                    style={styles.yearIn}
                  />
                  <Pressable onPress={() => saveYear(w._id)} disabled={updating}>
                    <Text style={styles.link}>Save</Text>
                  </Pressable>
                  <Pressable onPress={() => setEditing(null)}>
                    <Text style={styles.link}>Cancel</Text>
                  </Pressable>
                </View>
              ) : (
                <Pressable onPress={() => { setEditing(w._id); setYearInput(String(w.year)); }}>
                  <Text style={styles.link}>Year: {w.year} (tap to edit)</Text>
                </Pressable>
              )}
              <Text style={styles.val}>{fmt(w.value)}</Text>
            </View>
          ))
        )}
      </ScrollView>
      <BottomNavBar active="value" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fcfcfc" },
  body: { padding: 20, paddingBottom: 120 },
  h1: { fontSize: 18, fontWeight: "600", color: "#3e3e3e", marginBottom: 16 },
  card: {
    backgroundColor: "#282931",
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
  },
  flag: { width: 48, height: 32, marginBottom: 8 },
  big: { fontSize: 36, fontWeight: "700", color: "#fff" },
  sub: { color: "rgba(255,255,255,0.8)", marginTop: 8, fontSize: 12 },
  section: { marginTop: 24, marginBottom: 12, fontWeight: "600", color: "#282931" },
  row: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#eee",
    paddingVertical: 12,
  },
  watchName: { fontWeight: "600", color: "#282931" },
  meta: { color: "#666", fontSize: 13 },
  val: { fontWeight: "600", marginTop: 4, color: "#023f3c" },
  link: { color: "#023f3c", marginTop: 4, textDecorationLine: "underline" },
  yearEdit: { flexDirection: "row", alignItems: "center", gap: 8, marginTop: 6 },
  yearIn: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 6,
    width: 80,
    backgroundColor: "#fff",
  },
  err: { color: "#c62828" },
});
