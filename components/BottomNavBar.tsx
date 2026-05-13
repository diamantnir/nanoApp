import type { ReactNode } from "react";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";
import { RemoteIcon } from "./RemoteIcon";
import { images } from "../constants/images";
import type { RootStackParamList } from "../navigation/types";

export type BottomTabKey = "home" | "value" | "tutorials" | "protect" | "profile";

type Nav = NativeStackNavigationProp<RootStackParamList>;

type Props = { active: BottomTabKey };

const routes: Record<BottomTabKey, keyof RootStackParamList> = {
  home: "Home",
  value: "Value",
  tutorials: "Tutorials",
  protect: "Protect",
  profile: "Profile",
};

const ink = "#282931";
const inkMuted = "#757575";

export function BottomNavBar({ active }: Props) {
  const navigation = useNavigation<Nav>();
  const insets = useSafeAreaInsets();

  const item = (
    key: BottomTabKey,
    label: string,
    icon: ReactNode | ((isActive: boolean) => ReactNode),
    lift?: boolean,
  ) => {
    const isActive = active === key;
    const iconNode = typeof icon === "function" ? icon(isActive) : icon;
    return (
      <Pressable
        key={key}
        style={[styles.item, lift && styles.itemLift]}
        onPress={() => navigation.navigate(routes[key] as never)}
      >
        <View style={[styles.iconSlot, lift && styles.iconSlotLift]}>{iconNode}</View>
        <Text style={[styles.label, isActive && styles.labelActive]}>{label}</Text>
      </Pressable>
    );
  };

  return (
    <View
      style={[
        styles.wrap,
        {
          paddingBottom: Math.max(insets.bottom, 10),
          backgroundColor: "#fcfcfc",
        },
      ]}
    >
      <View style={styles.bar}>
        {item("home", "Home", <RemoteIcon uri={images.navIconHome4} width={24} height={24} />)}
        {item("value", "Value", (isActive) => (
          <Ionicons name="pricetag-outline" size={24} color={isActive ? ink : inkMuted} />
        ))}
        {item(
          "tutorials",
          "Tutorials",
          () => (
            <View style={styles.tutorialBubble}>
              <Ionicons name="book-outline" size={26} color="#fff" />
            </View>
          ),
          true,
        )}
        {item("protect", "Protect", (isActive) => (
          <Ionicons name="shield-checkmark-outline" size={24} color={isActive ? ink : inkMuted} />
        ))}
        {item("profile", "Profile", (isActive) => (
          <Ionicons name="person-outline" size={24} color={isActive ? ink : inkMuted} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#eee",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 12,
  },
  bar: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    backgroundColor: "#fcfcfc",
    paddingHorizontal: 8,
    paddingTop:0,
    paddingBottom: -10,
    minHeight: 56,
  },
  iconSlot: {
    width: 32,
    height: 28,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  iconSlotLift: {
    width: 56,
    height: 56,
    marginTop: -8,
    justifyContent: "center",
  },
  item: { flex: 1, alignItems: "center", gap: 4, minWidth: 0 },
  itemLift: { marginTop: -14 },
  tutorialBubble: {
    width: 48,
    height: 48,
    borderRadius: 100,
    backgroundColor: ink,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 6,
  },
  label: { fontSize: 11, color: inkMuted, textAlign: "center" },
  labelActive: { color: ink, fontWeight: "600" },
  homeIndicator: {
    alignSelf: "center",
    width: 135,
    height: 5,
    borderRadius: 100,
    backgroundColor: "#b8bfc8",
    marginTop: -40,
    marginBottom: 0,
  },
});
