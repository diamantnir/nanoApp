import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useMemo, useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { LoadingPassImage } from "../../components/LoadingPassImage";
import { SafeAreaView } from "react-native-safe-area-context";
import { CollectionSearchIcon } from "../../components/CollectionSearchField";
import { webAsset } from "../../constants/webOrigin";
import { API_CONFIG, buildApiUrl } from "../../lib/userApi";
import { Fonts } from "../../constants/typography";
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
    navigation.navigate("SignupPurchase");
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <View style={styles.topBar}>
        <Pressable onPress={onBack} hitSlop={12} style={styles.backBtn} accessibilityLabel="Go back">
          <Ionicons name="chevron-back" size={26} color="#201e1e" />
        </Pressable>
        <SignupProgress step={0} />
        <Pressable onPress={() => goNext([])} hitSlop={8} style={styles.skipBtn}>
          <Text style={styles.skipTxt}>Skip</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Add your first watch</Text>
        <Text style={styles.sub}>
          {"We'll personalize protection insights based on your collection"}
        </Text>

        <View style={styles.searchWrap}>
          <CollectionSearchIcon />
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search for a watch..."
            placeholderTextColor="#21212180"
            style={styles.search}
          />
        </View>

        {loading ? (
          <LoadingPassImage size="card" style={styles.loader} />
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
          style={({ pressed }) => [
            styles.continue,
            selectedIds.length === 0 && styles.continueOff,
            pressed && selectedIds.length > 0 && { opacity: 0.92 },
          ]}
          disabled={selectedIds.length === 0}
          onPress={() => goNext(selectedIds)}
        >
          <Text style={styles.continueTxt}>Continue</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f6f6f6" },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 8,
  },
  backBtn: { width: 40, height: 40, justifyContent: "center" },
  skipBtn: { paddingHorizontal: 4 },
  skipTxt: { fontSize: 14, fontFamily: Fonts.bodyMedium, color: "#ba9156" },
  body: { paddingHorizontal: 20, paddingBottom: 110, paddingTop: 12 },
  title: {
    fontSize: 30,
    fontFamily: Fonts.title,
    color: "#201e1e",
    lineHeight: 32,
    marginBottom: 8,
  },
  sub: {
    fontSize: 14,
    color: "#717182",
    lineHeight: 21,
    maxWidth: 286,
    marginBottom: 24,
  },
  searchWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#fbfbfb",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#e8e5e5",
    paddingLeft: 14,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  search: { flex: 1, height: 45, fontSize: 14, color: "#212121" },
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
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 2,
    elevation: 1,
  },
  cellOn: { borderColor: "#ba9156" },
  watchImg: { width: "100%", height: 100 },
  watchName: {
    marginTop: 8,
    fontSize: 11,
    fontFamily: Fonts.bodyMedium,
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
    paddingBottom: 28,
    paddingTop: 12,
    backgroundColor: "#f6f6f6",
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#e0e0e0",
  },
  continue: {
    height: 52,
    borderRadius: 50,
    backgroundColor: "#ba9156",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#ba9156",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 3,
  },
  continueOff: { opacity: 0.45, shadowOpacity: 0, elevation: 0 },
  continueTxt: { color: "#fff", fontSize: 16, fontFamily: Fonts.bodyMedium },
});
