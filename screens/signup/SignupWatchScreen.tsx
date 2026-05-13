import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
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
import { useSignupFlow } from "./SignupFlowContext";
import { SignupProgress } from "./SignupProgress";
import type { SignupStackParamList } from "./signupNavigation";

type Brand = { _id: string; name: string; imageUrl: string };
type WatchRow = {
  _id: string;
  name: string;
  images?: string[];
  imageLinks?: string[];
  brandName: string;
};

type Props = NativeStackScreenProps<SignupStackParamList, "SignupWatch">;

function thumb(w: WatchRow): string {
  if (w.images?.[0]) return w.images[0];
  if (w.imageLinks?.[0]) return w.imageLinks[0];
  return webAsset("/brand-logos/screenshot-2025-05-29-at-13-32-08-2-30.png");
}

export function SignupWatchScreen({ navigation }: Props) {
  const { watchIds, setWatchIds } = useSignupFlow();
  const [selectedIds, setSelectedIds] = useState<string[]>(watchIds);
  const [watches, setWatches] = useState<WatchRow[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.BRANDS.LIST));
        const data = await res.json();
        if (!data.success || !Array.isArray(data.data)) {
          if (!cancelled) setError("Could not load brands");
          return;
        }
        const brands = data.data as Brand[];
        const all: WatchRow[] = [];
        for (const b of brands) {
          const wr = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.WATCHES.BY_BRAND(b._id)));
          const wd = await wr.json();
          if (wd.success && Array.isArray(wd.data)) {
            for (const w of wd.data as Omit<WatchRow, "brandName">[]) {
              all.push({ ...w, brandName: b.name });
            }
          }
        }
        if (!cancelled) setWatches(all);
      } catch {
        if (!cancelled) setError("Network error");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return watches;
    return watches.filter(
      (w) =>
        w.name.toLowerCase().includes(q) || w.brandName.toLowerCase().includes(q),
    );
  }, [watches, search]);

  const toggle = (id: string) => {
    setSelectedIds((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  };

  const onBack = () => {
    if (navigation.canGoBack()) navigation.goBack();
    else navigation.getParent()?.goBack();
  };

  const goNext = (ids: string[]) => {
    setWatchIds(ids);
    navigation.navigate("SignupNano");
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <View style={styles.topBar}>
        <Pressable onPress={onBack} hitSlop={12} style={styles.backBtn} accessibilityLabel="Go back">
          <Ionicons name="chevron-back" size={26} color="#201e1e" />
        </Pressable>
        <SignupProgress step={0} />
        <View style={styles.spacer} />
      </View>

      <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">
        <View style={styles.titleRow}>
          <View style={styles.titleBlock}>
            <Text style={styles.title}>Add your first watch</Text>
            <Text style={styles.sub}>
              We&apos;ll personalize protection insights based on your collection
            </Text>
          </View>
          <Pressable onPress={() => goNext([])} hitSlop={8}>
            <Text style={styles.addLater}>Add later</Text>
          </Pressable>
        </View>

        <View style={styles.searchWrap}>
          <Ionicons name="search" size={18} color="#717182" style={styles.searchIcon} />
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search for a watch..."
            placeholderTextColor="#21212180"
            style={styles.search}
          />
        </View>

        {loading ? (
          <ActivityIndicator style={styles.loader} color="#ba9156" />
        ) : error ? (
          <Text style={styles.err}>{error}</Text>
        ) : filtered.length === 0 ? (
          <Text style={styles.empty}>No watches match your search</Text>
        ) : (
          <View style={styles.grid}>
            {filtered.map((w) => {
              const on = selectedIds.includes(w._id);
              return (
                <Pressable
                  key={w._id}
                  onPress={() => toggle(w._id)}
                  style={[styles.cell, on && styles.cellOn]}
                >
                  <Image source={{ uri: thumb(w) }} style={styles.watchImg} resizeMode="contain" />
                  <Text style={styles.watchName} numberOfLines={2}>
                    {w.name}
                  </Text>
                  <Text style={styles.brandName} numberOfLines={1}>
                    {w.brandName.toUpperCase()}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          style={({ pressed }) => [styles.continue, pressed && { opacity: 0.92 }]}
          onPress={() => goNext(selectedIds)}
        >
          <Text style={styles.continueTxt}>Continue</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f8f8f8" },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 4,
  },
  backBtn: { width: 40, height: 40, justifyContent: "center" },
  spacer: { width: 40 },
  body: { paddingHorizontal: 20, paddingBottom: 100 },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 12,
    marginBottom: 20,
  },
  titleBlock: { flex: 1, maxWidth: 240 },
  title: {
    fontSize: 30,
    fontWeight: "400",
    color: "#201e1e",
    lineHeight: 32,
  },
  sub: { marginTop: 12, fontSize: 14, color: "#717182", lineHeight: 21 },
  addLater: { fontSize: 14, fontWeight: "500", color: "#ba9156", marginTop: 4 },
  searchWrap: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#1717170d",
    paddingLeft: 14,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },
  searchIcon: { marginRight: 6 },
  search: { flex: 1, height: 47, fontSize: 14, color: "#212121" },
  loader: { marginTop: 32 },
  err: { color: "#c62828", marginTop: 16 },
  empty: { color: "#717182", marginTop: 16 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 10, justifyContent: "flex-start" },
  cell: {
    width: "30%",
    padding: 8,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: "transparent",
    alignItems: "center",
  },
  cellOn: { borderColor: "#ba9156", backgroundColor: "#fff" },
  watchImg: { width: "100%", height: 100 },
  watchName: {
    marginTop: 8,
    fontSize: 11,
    fontWeight: "500",
    color: "#282931",
    textAlign: "center",
  },
  brandName: {
    marginTop: 2,
    fontSize: 9,
    color: "#717182",
    letterSpacing: 0.9,
    textAlign: "center",
  },
  footer: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 20,
    paddingBottom: 24,
    paddingTop: 12,
    backgroundColor: "#f8f8f8",
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#e0e0e0",
  },
  continue: {
    height: 52,
    borderRadius: 50,
    backgroundColor: "#ba9156",
    alignItems: "center",
    justifyContent: "center",
  },
  continueTxt: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
