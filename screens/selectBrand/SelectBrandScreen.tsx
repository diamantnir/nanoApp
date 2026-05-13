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
import type { RootStackParamList } from "../../navigation/types";

type Brand = { _id: string; name: string; imageUrl: string };

type Props = NativeStackScreenProps<RootStackParamList, "SelectBrand">;

export function SelectBrandScreen({ navigation }: Props) {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        setLoading(true);
        const res = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.BRANDS.LIST));
        const data = await res.json();
        if (cancelled) return;
        if (data.success) setBrands(data.data);
        else setError("Failed to fetch brands");
      } catch {
        if (!cancelled) setError("Failed to connect to server");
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
    if (!q) return brands;
    return brands.filter((b) => b.name.toLowerCase().includes(q));
  }, [brands, search]);

  const toggle = (id: string) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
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
      <View style={styles.divider} />
      <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>
          Select The Brand You{"\n"}Want To Renew
        </Text>
        <View style={styles.searchWrap}>
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search for a brand..."
            placeholderTextColor="#999"
            style={styles.search}
          />
        </View>
        <View style={styles.dividerThin} />
        {loading ? (
          <ActivityIndicator style={{ marginTop: 24 }} />
        ) : error ? (
          <Text style={styles.err}>{error}</Text>
        ) : filtered.length === 0 ? (
          <Text style={styles.empty}>No brands found</Text>
        ) : (
          <View style={styles.grid}>
            {filtered.map((b) => (
              <Pressable
                key={b._id}
                onPress={() => toggle(b._id)}
                style={[styles.cell, selected.includes(b._id) && styles.cellOn]}
              >
                <Image source={{ uri: b.imageUrl }} style={styles.brandImg} resizeMode="contain" />
              </Pressable>
            ))}
          </View>
        )}
      </ScrollView>
      <View style={styles.footer}>
        <Pressable
          style={styles.continue}
          onPress={() =>
            navigation.navigate("SelectWatch", { selectedBrandIds: selected.length ? selected : [] })
          }
        >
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
  backTxt: { fontSize: 28, color: "#282931", lineHeight: 32 },
  logo: { width: 186, height: 30 },
  divider: { height: StyleSheet.hairlineWidth, backgroundColor: "#ddd", marginTop: 8 },
  body: { padding: 24, paddingBottom: 100 },
  title: { fontSize: 20, lineHeight: 26, fontWeight: "600", color: "#282931", marginBottom: 24 },
  searchWrap: {
    backgroundColor: "#fff",
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  search: { paddingHorizontal: 16, paddingVertical: 12, fontSize: 15 },
  dividerThin: { height: StyleSheet.hairlineWidth, backgroundColor: "#e0e0e0", marginVertical: 12 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  cell: {
    width: "31%",
    aspectRatio: 1,
    maxHeight: 88,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#f1f1f5",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  cellOn: { borderColor: "#282931", borderWidth: 2 },
  brandImg: { width: 48, height: 48 },
  err: { color: "#c62828", textAlign: "center", marginTop: 16 },
  empty: { color: "#3e3e3e", textAlign: "center", marginTop: 16 },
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
  continue: {
    backgroundColor: "#ece9e9",
    borderRadius: 50,
    paddingVertical: 14,
    alignItems: "center",
  },
  continueTxt: { fontSize: 16, fontWeight: "600", color: "#282931" },
});
