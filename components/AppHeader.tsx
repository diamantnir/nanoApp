import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import { useState, useEffect } from "react";
import { Image, Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { RemoteIcon } from "./RemoteIcon";
import { NavMenuIcon } from "./NavMenuIcon";
import { MAIN_NAV_MENU } from "../constants/navIcons";
import { images } from "../constants/images";
import type { RootStackParamList } from "../navigation/types";
import { Colors } from "../constants/colors";
import { Fonts } from "../constants/typography";
import * as session from "../lib/session";
import { resolveMediaUrl } from "../lib/mediaUrl";

type Nav = NativeStackNavigationProp<RootStackParamList>;

const SUB_MENU = [
  { label: "Privacy Policy", icon: "shield-checkmark-outline" as const, screen: "Privacy" },
  { label: "Terms & Conditions", icon: "document-text-outline" as const, screen: "Terms" },
] as const;

type Props = {
  showMenu?: boolean;
};

export function AppHeader({ showMenu = true }: Props) {
  const navigation = useNavigation<Nav>();
  const insets = useSafeAreaInsets();
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [emailFallback, setEmailFallback] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const d = await session.getUserDataJson();
      if (cancelled || !d) return;
      if (d.profileImage) setProfileImage(resolveMediaUrl(d.profileImage));
      if (d.email) setEmailFallback(d.email);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const go = (name: keyof RootStackParamList) => {
    setMenuOpen(false);
    navigation.navigate(name as never);
  };

  const logout = async () => {
    setMenuOpen(false);
    await session.clearSession();
    navigation.reset({ index: 0, routes: [{ name: "Onboarding" }] });
  };

  return (
    <>
      <View style={styles.header}>
        <View style={styles.row}>
          {showMenu ? (
            <Pressable onPress={() => setMenuOpen(true)} hitSlop={8} style={styles.iconBtn}>
              <RemoteIcon uri={images.menu} width={24} height={24} />
            </Pressable>
          ) : (
            <View style={{ width: 40 }} />
          )}
          <Image
            source={{ uri: images.logo }}
            style={{ width: 186, height: 30 }}
            resizeMode="contain"
          />
          <Pressable onPress={() => navigation.navigate("Profile")} hitSlop={8}>
            {profileImage ? (
              <Image source={{ uri: profileImage }} style={styles.avatar} />
            ) : (
              <View style={[styles.avatar, styles.avatarPh]}>
                <Text style={styles.avatarTxt}>{emailFallback ? emailFallback[0].toUpperCase() : "U"}</Text>
              </View>
            )}
          </Pressable>
        </View>
        <View style={styles.divider} />
      </View>

      <Modal visible={menuOpen} transparent animationType="fade" onRequestClose={() => setMenuOpen(false)}>
        <View style={styles.menuRoot}>
          <Pressable style={styles.menuDim} onPress={() => setMenuOpen(false)} />
          <View style={[styles.menuPanel, { paddingTop: insets.top + 16 }]}>
            <View style={styles.menuHeader}>
              <Pressable onPress={() => setMenuOpen(false)} hitSlop={12}>
                <Ionicons name="close" size={24} color="rgba(0,0,0,0.45)" />
              </Pressable>
            </View>

            {MAIN_NAV_MENU.map(({ label, tab, screen }) => (
              <Pressable
                key={label}
                style={({ pressed }) => [styles.menuItem, pressed && { opacity: 0.65 }]}
                onPress={() => go(screen)}
              >
                <NavMenuIcon tab={tab} size={22} />
                <Text style={styles.menuItemTxt}>{label}</Text>
              </Pressable>
            ))}

            <View style={styles.menuDivider} />

            {SUB_MENU.map(({ label, icon, screen }) => (
              <Pressable
                key={label}
                style={({ pressed }) => [styles.menuItem, pressed && { opacity: 0.65 }]}
                onPress={() => go(screen)}
              >
                <Ionicons name={icon} size={20} color="rgba(0,0,0,0.35)" />
                <Text style={styles.menuItemSubTxt}>{label}</Text>
              </Pressable>
            ))}

            <View style={styles.menuDivider} />

            <Pressable
              style={({ pressed }) => [styles.menuItem, pressed && { opacity: 0.65 }]}
              onPress={logout}
            >
              <Ionicons name="log-out-outline" size={20} color="#c62828" />
              <Text style={styles.menuLogoutTxt}>Log out</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  header: { backgroundColor: Colors.appBackground, paddingHorizontal: 16, paddingTop: 4, paddingBottom: 0 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    minHeight: 48,
  },
  iconBtn: { width: 40, height: 40, alignItems: "center", justifyContent: "center" },
  avatar: { width: 40, height: 40, borderRadius: 20 },
  avatarPh: { backgroundColor: "#282931", alignItems: "center", justifyContent: "center" },
  avatarTxt: { color: "#fff", fontFamily: Fonts.bodyBold },
  divider: { height: StyleSheet.hairlineWidth, backgroundColor: "#e8e8e8", marginTop: 8 },

  menuRoot: {
    flex: 1,
    flexDirection: "row",
  },
  menuDim: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.55)",
  },
  menuPanel: {
    width: "72%",
    height: "100%",
    backgroundColor: "#fff",
    borderRightWidth: StyleSheet.hairlineWidth,
    borderRightColor: "#e8e8e8",
    paddingHorizontal: 24,
    paddingBottom: 40,
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    shadowColor: "#000",
    shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 8,
  },
  menuHeader: {
    alignItems: "flex-end",
    marginBottom: 32,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    paddingVertical: 14,
  },
  menuItemTxt: {
    color: "#292d32",
    fontSize: 18,
    fontFamily: Fonts.titleMedium,
    letterSpacing: 0.3,
  },
  menuDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#e8e8e8",
    marginVertical: 16,
  },
  menuItemSubTxt: {
    color: "rgba(0,0,0,0.45)",
    fontSize: 14,
    fontFamily: Fonts.body,
  },
  menuLogoutTxt: {
    color: "#c62828",
    fontSize: 14,
    fontFamily: Fonts.bodyMedium,
  },
});
