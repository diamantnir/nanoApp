import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useMemo, useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { LoadingPassImage } from "../../components/LoadingPassImage";
import { SafeAreaView } from "react-native-safe-area-context";
import { CollectionSearchField } from "../../components/CollectionSearchField";
import {
  RemoveWatchPopupModal,
  type RemoveWatchPopupTarget,
} from "../../components/RemoveWatchPopupModal";
import { webAsset } from "../../constants/webOrigin";
import { API_CONFIG, buildApiUrl } from "../../lib/userApi";
import * as session from "../../lib/session";
import type { RootStackParamList } from "../../navigation/types";
import { Fonts } from "../../constants/typography";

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
  const [ownedIds, setOwnedIds] = useState<string[]>([]);
  const [removedIds, setRemovedIds] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [removeTarget, setRemoveTarget] = useState<RemoveWatchPopupTarget | null>(null);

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

  // Load watches the user already owns
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const uid = await session.getUserId();
      if (!uid) return;
      try {
        const res = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.USER_WATCHES.BY_USER(uid)));
        const data = await res.json();
        if (cancelled) return;
        if (data.success && Array.isArray(data.data)) {
          setOwnedIds(data.data.map((uw: { watchId?: { _id?: string }; _id?: string }) =>
            typeof uw.watchId === "object" ? (uw.watchId?._id ?? "") : (uw.watchId ?? uw._id ?? "")
          ).filter(Boolean));
        }
      } catch {
        /* optional */
      }
    })();
    return () => { cancelled = true; };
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

  const removeOwned = async (watchId: string) => {
    const uid = await session.getUserId();
    if (!uid) return;
    const headers = await session.authHeaders();
    try {
      await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.USER_WATCHES.REMOVE), {
        method: "POST",
        headers,
        body: JSON.stringify({ userId: uid, watchId }),
      });
    } catch {
      /* ignore */
    }
    setOwnedIds((p) => p.filter((id) => id !== watchId));
    setRemovedIds((p) => [...p, watchId]);
  };

  const openRemovePopup = (watch: Watch) => {
    setRemoveTarget({
      id: watch._id,
      name: watch.name,
      image: watchThumb(watch),
    });
  };

  const confirmRemove = async () => {
    if (!removeTarget) return;
    const { id } = removeTarget;
    setRemoveTarget(null);
    if (ownedIds.includes(id)) {
      await removeOwned(id);
    } else if (selectedIds.includes(id)) {
      toggleWatch(id);
    }
  };

  const onContinue = async () => {
    console.log("[SelectWatch] onContinue called, selectedIds:", selectedIds, "removedIds:", removedIds);
    if (selectedIds.length === 0 && removedIds.length === 0) return;

    if (selectedIds.length > 0) await session.setSelectedWatchIds(selectedIds);

    const uid = await session.getUserId();
    const ud = await session.getUserDataJson();
    const token = await session.getAuthToken();
    console.log("[SelectWatch] uid:", uid, "| hasUserData:", !!ud, "| hasToken:", !!token);

    if (uid && ud) {
      const headers = await session.authHeaders();
      console.log("[SelectWatch] headers:", JSON.stringify(headers));
      const url = buildApiUrl(API_CONFIG.ENDPOINTS.USER_WATCHES.ADD);
      console.log("[SelectWatch] POST url:", url);

      await Promise.all(
        selectedIds.map(async (wid) => {
          const body = JSON.stringify({ userId: uid, watchId: wid });
          console.log("[SelectWatch] adding watch:", wid, "body:", body);
          try {
            const r = await fetch(url, { method: "POST", headers, body });
            const json = await r.json().catch(() => ({}));
            console.log("[SelectWatch] response status:", r.status, "body:", JSON.stringify(json));
            if (!r.ok) {
              console.warn("[AddWatch] FAILED", r.status, JSON.stringify(json));
            } else {
              console.log("[AddWatch] SUCCESS for watch:", wid);
            }
          } catch (e) {
            console.warn("[AddWatch] NETWORK ERROR for watch:", wid, e);
          }
        }),
      );

      await session.setSelectedWatchIds([]);
      console.log("[SelectWatch] navigating to Home");
      navigation.navigate("Home");
    } else {
      console.log("[SelectWatch] no session — navigating to Purchase");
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
      <View style={styles.brandSection}>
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
      </View>
      <View style={styles.divider} />
      <Text style={styles.title}>
        Choose Your Watches &{"\n"}Get Tutorial Video:
      </Text>
      <CollectionSearchField
        value={search}
        onChangeText={setSearch}
        style={styles.searchField}
      />
      <ScrollView contentContainerStyle={styles.gridScroll} keyboardShouldPersistTaps="handled">
        {loading ? (
          <LoadingPassImage size="card" style={{ marginTop: 24 }} />
        ) : error ? (
          <Text style={styles.err}>{error}</Text>
        ) : filtered.length === 0 ? (
          <Text style={styles.empty}>No watches for selected brands</Text>
        ) : (
          <View style={styles.grid}>
            {filtered.map((w) => {
              const selected = selectedIds.includes(w._id);
              const owned = ownedIds.includes(w._id);
              return (
                <Pressable
                  key={w._id}
                  onPress={() => !owned && toggleWatch(w._id)}
                  style={[styles.cell, (selected || owned) && styles.cellOn, owned && styles.cellOwned]}
                >
                  {owned ? (
                    <Pressable
                      style={styles.removeBtn}
                      onPress={(e) => {
                        e.stopPropagation?.();
                        openRemovePopup(w);
                      }}
                      hitSlop={8}
                    >
                      <Ionicons name="close" size={12} color="#fff" />
                    </Pressable>
                  ) : selected ? (
                    <Pressable
                      style={styles.removeBtn}
                      onPress={(e) => {
                        e.stopPropagation?.();
                        openRemovePopup(w);
                      }}
                      hitSlop={8}
                    >
                      <Ionicons name="close" size={12} color="#fff" />
                    </Pressable>
                  ) : null}
                  {owned && (
                    <View style={styles.ownedBadge}>
                      <Text style={styles.ownedBadgeTxt}>Owned</Text>
                    </View>
                  )}
                  <Image source={{ uri: watchThumb(w) }} style={styles.watchImg} resizeMode="contain" />
                  <Text style={styles.watchName} numberOfLines={2}>
                    {w.name}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        )}
      </ScrollView>
      <View style={styles.footer}>
        <Pressable
          style={[styles.continue, (selectedIds.length === 0 && removedIds.length === 0) && styles.continueDisabled]}
          onPress={onContinue}
          disabled={selectedIds.length === 0 && removedIds.length === 0}
        >
          <Text
            style={[
              styles.continueTxt,
              selectedIds.length === 0 && removedIds.length === 0 && styles.continueTxtDisabled,
            ]}
          >
            Add Watch
          </Text>
        </Pressable>
      </View>

      <RemoveWatchPopupModal
        visible={removeTarget !== null}
        watch={removeTarget}
        onKeep={() => setRemoveTarget(null)}
        onRemove={() => void confirmRemove()}
      />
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
  brandSection: {
    minHeight: 84,
    marginBottom: 20,
  },
  brandRow: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 8, gap: 10, alignItems: "center" },
  brandChip: { marginRight: 8 },
  brandCircle: { width: 56, height: 56, borderRadius: 28, borderWidth: 1, borderColor: "#ddd" },
  dim: { opacity: 0.25 },
  divider: { height: StyleSheet.hairlineWidth, backgroundColor: "#ddd", marginHorizontal: 16 },
  title: { fontSize: 28, fontFamily: Fonts.titleSemiBold, color: "#023F3C", marginHorizontal: 16, marginTop: 16 },
  searchField: { marginHorizontal: 16, marginTop: 12 },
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
  cellOwned: { borderColor: "#023F3C", opacity: 0.85 },
  ownedBadge: {
    position: "absolute",
    bottom: 24,
    alignSelf: "center",
    backgroundColor: "#023F3C",
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  ownedBadgeTxt: { fontSize: 9, color: "#fff", fontFamily: Fonts.bodyMedium },
  removeBtn: {
    position: "absolute",
    top: 6,
    right: 6,
    zIndex: 10,
    backgroundColor: "#282931",
    borderRadius: 10,
    width: 18,
    height: 18,
    alignItems: "center",
    justifyContent: "center",
  },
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
    alignItems: "center",
  },
  continue: {
    width: 238,
    height: 54,
    paddingVertical: 10,
    paddingHorizontal: 54,
    backgroundColor: "#023F3C",
    borderRadius: 50,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 15,
  },
  continueDisabled: { backgroundColor: "#ece9e9" },
  continueTxt: {
    fontSize: 16,
    fontFamily: Fonts.bodyBold,
    lineHeight: 24,
    letterSpacing: 1,
    color: "#fff",
    textAlign: "center",
  },
  continueTxtDisabled: { color: "#999" },
});
