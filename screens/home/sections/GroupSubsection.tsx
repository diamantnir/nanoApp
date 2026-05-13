import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { LinearGradient } from "expo-linear-gradient";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { images } from "../../../constants/images";
import { RemoteIcon } from "../../../components/RemoteIcon";
import type { RootStackParamList } from "../../../navigation/types";

export type HomeWatchCard = {
  _id: string;
  name: string;
  meta: string;
  image: string;
};

const alertItems = [
  {
    title: "System Active",
    description: "Your security system is now active and monitoring",
    time: "2m ago",
    icon: images.iconProtection,
    border: "#023f3c",
    iconWrap: "#023f3c",
  },
  {
    title: "Risk Zone Nearby",
    description: "Medium risk zone detected",
    time: "15m ago",
    icon: images.iconAlert,
    border: "#c79a4d",
    iconWrap: "#c79a4d",
  },
];

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, keyof RootStackParamList>;
  watches: HomeWatchCard[];
  watchesLoading: boolean;
};

const WATCH_TILE_WIDTH = 120;

export function GroupSubsection({ navigation, watches, watchesLoading }: Props) {
  const { width } = useWindowDimensions();

  return (
    <View style={styles.outer}>
      <View style={styles.maxInner}>
        <View style={styles.heroCard}>
          <LinearGradient
            colors={["#0f4a44", "#1a2e2b"]}
            style={StyleSheet.absoluteFill}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          />
          <LinearGradient
            colors={["rgba(0,0,0,0.1)", "rgba(0,0,0,0.55)"]}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.heroContent}>
            <View style={styles.heroTextBlock}>
              <Text style={styles.heroTitle}>Preserve Your{"\n"}Watch Collection</Text>
              <Text style={styles.heroBody}>
                A premium protection system designed to secure your watch and preserve its value.
              </Text>
            </View>
            <Pressable
              style={({ pressed }) => [styles.cta, pressed && { opacity: 0.9 }]}
              onPress={() => navigation.navigate("Protect")}
            >
              <RemoteIcon uri={images.iconProtection} width={20} height={20} />
              <Text style={styles.ctaText}>Activate Protection</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.collectionSection}>
          <View style={styles.collectionHeader}>
            <Text style={styles.collectionTitle}>My Watch Collection</Text>
            <Pressable onPress={() => navigation.navigate("Tutorials")} hitSlop={8}>
              <Text style={styles.seeAll}>See all</Text>
            </Pressable>
          </View>
          {watchesLoading ? (
            <ActivityIndicator style={{ marginVertical: 16 }} color="#023f3c" />
          ) : (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              nestedScrollEnabled
              style={styles.collectionScroll}
              contentContainerStyle={styles.collectionScrollContent}
            >
              {watches.map((item) => (
                <Pressable
                  key={item._id}
                  style={[styles.watchCard, { width: WATCH_TILE_WIDTH }]}
                  onPress={() => navigation.navigate("Tutorials")}
                >
                  <RemoteIcon uri={item.image} width={80} height={78} style={styles.watchImg} />
                  <Text style={styles.watchTitle} numberOfLines={2}>
                    {item.name}
                  </Text>
                  <Text style={styles.watchMeta} numberOfLines={1}>
                    {item.meta}
                  </Text>
                </Pressable>
              ))}
              <Pressable
                style={styles.addCard}
                onPress={() => navigation.navigate("SelectBrand")}
              >
                <Text style={styles.addPlus}>+</Text>
                <Text style={styles.addLabel}>Add New</Text>
              </Pressable>
            </ScrollView>
          )}
        </View>

        <View style={styles.feedHeaderRow}>
          <RemoteIcon uri={images.iconAlert} width={20} height={20} />
          <Text style={styles.collectionTitle}>Watch Alerts Feed</Text>
        </View>
        {alertItems.map((alert, index) => (
          <View
            key={`a-${index}`}
            style={[
              styles.alertCard,
              {
                width: Math.min(320, Math.min(width, 400) - 32),
                borderLeftColor: alert.border,
              },
            ]}
          >
            <View style={styles.alertRow}>
              <View style={[styles.alertIcon, { backgroundColor: alert.iconWrap }]}>
                <RemoteIcon uri={alert.icon} width={20} height={20} />
              </View>
              <View style={styles.alertBody}>
                <View style={styles.alertTop}>
                  <Text style={styles.alertTitle}>{alert.title}</Text>
                  <Text style={styles.alertTime}>{alert.time}</Text>
                </View>
                <Text style={styles.alertDesc} numberOfLines={2}>
                  {alert.description}
                </Text>
              </View>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: { width: "100%", paddingHorizontal: 16, paddingBottom: 24 },
  maxInner: { maxWidth: 360, width: "100%", alignSelf: "center", gap: 20 },
  heroCard: { minHeight: 240, borderRadius: 18, overflow: "hidden" },
  heroContent: { flex: 1, minHeight: 240, padding: 20, justifyContent: "space-between" },
  heroTextBlock: { maxWidth: 220, gap: 12 },
  heroTitle: {
    fontSize: 28,
    lineHeight: 33,
    fontWeight: "500",
    color: "#fff",
  },
  heroBody: { fontSize: 14, lineHeight: 19, color: "#fff", fontWeight: "500" },
  cta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    alignSelf: "flex-start",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#e6e6e6",
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  ctaText: { fontSize: 14, fontWeight: "500", color: "#1c1c1c" },
  collectionSection: { gap: 16 },
  collectionHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  collectionTitle: { fontSize: 20, lineHeight: 30, fontWeight: "500", color: "#023f3c" },
  seeAll: { fontSize: 14, fontWeight: "500", color: "#023f3c", textDecorationLine: "underline" },
  collectionScroll: { marginHorizontal: -4 },
  collectionScrollContent: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  watchCard: {
    borderRadius: 16,
    backgroundColor: "transparent",
    padding: 12,
    alignItems: "center",
  },
  watchImg: { width: 80, height: 78, marginBottom: 8 },
  watchTitle: { fontSize: 14, fontWeight: "500", color: "#023f3c", textAlign: "center" },
  watchMeta: { fontSize: 12, lineHeight: 18, color: "#7a7686", textAlign: "center" },
  addCard: {
    width: 120,
    height: 123,
    borderRadius: 15,
    backgroundColor: "transparent",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  addPlus: { fontSize: 52, lineHeight: 56, color: "#c79a4d" },
  addLabel: { fontSize: 14, fontWeight: "500", color: "#c79a4d" },
  feedHeaderRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  alertCard: {
    flexDirection: "column",
    alignItems: "flex-start",
    minHeight: 96,
    paddingTop: 16,
    paddingRight: 16,
    paddingBottom: 0,
    paddingLeft: 20,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 16,
    borderBottomRightRadius: 16,
    borderBottomLeftRadius: 0,
    borderLeftWidth: 4,
    alignSelf: "center",
  },
  alertRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    width: "100%",
  },
  alertIcon: {
    width: 40,
    height: 40,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  alertBody: {
    flex: 1,
    minWidth: 0,
    flexDirection: "column",
    alignItems: "flex-start",
  },
  alertTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", width: "100%", gap: 8 },
  alertTitle: { flex: 1, fontSize: 16, lineHeight: 24, fontWeight: "500", color: "#27212e" },
  alertTime: { fontSize: 14, color: "#7a7686", flexShrink: 0 },
  alertDesc: {
    fontSize: 14,
    lineHeight: 20,
    color: "#7a7686",
    marginTop: 4,
    width: "100%",
  },
});
