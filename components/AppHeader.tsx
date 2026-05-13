import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useState, useEffect } from "react";
import { Image, Modal, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { RemoteIcon } from "./RemoteIcon";
import { images } from "../constants/images";
import type { RootStackParamList } from "../navigation/types";
import * as session from "../lib/session";

type Nav = NativeStackNavigationProp<RootStackParamList>;

type Props = {
  showMenu?: boolean;
};

export function AppHeader({ showMenu = true }: Props) {
  const navigation = useNavigation<Nav>();
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [emailFallback, setEmailFallback] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const d = await session.getUserDataJson();
      if (cancelled || !d) return;
      if (d.profileImage?.startsWith("http")) setProfileImage(d.profileImage);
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
        <Pressable style={styles.menuOverlay} onPress={() => setMenuOpen(false)}>
          <Pressable style={styles.menuSheet} onPress={(e) => e.stopPropagation()}>
            <ScrollView contentContainerStyle={styles.menuList}>
              {(
                [
                  ["Home", "Home"],
                  ["Tutorials", "Tutorials"],
                  ["Profile", "Profile"],
                  ["Protect", "Protect"],
                  ["Value", "Value"],
                  ["Travel map (dark)", "MapDark"],
                  ["Travel map (light)", "MapLight"],
                ] as const
              ).map(([label, route]) => (
                <Pressable key={route} style={styles.menuRow} onPress={() => go(route)}>
                  <Text style={styles.menuRowTxt}>{label}</Text>
                </Pressable>
              ))}
              <Pressable style={styles.logout} onPress={logout}>
                <Text style={styles.logoutTxt}>Log out</Text>
              </Pressable>
            </ScrollView>
            <Pressable style={styles.menuClose} onPress={() => setMenuOpen(false)}>
              <Text style={styles.menuCloseTxt}>Close</Text>
            </Pressable>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  header: { backgroundColor: "#fcfcfc", paddingHorizontal: 16, paddingTop: 4, paddingBottom: 0 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    minHeight: 48,
  },
  iconBtn: { width: 40, height: 40, alignItems: "center", justifyContent: "center" },
  avatar: { width: 40, height: 40, borderRadius: 20 },
  avatarPh: { backgroundColor: "#282931", alignItems: "center", justifyContent: "center" },
  avatarTxt: { color: "#fff", fontWeight: "700" },
  divider: { height: StyleSheet.hairlineWidth, backgroundColor: "#e8e8e8", marginTop: 8 },
  menuOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.2)", justifyContent: "flex-start", paddingTop: 56 },
  menuSheet: {
    marginHorizontal: 12,
    backgroundColor: "#fff",
    borderRadius: 12,
    maxHeight: "80%",
    overflow: "hidden",
  },
  menuList: { paddingVertical: 8 },
  menuRow: {
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#f1f1f5",
    alignItems: "center",
  },
  menuRowTxt: { fontSize: 16, color: "#3e3e3e", fontWeight: "300" },
  logout: { paddingVertical: 16, alignItems: "center" },
  logoutTxt: { color: "#c62828", fontWeight: "600" },
  menuClose: { padding: 12, alignItems: "center", borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: "#eee" },
  menuCloseTxt: { color: "#282931", fontWeight: "600" },
});
