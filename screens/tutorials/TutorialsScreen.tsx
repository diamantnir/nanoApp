import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { LoadingPassImage } from "../../components/LoadingPassImage";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Path, Rect } from "react-native-svg";
import { AppHeader } from "../../components/AppHeader";
import { BottomNavBar } from "../../components/BottomNavBar";
import { CollectionSearchField } from "../../components/CollectionSearchField";
import {
  RemoveWatchPopupModal,
  type RemoveWatchPopupTarget,
} from "../../components/RemoveWatchPopupModal";
import { WatchDetailModal } from "../../components/WatchDetailModal";
import { webAsset } from "../../constants/webOrigin";
import { API_CONFIG, buildApiUrl } from "../../lib/userApi";
import * as session from "../../lib/session";
import type { RootStackParamList, TutorialWatchParams } from "../../navigation/types";
import { Fonts } from "../../constants/typography";

type Props = NativeStackScreenProps<RootStackParamList, "Tutorials">;

type RowWatch = TutorialWatchParams & { _id: string; value?: number };

export function TutorialsScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const [watches, setWatches] = useState<RowWatch[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [pick, setPick] = useState<RowWatch | null>(null);
  const [saving, setSaving] = useState(false);
  const [removeTarget, setRemoveTarget] = useState<RemoveWatchPopupTarget | null>(null);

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
          value: Number(w.value ?? 0),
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

  const saveYear = async (watchId: string, year: number) => {
    const uid = await session.getUserId();
    if (!uid) return;
    setSaving(true);
    try {
      await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.USER_WATCHES.UPDATE_YEAR), {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: uid, watchId, year }),
      });
      setWatches((prev) => prev.map((x) => (x._id === watchId ? { ...x, year } : x)));
      setPick((p) => (p && p._id === watchId ? { ...p, year } : p));
    } finally {
      setSaving(false);
    }
  };

  const openRemovePopup = (w: RowWatch) => {
    setRemoveTarget({
      id: w._id,
      name: w.name,
      image: thumb(w),
    });
  };

  const confirmRemove = async () => {
    if (!removeTarget) return;
    const { id } = removeTarget;
    setRemoveTarget(null);
    const uid = await session.getUserId();
    if (!uid) return;
    try {
      const headers = await session.authHeaders();
      await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.USER_WATCHES.REMOVE), {
        method: "POST",
        headers,
        body: JSON.stringify({ userId: uid, watchId: id }),
      });
    } catch {
      /* ignore */
    }
    setWatches((prev) => prev.filter((x) => x._id !== id));
    setPick((p) => (p && p._id === id ? null : p));
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <AppHeader />
      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.title}>My Watch Collection</Text>
        <CollectionSearchField
          value={q}
          onChangeText={setQ}
          style={styles.searchField}
        />
        {loading ? (
          <LoadingPassImage size="card" style={{ marginTop: 24 }} />
        ) : err ? (
          <Text style={styles.err}>{err}</Text>
        ) : (
          <View style={styles.grid}>
            {filtered.map((w) => (
              <Pressable key={w._id} style={styles.cell} onPress={() => setPick(w)}>
                <View style={styles.imgWrap}>
                  <Image source={{ uri: thumb(w) }} style={styles.img} resizeMode="contain" />
                  <Pressable
                    style={styles.removeBtn}
                    onPress={(e) => {
                      e.stopPropagation?.();
                      openRemovePopup(w);
                    }}
                    hitSlop={8}
                    accessibilityLabel={`Remove ${w.name}`}
                    accessibilityRole="button"
                  >
                    <Svg width={20} height={20} viewBox="0 0 20 20" fill="none">
                      <Path
                        d="M2.79406 7.45869C3.33698 5.14417 5.14417 3.33698 7.45869 2.79406C9.13021 2.40198 10.8698 2.40198 12.5413 2.79406C14.8558 3.33698 16.663 5.14417 17.2059 7.4587C17.598 9.13021 17.598 10.8698 17.2059 12.5413C16.663 14.8558 14.8558 16.663 12.5413 17.2059C10.8698 17.598 9.13021 17.598 7.4587 17.2059C5.14418 16.663 3.33698 14.8558 2.79406 12.5413C2.40198 10.8698 2.40198 9.13021 2.79406 7.45869Z"
                        stroke="#C9C9C9"
                        strokeWidth={1}
                      />
                      <Path
                        d="M12.5343 8L8 12.54M12.5343 12.54L8 8"
                        stroke="#C9C9C9"
                        strokeWidth={1}
                        strokeLinecap="round"
                      />
                    </Svg>
                  </Pressable>
                </View>
                <Text numberOfLines={2} style={styles.cellName}>{w.name}</Text>
              </Pressable>
            ))}
          </View>
        )}
      </ScrollView>
      <BottomNavBar active="watches" />

      <Pressable
        style={[styles.fab, { bottom: Math.max(insets.bottom, 4) + 76 }]}
        onPress={() => navigation.navigate("SelectBrand")}
        accessibilityRole="button"
        accessibilityLabel="Add watch"
      >
        <Svg width={40} height={40} viewBox="0 0 40 40" fill="none">
          <Rect width={40} height={40} rx={20} fill="#023F3C" />
          <Path
            d="M20 13V27M27 20L13 20"
            stroke="#FFF"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      </Pressable>

      <WatchDetailModal
        visible={!!pick}
        watch={
          pick
            ? {
                _id: pick._id,
                name: pick.name,
                brand: pick.brandId?.name,
                image: pick.images?.[0] ?? pick.imageLinks?.[0],
                features: pick.features,
                video: pick.video,
                year: pick.year,
                model: pick.model,
                value: pick.value,
              }
            : null
        }
        onClose={() => setPick(null)}
        onSaveYear={saveYear}
        onWatchTutorial={(w) => {
          setPick(null);
          if (w._id) {
            const p = watches.find((x) => x._id === w._id) ?? pick;
            if (p)
              navigation.navigate("Tutorial", {
                selectedWatch: p,
                videoUrl: p.video,
                watchName: p.name,
                brandName: p.brandId?.name,
              });
          }
        }}
      />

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
  safe: { flex: 1, backgroundColor: "#fcfcfc" },
  body: { padding: 20, paddingBottom: 120 },
  title: { textAlign: "center", fontSize: 28, fontFamily: Fonts.titleSemiBold, color: "#023F3C", marginBottom: 16 },
  searchField: { marginBottom: 16 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 12, justifyContent: "space-between" },
  cell: { width: "47%", alignItems: "center", marginBottom: 12 },
  imgWrap: { width: "100%", position: "relative" },
  img: { width: "100%", height: 120, backgroundColor: "#f6f6f6", borderRadius: 8 },
  removeBtn: {
    position: "absolute",
    top: 6,
    right: 6,
    zIndex: 10,
    width: 20,
    height: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  cellName: { fontSize: 12, textAlign: "center", marginTop: 6, color: "#282931" },
  err: { color: "#c62828", textAlign: "center" },
  fab: {
    position: "absolute",
    right: 20,
    width: 40,
    height: 40,
    zIndex: 20,
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.18,
    shadowRadius: 6,
  },
});
