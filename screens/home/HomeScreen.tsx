import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useCallback, useEffect, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect } from "@react-navigation/native";
import { AppHeader } from "../../components/AppHeader";
import { BottomNavBar } from "../../components/BottomNavBar";
import { LoadingPassImage } from "../../components/LoadingPassImage";
import { MarketingPopupModal } from "../../components/MarketingPopupModal";
import { OfferPopupModal } from "../../components/OfferPopupModal";
import { images } from "../../constants/images";
import { Colors } from "../../constants/colors";
import { useOfferPopup } from "../../hooks/useOfferPopup";
import { usePopup } from "../../hooks/usePopup";
import { API_CONFIG, buildApiUrl } from "../../lib/userApi";
import * as session from "../../lib/session";
import type { RootStackParamList } from "../../navigation/types";
import { CollectionValueCard } from "./sections/CollectionValueCard";
import { GroupSubsection } from "./sections/GroupSubsection";
import { HighRiskLocationsSection } from "./sections/HighRiskLocationsSection";
import type { HomeWatchCard } from "./sections/GroupSubsection";

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

export function HomeScreen({ navigation }: Props) {
  const [userId, setUserId] = useState<string | undefined>();
  const [homeWatches, setHomeWatches] = useState<HomeWatchCard[]>([]);
  const [watchesLoading, setWatchesLoading] = useState(false);
  // Incremented on every screen focus so watches always re-fetch when returning from SelectWatch
  const [watchRefreshKey, setWatchRefreshKey] = useState(0);
  const { popup, showPopup, closePopup, checkUserPopup, isLoading } = usePopup(userId);
  const { offer, visible: offerVisible, checkOfferPopup, dismiss, shop } = useOfferPopup(userId);

  const refreshUser = useCallback(async () => {
    const id = await session.getUserId();
    if (!id) {
      navigation.replace("Onboarding");
      return;
    }
    setUserId(id);
  }, [navigation]);

  useFocusEffect(
    useCallback(() => {
      void refreshUser();
      setWatchRefreshKey((k) => k + 1);
    }, [refreshUser]),
  );

  useEffect(() => {
    if (userId) void checkUserPopup();
  }, [userId, checkUserPopup]);

  useEffect(() => {
    if (userId) void checkOfferPopup();
  }, [userId, checkOfferPopup]);

  useEffect(() => {
    if (!userId) return;
    let cancelled = false;
    (async () => {
      setWatchesLoading(true);
      try {
        const res = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.USER_WATCHES.BY_USER(userId)));
        const data = await res.json();
        if (cancelled || !data.success || !Array.isArray(data.data)) return;
        const cards: HomeWatchCard[] = data.data.map((w: Record<string, unknown>) => {
          const imgs = w.images as string[] | undefined;
          const links = w.imageLinks as string[] | undefined;
          const thumb = imgs?.[0] || links?.[0] || images.watchPlaceholder;
          const brand = w.brandId as { name?: string } | undefined;
          return {
            _id: String(w._id),
            name: String(w.name ?? "Watch"),
            brand: brand?.name ?? "",
            image: thumb,
            value: Number(w.value ?? 0),
            features: w.features as string[] | undefined,
            video: w.video as string | undefined,
            year: typeof w.year === "number" ? w.year : undefined,
          };
        });
        if (!cancelled) setHomeWatches(cards);
      } catch {
        if (!cancelled) setHomeWatches([]);
      } finally {
        if (!cancelled) setWatchesLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, watchRefreshKey]);

  return (
    <SafeAreaView style={styles.root} edges={["top", "left", "right"]}>
      <AppHeader />
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        bounces
      >
        <View style={styles.sections}>
          <CollectionValueCard
            totalValue={homeWatches.reduce((s, w) => s + w.value, 0)}
            topWatchImage={
              homeWatches.length > 0
                ? homeWatches.reduce((top, w) => (w.value > top.value ? w : top)).image
                : null
            }
            loading={watchesLoading}
            onPressValue={() => navigation.navigate("Value")}
          />

          <GroupSubsection
            navigation={navigation}
            watches={homeWatches}
            watchesLoading={watchesLoading}
            onWatchRemoved={(watchId) =>
              setHomeWatches((prev) => prev.filter((w) => w._id !== watchId))
            }
          />

          <HighRiskLocationsSection navigation={navigation} />
        </View>
      </ScrollView>

      <BottomNavBar active="home" />
      <MarketingPopupModal
        visible={showPopup && !!popup && !(offerVisible && offer)}
        popup={popup}
        onClose={closePopup}
      />

      {isLoading ? (
        <View style={styles.loadingOverlay}>
          <LoadingPassImage size="page" />
        </View>
      ) : null}
      <OfferPopupModal visible={offerVisible && !!offer} offer={offer} onClose={dismiss} onShop={shop} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.appBackground,
  },
  scroll: {
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 120,
  },
  sections: {
    maxWidth: 393,
    alignSelf: "center",
    width: "100%",
    gap: 24,
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(255,255,255,0.92)",
    alignItems: "center",
    justifyContent: "center",
  },
});
