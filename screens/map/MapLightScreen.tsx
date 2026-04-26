import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useEffect, useState } from "react";
import { Image, Pressable, StyleSheet, Switch, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { getGeocodeReverse } from "../../api/mapboxClient";
import { LondonMapboxMap } from "../../components/LondonMapboxMap";
import { RemoteIcon } from "../../components/RemoteIcon";
import { images } from "../../constants/images";
import { LIGHT_MAP_MARKERS } from "../../constants/londonMapMarkers";
import type { RootStackParamList } from "../../navigation/types";

type Props = NativeStackScreenProps<RootStackParamList, "MapLight">;

const bottomNav: {
  id: string;
  label: string;
  icon: string;
  active: boolean;
  w: number;
  h: number;
}[] = [
  { id: "home", label: "Home", icon: images.navIconHome4, active: false, w: 24, h: 24 },
  { id: "value", label: "Value", icon: images.container5, active: false, w: 23, h: 23 },
  { id: "travel", label: "", icon: images.travelNav, active: true, w: 81, h: 105 },
  { id: "watchs", label: "Watchs", icon: images.icon6, active: false, w: 23, h: 22 },
  { id: "profile", label: "Profile", icon: images.icon2, active: false, w: 23, h: 23 },
];

const SAMPLE_LON = -0.1276;
const SAMPLE_LAT = 51.5074;

export function MapLightScreen({ navigation }: Props) {
  const [travelOn, setTravelOn] = useState(false);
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
      <View style={styles.body}>
        <View style={styles.header}>
          <View style={styles.headerMain}>
            <Pressable
              onPress={() => navigation.navigate("Home")}
              style={({ pressed }) => (pressed ? { opacity: 0.7 } : undefined)}
            >
              <RemoteIcon uri={images.menu} width={24} height={24} />
            </Pressable>
            <Image
              source={{ uri: images.logoMapLight }}
              style={{ width: 164, height: 26 }}
              resizeMode="contain"
            />
            <Image source={{ uri: images.avatar }} style={styles.smAvatar} resizeMode="cover" />
          </View>
          <View style={styles.hairline} />
          <View style={styles.apiStrip}>
            <Text
              style={apiErr ? styles.apiErrText : styles.apiOkText}
              numberOfLines={1}
            >
              {apiErr || mapAreaLabel || "Connecting to map API…"}
            </Text>
          </View>
        </View>

        <View style={styles.mapBlock}>
          <LondonMapboxMap
            variant="light"
            markers={LIGHT_MAP_MARKERS}
            zoomLevel={12.2}
            showUserMarker
          />
          <View pointerEvents="box-none" style={StyleSheet.absoluteFill}>
            <View style={styles.travelBar}>
              <View style={styles.travelRow}>
                <RemoteIcon uri={images.container4} width={34} height={33} />
                <View style={styles.tTextWrap}>
                  <Text style={styles.tTitle}>
                    Travel Mode {travelOn ? "On" : "Off"}
                  </Text>
                </View>
                <Switch
                  value={travelOn}
                  onValueChange={setTravelOn}
                  trackColor={{ false: "#e5e5ea", true: "#ba9156" }}
                  thumbColor="#f5f6fa"
                />
              </View>
            </View>
            <Image
              source={{ uri: images.group3365Alt }}
              style={styles.actionLeft}
              resizeMode="contain"
            />
            <View style={styles.actionRight}>
              <RemoteIcon uri={images.linkMargin} width={52} height={52} />
            </View>
          </View>
        </View>

        <View style={styles.footer}>
          <View style={styles.navRow}>
            {bottomNav.map((item) => (
              <Pressable
                key={item.id}
                onPress={() => {
                  if (item.id === "home") navigation.navigate("Home");
                  if (item.id === "travel") navigation.navigate("MapDark");
                }}
                style={({ pressed }) => [
                  item.id === "travel" ? styles.navCenter : styles.navItem,
                  pressed && { opacity: 0.7 },
                ]}
              >
                {item.id === "travel" ? (
                  <RemoteIcon
                    uri={item.icon}
                    width={item.w}
                    height={item.h}
                    style={{ marginTop: -24 }}
                  />
                ) : (
                  <>
                    <RemoteIcon uri={item.icon} width={item.w} height={item.h} />
                    <Text style={styles.navTxt}>{item.label}</Text>
                  </>
                )}
              </Pressable>
            ))}
          </View>
          <View style={styles.bottomBar} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#dedede" },
  body: { flex: 1, maxWidth: 375, width: "100%", alignSelf: "center", backgroundColor: "#fff" },
  header: { backgroundColor: "#fcfcfc" },
  headerMain: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 19,
    paddingTop: 16,
    paddingBottom: 0,
  },
  smAvatar: { width: 40, height: 36, borderRadius: 18 },
  hairline: { height: StyleSheet.hairlineWidth, backgroundColor: "#e0e0e0", marginHorizontal: 23, marginTop: 8 },
  apiStrip: { paddingHorizontal: 16, paddingBottom: 6, paddingTop: 4, backgroundColor: "#fcfcfc" },
  apiOkText: { color: "#6b7280", fontSize: 11 },
  apiErrText: { color: "#b91c1c", fontSize: 11 },
  mapBlock: { flex: 1, minHeight: 280, position: "relative" },
  travelBar: {
    position: "absolute",
    top: 14,
    left: "50%",
    marginLeft: -151.5,
    width: 303,
    zIndex: 2,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.9)",
    backgroundColor: "rgba(255,255,255,0.9)",
    paddingLeft: 11,
    paddingRight: 7,
  },
  travelRow: { flexDirection: "row", alignItems: "center", minHeight: 48, gap: 6 },
  tTextWrap: { flex: 1, marginLeft: 8 },
  tTitle: { fontSize: 18, fontWeight: "500", color: "#023f3c" },
  actionLeft: { position: "absolute", left: 13, top: 400, width: 52, height: 134 },
  actionRight: { position: "absolute", right: 10, top: 478, width: 52, height: 52 },
  footer: {
    minHeight: 111,
    borderTopWidth: 1,
    borderColor: "#f5efea",
    backgroundColor: "#fff",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    marginTop: -1,
  },
  navRow: { flexDirection: "row", justifyContent: "space-between", paddingHorizontal: 20, paddingTop: 18 },
  navItem: { alignItems: "center", minWidth: 48, minHeight: 44, gap: 4 },
  navCenter: { alignItems: "center", justifyContent: "flex-start" },
  navTxt: { fontSize: 12, lineHeight: 16.5, color: "#023f3c" },
  bottomBar: {
    position: "absolute",
    bottom: 13,
    left: "50%",
    marginLeft: -67,
    width: 135,
    height: 5,
    borderRadius: 3,
    backgroundColor: "#e6e6e6",
  },
});
