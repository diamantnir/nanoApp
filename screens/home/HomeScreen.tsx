import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useCallback, useEffect, useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect } from "@react-navigation/native";
import { AppHeader } from "../../components/AppHeader";
import { BottomNavBar } from "../../components/BottomNavBar";
import { MarketingPopupModal } from "../../components/MarketingPopupModal";
import { images } from "../../constants/images";
import { usePopup } from "../../hooks/usePopup";
import { API_CONFIG, buildApiUrl } from "../../lib/userApi";
import * as session from "../../lib/session";
import type { RootStackParamList } from "../../navigation/types";
import { GroupSubsection } from "./sections/GroupSubsection";
import { ContainerSubsection } from "./sections/ContainerSubsection";
import { ContainerWrapperSubsection } from "./sections/ContainerWrapperSubsection";
import { DivWrapperSubsection } from "./sections/DivWrapperSubsection";
import { DivSubsection } from "./sections/DivSubsection";
import { FrameWrapperSubsection } from "./sections/FrameWrapperSubsection";
import type { HomeWatchCard } from "./sections/GroupSubsection";

// eslint-disable-next-line @typescript-eslint/no-require-imports
const heroWatchPhoto = require("../../assets/hero-watch-home.png");

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

export function HomeScreen({ navigation }: Props) {
  const [userId, setUserId] = useState<string | undefined>();
  const [welcome, setWelcome] = useState("Name");
  const [homeWatches, setHomeWatches] = useState<HomeWatchCard[]>([]);
  const [watchesLoading, setWatchesLoading] = useState(false);
  const { popup, showPopup, closePopup, checkUserPopup, isLoading } = usePopup(userId);

  const refreshUser = useCallback(async () => {
    const id = await session.getUserId();
    if (!id) {
      navigation.replace("Onboarding");
      return;
    }
    setUserId(id);
    const d = await session.getUserDataJson();
    if (d?.name) setWelcome(d.name);
    else if (d?.firstName) setWelcome(d.firstName);
  }, [navigation]);

  useFocusEffect(
    useCallback(() => {
      void refreshUser();
    }, [refreshUser]),
  );

  useEffect(() => {
    if (userId) void checkUserPopup();
  }, [userId, checkUserPopup]);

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
            meta: brand?.name ? `${brand.name} · Collection` : "Collection",
            image: thumb,
          };
        });
        setHomeWatches(cards);
      } catch {
        if (!cancelled) setHomeWatches([]);
      } finally {
        if (!cancelled) setWatchesLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [userId]);

  return (
    <SafeAreaView style={styles.root} edges={["top", "left", "right"]}>
      <AppHeader />
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        bounces
      >
        <View style={styles.center}>
          <View style={styles.cardShell}>
            <View style={styles.body}>
              <Text style={styles.welcome}>
                <Text style={styles.welcomeLo}>Welcome </Text>
                <Text style={styles.welcomeHi}>{welcome}</Text>
              </Text>
              <View style={styles.heroBlock}>
                <GroupSubsection
                  navigation={navigation}
                  watches={homeWatches}
                  watchesLoading={watchesLoading}
                />
                <View style={styles.heroWatch} pointerEvents="none">
                  <Image source={heroWatchPhoto} style={styles.heroWatchImg} resizeMode="contain" />
                </View>
              </View>
              <FrameWrapperSubsection />
              <View style={styles.gap5}>
                <ContainerSubsection />
                <ContainerWrapperSubsection />
                <DivWrapperSubsection />
                <DivSubsection />
              </View>
              <View style={styles.navLinks}>
                <Pressable onPress={() => navigation.navigate("MapDark")} style={styles.linkRow}>
                  <Text style={styles.linkText}>Travel map (dark)</Text>
                </Pressable>
                <Pressable onPress={() => navigation.navigate("MapLight")} style={styles.linkRow}>
                  <Text style={styles.linkText}>Travel map (light)</Text>
                </Pressable>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
      <BottomNavBar active="home" />
      <MarketingPopupModal visible={showPopup && !!popup} popup={popup} onClose={closePopup} />
      {isLoading ? (
        <View style={styles.loadingOverlay}>
          <Text style={styles.loadingTxt}>Loading…</Text>
        </View>
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#fcfcfc" },
  scroll: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 120 },
  center: { width: "100%", maxWidth: 393, alignSelf: "center" },
  cardShell: {
    width: "100%",
    overflow: "visible",
    borderRadius: 28,
    backgroundColor: "#fcfcfc",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.06,
    shadowRadius: 30,
    elevation: 4,
  },
  body: { paddingHorizontal: 0, paddingTop: 12, paddingBottom: 24, gap: 20 },
  welcome: { fontSize: 18, lineHeight: 24, color: "#3e3e3e", paddingHorizontal: 24 },
  welcomeLo: { fontWeight: "400" },
  welcomeHi: { fontWeight: "600" },
  heroBlock: { position: "relative" },
  heroWatch: {
    position: "absolute",
    right: 0,
    top: -20,
    zIndex: 10,
    borderRadius: 15,
    backgroundColor: "transparent",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 24,
    elevation: 10,
  },
  heroWatchImg: {
    width: 130,
    height: 222,
    borderRadius: 15,
    backgroundColor: "transparent",
  },
  gap5: { gap: 20, paddingHorizontal: 24, width: "100%" },
  navLinks: { paddingHorizontal: 24, paddingTop: 8, gap: 8 },
  linkRow: { paddingVertical: 8 },
  linkText: { fontSize: 14, color: "#023f3c", textDecorationLine: "underline" },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  loadingTxt: { color: "#fff", fontWeight: "600" },
});
