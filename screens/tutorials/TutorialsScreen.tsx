import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Modal,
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
import type { RootStackParamList, TutorialWatchParams } from "../../navigation/types";

type Props = NativeStackScreenProps<RootStackParamList, "Tutorials">;

type RowWatch = TutorialWatchParams & { _id: string };

export function TutorialsScreen({ navigation }: Props) {
  const [watches, setWatches] = useState<RowWatch[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [pick, setPick] = useState<RowWatch | null>(null);
  const [year, setYear] = useState("");
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    const id = await session.getUserId();
    if (!id) {
      navigation.replace("Onboarding");
      return;
    }
    setLoading(true);
    setErr(null);
    try {
      const res = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.USER_WATCHES.BY_USER(id)));
      const data = await res.json();
      if (data.success) {
        const mapped = (data.data as Record<string, unknown>[]).map((w) => ({
          _id: String(w._id),
          name: String(w.name),
          brandId: w.brandId as { name?: string },
          video: w.video as string | undefined,
          images: w.images as string[] | undefined,
          imageLinks: w.imageLinks as string[] | undefined,
          description: w.description as string | undefined,
          features: w.features as string[] | undefined,
          year: typeof w.year === "number" ? w.year : undefined,
          model: w.model as string | undefined,
        })) as RowWatch[];
        setWatches(mapped.reverse());
      } else setErr("Failed to load watches");
    } catch {
      setErr("Network error");
    } finally {
      setLoading(false);
    }
  }, [navigation]);

  useEffect(() => {
    load();
  }, [load]);

  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return watches;
    return watches.filter((w) => w.name?.toLowerCase().includes(t));
  }, [watches, q]);

  const thumb = (w: RowWatch) =>
    w.images?.[0] || w.imageLinks?.[0] || webAsset("/brand-logos/screenshot-2025-05-29-at-13-32-08-2-30.png");

  const saveYear = async () => {
    const uid = await session.getUserId();
    if (!uid || !pick?._id) return;
    const y = parseInt(year, 10);
    if (Number.isNaN(y)) return;
    setSaving(true);
    try {
      await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.USER_WATCHES.UPDATE_YEAR), {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: uid, watchId: pick._id, year: y }),
      });
      setWatches((prev) => prev.map((x) => (x._id === pick._id ? { ...x, year: y } : x)));
      setPick((p) => (p && p._id === pick._id ? { ...p, year: y } : p));
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <AppHeader />
      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.title}>My Watch Collection</Text>
        <TextInput
          value={q}
          onChangeText={setQ}
          placeholder="Search…"
          style={styles.search}
          placeholderTextColor="#999"
        />
        {loading ? (
          <ActivityIndicator style={{ marginTop: 24 }} />
        ) : err ? (
          <Text style={styles.err}>{err}</Text>
        ) : (
          <View style={styles.grid}>
            {filtered.map((w) => (
              <Pressable key={w._id} style={styles.cell} onPress={() => { setPick(w); setYear(String(w.year ?? "")); }}>
                <Image source={{ uri: thumb(w) }} style={styles.img} resizeMode="contain" />
                <Text numberOfLines={2} style={styles.cellName}>{w.name}</Text>
              </Pressable>
            ))}
          </View>
        )}
      </ScrollView>
      <BottomNavBar active="tutorials" />

      <Modal visible={!!pick} animationType="slide" transparent>
        <View style={styles.modalBg}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>{pick?.name}</Text>
            <Text style={styles.modalMeta}>{pick?.brandId?.name}</Text>
            <Text style={styles.lab}>Year</Text>
            <View style={styles.yearRow}>
              <TextInput value={year} onChangeText={setYear} keyboardType="number-pad" style={styles.yearIn} />
              <Pressable style={styles.smallBtn} onPress={saveYear} disabled={saving}>
                <Text style={styles.smallBtnTxt}>{saving ? "…" : "Save year"}</Text>
              </Pressable>
            </View>
            <Pressable
              style={styles.goTutorial}
              onPress={() => {
                const p = pick;
                setPick(null);
                if (p)
                  navigation.navigate("Tutorial", {
                    selectedWatch: p,
                    videoUrl: p.video,
                    watchName: p.name,
                    brandName: p.brandId?.name,
                  });
              }}
            >
              <Text style={styles.goTutorialTxt}>Watch tutorial</Text>
            </Pressable>
            <Pressable onPress={() => setPick(null)}>
              <Text style={styles.close}>Close</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fcfcfc" },
  body: { padding: 20, paddingBottom: 120 },
  title: { textAlign: "center", fontSize: 18, fontWeight: "600", color: "#3e3e3e", marginBottom: 16 },
  search: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 12,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 12, justifyContent: "space-between" },
  cell: { width: "47%", alignItems: "center", marginBottom: 12 },
  img: { width: "100%", height: 120, backgroundColor: "#f6f6f6", borderRadius: 8 },
  cellName: { fontSize: 12, textAlign: "center", marginTop: 6, color: "#282931" },
  err: { color: "#c62828", textAlign: "center" },
  modalBg: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.35)",
    justifyContent: "flex-end",
  },
  modalCard: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    paddingBottom: 32,
  },
  modalTitle: { fontSize: 18, fontWeight: "700", color: "#282931" },
  modalMeta: { color: "#666", marginBottom: 12 },
  lab: { fontSize: 12, color: "#666", marginBottom: 4 },
  yearRow: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 16 },
  yearIn: { flex: 1, borderWidth: 1, borderColor: "#ddd", borderRadius: 8, padding: 10 },
  smallBtn: { backgroundColor: "#ece9e9", paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20 },
  smallBtnTxt: { fontWeight: "600", color: "#282931" },
  goTutorial: { backgroundColor: "#282931", borderRadius: 50, paddingVertical: 14, alignItems: "center" },
  goTutorialTxt: { color: "#fff", fontWeight: "600" },
  close: { textAlign: "center", marginTop: 16, color: "#023f3c", textDecorationLine: "underline" },
});
