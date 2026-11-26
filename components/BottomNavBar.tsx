import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { RemoteIcon } from "./RemoteIcon";
import { NavMenuIcon } from "./NavMenuIcon";
import { NAV_ICONS } from "../constants/navIcons";
import { getTravelMode, mapScreenForTravelMode } from "../lib/travelMode";
import type { RootStackParamList } from "../navigation/types";
import { Fonts } from "../constants/typography";

export type BottomTabKey = "home" | "value" | "map" | "watches" | "profile";

type Nav = NativeStackNavigationProp<RootStackParamList>;
type Props = { active?: BottomTabKey };

const routes: Record<BottomTabKey, keyof RootStackParamList> = {
  home:    "Home",
  value:   "Value",
  map:     "MapDark",
  watches: "Tutorials",
  profile: "Profile",
};

const ICONS = NAV_ICONS;

const LABEL_INACTIVE      = "#737373";
const LABEL_ACTIVE        = "#023f3c";
const LABEL_ACTIVE_DARK   = "#BA9156";

export function BottomNavBar({ active, dark }: Props & { dark?: boolean }) {
  const navigation = useNavigation<Nav>();
  const insets     = useSafeAreaInsets();

  const go = (key: BottomTabKey) => {
    if (key === "map") {
      void getTravelMode().then((on) => navigation.navigate(mapScreenForTravelMode(on)));
      return;
    }
    navigation.navigate(routes[key] as never);
  };

  return (
    /* Full-width: position absolute, left:0 right:0 bottom:0, NO side padding */
    <View style={styles.root}>

      {/* Card: rounded top-24, border-top only, shadow */}
      <View style={[styles.card, dark && styles.cardDark]}>
        <View style={[styles.nav, { paddingBottom: Math.max(insets.bottom, 4) }]}>

          {/* Home */}
          <Pressable style={styles.item} onPress={() => go("home")}>
            <RemoteIcon uri={ICONS.home} width={22} height={22} color={dark ? "#fff" : undefined} />
            <Text style={[styles.label, dark && styles.labelDark, active === "home" && (dark ? styles.labelActiveDark : styles.labelActive)]}>
              Home
            </Text>
          </Pressable>

          {/* Value */}
          <Pressable style={styles.item} onPress={() => go("value")}>
            <RemoteIcon uri={ICONS.value} width={22} height={22} color={dark ? "#fff" : undefined} />
            <Text style={[styles.label, dark && styles.labelDark, active === "value" && (dark ? styles.labelActiveDark : styles.labelActive)]}>
              Value
            </Text>
          </Pressable>

          {/* ── Live Map — lifted 55×55 circle ── */}
          <Pressable style={styles.centerItem} onPress={() => go("map")} accessibilityLabel="Live Map">
            <View style={styles.centerCircle}>
              <NavMenuIcon tab="map" size={27} />
            </View>
            <Text style={[styles.label, dark && styles.labelDark, active === "map" && (dark ? styles.labelActiveDark : styles.labelActive)]}>
              Live Map
            </Text>
          </Pressable>

          {/* Watches */}
          <Pressable style={styles.item} onPress={() => go("watches")}>
            <RemoteIcon uri={ICONS.watches} width={22} height={22} color={dark ? "#fff" : undefined} />
            <Text style={[styles.label, dark && styles.labelDark, active === "watches" && (dark ? styles.labelActiveDark : styles.labelActive)]}>
              Watches
            </Text>
          </Pressable>

          {/* Profile */}
          <Pressable style={styles.item} onPress={() => go("profile")}>
            <RemoteIcon uri={ICONS.profile} width={22} height={22} color={dark ? "#fff" : undefined} />
            <Text style={[styles.label, dark && styles.labelDark, active === "profile" && (dark ? styles.labelActiveDark : styles.labelActive)]}>
              Profile
            </Text>
          </Pressable>

        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  /* ── Outer shell — full width, glued to bottom ── */
  root: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    // no horizontal padding — card must touch left & right edges
  },

  /* ── Card — width: 392px, height: ~88px, rounded top, border-top only ── */
  card: {
    backgroundColor: "#ffffff",
    borderTopLeftRadius:  24,
    borderTopRightRadius: 24,
    borderTopWidth: 1.194,
    borderColor: "#ECE9E3",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.05,
    shadowRadius: 25,
    elevation: 10,
  },
  cardDark: {
    backgroundColor: "#1c1c1c",
    borderColor: "#333",
    shadowOpacity: 0.3,
  },

  /* ── Nav row — aligns items to bottom, spreads evenly ── */
  nav: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 8,
    minHeight: 87.984 - 1.194,
    overflow: "visible",
  },

  /* ── Regular tab item: 55.983 × 42.481, col, centered, gap 4 ── */
  item: {
    width: 56,
    height: 42,
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: 4,
  },

  /* ── Center item column ── */
  centerItem: {
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 4,
    // The 55px circle pops above the bar
    paddingBottom: 0,
  },

  /* ── 55×55 cream circle: lifted so it pops above the bar ── */
  centerCircle: {
    width: 55,
    height: 55,
    borderRadius: 9999,
    backgroundColor: "#F3EFE9",
    borderWidth: 1.313,
    borderColor: "#F3EFE9",
    alignItems: "center",
    justifyContent: "center",
    marginTop: -24,
    shadowColor: "#F3EFE9",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.30,
    shadowRadius: 33,
    elevation: 6,
  },
  centerCircleDark: {
    backgroundColor: "#2a2a2a",
    borderColor: "#444",
    shadowColor: "#000",
  },

  /* ── Text ── */
  label: {
    fontSize: 11,
    color: LABEL_INACTIVE,
    lineHeight: 16.5,
    textAlign: "center",
  },
  labelDark: {
    color: "#888",
  },
  labelActive: {
    color: LABEL_ACTIVE,
    fontFamily: Fonts.bodyMedium,
  },
  labelActiveDark: {
    color: LABEL_ACTIVE_DARK,
    fontFamily: Fonts.bodyMedium,
  },
});
