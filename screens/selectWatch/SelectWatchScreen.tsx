import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { webAsset } from "../../constants/webOrigin";
import { API_CONFIG, buildApiUrl } from "../../lib/userApi";
import * as session from "../../lib/session";
import type { RootStackParamList } from "../../navigation/types";

type Brand = { _id: string; name: string; imageUrl: string };
type Watch = {
  _id: string;
  name: string;
  images?: string[];
  imageLinks?: string[];
};

type Props = NativeStackScreenProps<RootStackParamList, "SelectWatch">;

function watchThumb(w: Watch): string {
  if (w.images?.[0]) return w.images[0];
  if (w.imageLinks?.[0]) return w.imageLinks[0];
  return webAsset("/brand-logos/screenshot-2025-05-29-at-13-32-08-2-30.png");
}

export function SelectWatchScreen({ navigation, route }: Props) {
  const initialBrands = route.params?.selectedBrandIds ?? [];
  const [brandIds, setBrandIds] = useState<string[]>(initialBrands);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [watches, setWatches] = useState<Watch[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.BRANDS.LIST));
        const data = await res.json();
        if (cancelled) return;
        if (data.success) setBrands(data.data);
      } catch {
        /* optional */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (brandIds.length === 0) {
        setWatches([]);
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        setError(null);
        const all: Watch[] = [];
        for (const id of brandIds) {
          const res = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.WATCHES.BY_BRAND(id)));
          const data = await res.json();
          if (data.success && Array.isArray(data.data)) all.push(...data.data);
        }
        if (!cancelled) setWatches(all);
      } catch {
        if (!cancelled) setError("Failed to fetch watches");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [brandIds]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return watches;
    return watches.filter((w) => w.name.toLowerCase().includes(q));
  }, [watches, search]);

  const toggleWatch = (id: string) => {
    setSelectedIds((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  };

  const toggleBrandFilter = (id: string) => {
    setBrandIds((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  };

  const onContinue = async () => {
    await session.setSelectedWatchIds(selectedIds);
    const uid = await session.getUserId();
    const ud = await session.getUserDataJson();
    if (uid && ud) {
      for (const wid of selectedIds) {
        await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.USER_WATCHES.ADD), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId: uid, watchId: wid }),
        }).catch(() => {});
      }
      await session.setSelectedWatchIds([]);
      navigation.reset({ index: 0, routes: [{ name: "Tutorials" }] });
    } else {
      navigation.navigate("Purchase");
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} hitSlop={12} style={styles.back}>
          <Text style={styles.backTxt}>‹</Text>
        </Pressable>
        <Image source={{ uri: webAsset("/brand-logos/logo.png") }} style={styles.logo} resizeMode="contain" />
        <View style={{ width: 28 }} />
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.brandRow}
      >
        {brands.map((b) => (
          <Pressable key={b._id} onPress={() => toggleBrandFilter(b._id)} style={styles.brandChip}>
            <Image
              source={{ uri: b.imageUrl }}
              style={[styles.brandCircle, !brandIds.includes(b._id) && styles.dim]}
            />
          </Pressable>
        ))}
      </ScrollView>
      <View style={styles.divider} />
      <Text style={styles.title}>
        Choose Your Watches &{"\n"}Get Tutorial Video:
      </Text>
      <View style={styles.searchWrap}>
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Search for a watch..."
          placeholderTextColor="#999"
          style={styles.search}
        />
      </View>
      <ScrollView contentContainerStyle={styles.gridScroll} keyboardShouldPersistTaps="handled">
        {loading ? (
          <ActivityIndicator style={{ marginTop: 24 }} />
        ) : error ? (
          <Text style={styles.err}>{error}</Text>
        ) : filtered.length === 0 ? (
          <Text style={styles.empty}>No watches for selected brands</Text>
        ) : (
          <View style={styles.grid}>
            {filtered.map((w) => (
              <Pressable
                key={w._id}
                onPress={() => toggleWatch(w._id)}
                style={[styles.cell, selectedIds.includes(w._id) && styles.cellOn]}
              >
                <Image source={{ uri: watchThumb(w) }} style={styles.watchImg} resizeMode="contain" />
                <Text style={styles.watchName} numberOfLines={2}>
                  {w.name}
                </Text>
              </Pressable>
            ))}
          </View>
        )}
      </ScrollView>
      <View style={styles.footer}>
        <Pressable style={styles.continue} onPress={onContinue}>
          <Text style={styles.continueTxt}>Continue</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f8f8f8" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  back: { width: 28, height: 28, justifyContent: "center" },
  backTxt: { fontSize: 28, color: "#282931" },
  logo: { width: 186, height: 30 },
  brandRow: { paddingHorizontal: 16, paddingVertical: 8, gap: 10 },
  brandChip: { marginRight: 8 },
  brandCircle: { width: 56, height: 56, borderRadius: 28, borderWidth: 1, borderColor: "#ddd" },
  dim: { opacity: 0.25 },
  divider: { height: StyleSheet.hairlineWidth, backgroundColor: "#ddd", marginHorizontal: 16 },
  title: { fontSize: 20, fontWeight: "600", color: "#282931", marginHorizontal: 16, marginTop: 12 },
  searchWrap: {
    marginHorizontal: 16,
    marginTop: 12,
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingHorizontal: 12,
  },
  search: { paddingVertical: 10, fontSize: 15 },
  gridScroll: { padding: 16, paddingBottom: 100 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  cell: {
    width: "30%",
    padding: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "transparent",
    alignItems: "center",
  },
  cellOn: { borderColor: "#282931", backgroundColor: "#fff" },
  watchImg: { width: "100%", height: 100 },
  watchName: { fontSize: 11, color: "#282931", textAlign: "center", marginTop: 4 },
  err: { color: "#c62828", textAlign: "center" },
  empty: { color: "#666", textAlign: "center", marginTop: 16 },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: "#f8f8f8",
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#e0e0e0",
  },
  continue: { backgroundColor: "#ece9e9", borderRadius: 50, paddingVertical: 14, alignItems: "center" },
  continueTxt: { fontSize: 16, fontWeight: "600", color: "#282931" },
});
