import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useEffect, useState } from "react";
import { Image, Pressable, StyleSheet, Switch, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { getGeocodeReverse } from "../../api/mapboxClient";
import { LondonMapboxMap } from "../../components/LondonMapboxMap";
import { RemoteIcon } from "../../components/RemoteIcon";
import { DARK_MAP_MARKERS } from "../../constants/londonMapMarkers";
import { images } from "../../constants/images";
import type { RootStackParamList } from "../../navigation/types";

type Props = NativeStackScreenProps<RootStackParamList, "MapDark">;

const navLeft = [
  { label: "Home", icon: images.navIconHome3, w: 24, h: 24, active: false as const, big: false as const },
  { label: "Value", icon: images.container5, w: 23, h: 23, active: false, big: false },
  {
    label: "",
    icon: images.container3,
    w: 54,
    h: 70,
    active: true,
    big: true,
  },
  { label: "Watchs", icon: images.icon6, w: 23, h: 22, active: false, big: false },
  { label: "Profile", icon: images.icon2, w: 23, h: 23, active: false, big: false },
];

const SAMPLE_LON = -0.1276;
const SAMPLE_LAT = 51.5074;

export function MapDarkScreen({ navigation }: Props) {
  const [travelOn, setTravelOn] = useState(true);
  const [mapAreaLabel, setMapAreaLabel] = useState<string | null>(null);
  const [apiErr, setApiErr] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const r = await getGeocodeReverse(SAMPLE_LON, SAMPLE_LAT);
        if (cancelled) return;
        if (r.success && r.data?.features?.[0]?.place_name) {
          setMapAreaLabel(r.data.features[0].place_name);
          setApiErr(null);
        } else {
          setApiErr(r.message || "Geocode: no result");
        }
      } catch {
        if (!cancelled) setApiErr("Cannot reach API (localhost:5000)");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <SafeAreaView style={styles.root} edges={["top", "left", "right"]}>
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <Pressable
            onPress={() => navigation.navigate("Home")}
            style={({ pressed }) => (pressed ? { opacity: 0.7 } : undefined)}
            hitSlop={8}
            accessibilityLabel="Back to home"
          >
            <RemoteIcon uri={images.menu} width={24} height={24} />
          </Pressable>
          <Image
            source={{ uri: images.logoMapDark }}
            style={{ width: 164, height: 26 }}
            resizeMode="contain"
          />
          <Image
            source={{ uri: images.avatar }}
            style={styles.headerAvatar}
            resizeMode="cover"
          />
        </View>
        <View style={styles.headerHairline} />
        <View style={styles.apiStrip}>
          <Text
            style={apiErr ? styles.apiErrText : styles.apiOkText}
            numberOfLines={1}
          >
            {apiErr || mapAreaLabel || "Connecting to map API…"}
          </Text>
        </View>
      </View>

      <View style={styles.mapArea}>
        <LondonMapboxMap
          variant="dark"
          markers={DARK_MAP_MARKERS}
          height={590}
          zoomLevel={12.2}
        />
        <View pointerEvents="box-none" style={StyleSheet.absoluteFill}>
          <LinearGradient
            pointerEvents="none"
            colors={["rgba(0,0,0,0)", "rgba(0,0,0,0.2)"]}
            style={StyleSheet.absoluteFill}
          />
        </View>
        <View style={styles.travelPill} pointerEvents="box-none">
          <View style={styles.travelPillCard}>
            <View style={styles.travelRow}>
              <RemoteIcon uri={images.container4} width={34} height={33} />
              <View style={styles.travelTextCol}>
                <Text style={styles.travelTitle}>
                  Travel Mode {travelOn ? "On" : "Off"}
                </Text>
              </View>
              <View style={styles.switchWrap}>
                <Switch
                  value={travelOn}
                  onValueChange={setTravelOn}
                  trackColor={{ false: "#555", true: "#ba9156" }}
                  thumbColor="#f5efea"
                />
              </View>
            </View>
          </View>
        </View>
        <Image
          source={{ uri: images.group3365 }}
          style={styles.fabLeft}
          resizeMode="contain"
        />
        <View style={styles.fabRight}>
          <RemoteIcon uri={images.linkMargin1} width={52} height={52} />
        </View>
      </View>

      <View style={styles.tabBar}>
        <View style={styles.tabRow}>
          {navLeft.map((item, index) => (
            <Pressable
              key={index}
              onPress={() => {
                if (item.label === "Home") navigation.navigate("Home");
                if (item.big) navigation.navigate("MapLight");
              }}
              style={({ pressed }) => [
                item.big ? { paddingTop: 0 } : styles.tabItem,
                pressed && { opacity: 0.7 },
              ]}
            >
              {item.big ? (
                <RemoteIcon uri={item.icon} width={item.w} height={item.h} />
              ) : (
                <>
                  <RemoteIcon uri={item.icon} width={item.w} height={item.h} />
                  <Text style={styles.tabLabel}>{item.label}</Text>
                </>
              )}
            </Pressable>
          ))}
        </View>
        <View style={styles.homeIndicator} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#1c1c1c", minHeight: 727 },
  header: { backgroundColor: "#1c1c1c", zIndex: 30 },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 19,
    paddingTop: 12,
    paddingBottom: 8,
  },
  headerAvatar: { width: 40, height: 40, borderRadius: 20, borderWidth: 1, borderColor: "#fff" },
  headerHairline: { height: StyleSheet.hairlineWidth, backgroundColor: "rgba(255,255,255,0.2)" },
  apiStrip: { paddingHorizontal: 16, paddingBottom: 6, paddingTop: 4 },
  apiOkText: { color: "rgba(255,255,255,0.55)", fontSize: 11 },
  apiErrText: { color: "#ff9e9e", fontSize: 11 },
  mapArea: { height: 590, width: "100%", position: "relative", backgroundColor: "#1c1c1c" },
  travelPill: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    paddingTop: 14,
    alignItems: "center",
    zIndex: 2,
  },
  travelPillCard: {
    width: 303,
    minHeight: 48,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
    backgroundColor: "rgba(2, 63, 60, 0.8)",
    paddingHorizontal: 11,
    paddingVertical: 6,
  },
  travelRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  travelTextCol: { flex: 1, marginLeft: 16, justifyContent: "center" },
  travelTitle: { fontSize: 18, fontWeight: "500", color: "#fff" },
  switchWrap: { transform: [{ scale: 0.9 }] },
  fabLeft: { position: "absolute", bottom: 92, left: 13, width: 52, height: 181, zIndex: 3 },
  fabRight: { position: "absolute", bottom: 91, right: 10, zIndex: 3 },
  tabBar: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 88,
    backgroundColor: "#1c1c1c",
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.15)",
    zIndex: 20,
  },
  tabRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  tabItem: { alignItems: "center", width: 48, paddingTop: 6, gap: 4 },
  tabLabel: { color: "rgba(255,255,255,0.7)", fontSize: 13, lineHeight: 16.5 },
  homeIndicator: {
    position: "absolute",
    left: 100,
    top: 75,
    width: 135,
    height: 5,
    borderRadius: 3,
    backgroundColor: "rgba(255,255,255,0.2)",
  },
});
