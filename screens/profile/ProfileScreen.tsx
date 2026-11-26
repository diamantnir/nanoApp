import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useCallback, useState } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import {
  Alert,
  Image,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Svg, { Path } from "react-native-svg";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppHeader } from "../../components/AppHeader";
import { LoadingPassImage } from "../../components/LoadingPassImage";
import { BottomNavBar } from "../../components/BottomNavBar";
import { Colors } from "../../constants/colors";
import { resolveMediaUrl } from "../../lib/mediaUrl";
import { apiErrorMessage, parseApiResponse } from "../../lib/parseApiResponse";
import * as session from "../../lib/session";
import { API_CONFIG, buildApiUrl } from "../../lib/userApi";
import type { RootStackParamList } from "../../navigation/types";
import { Fonts } from "../../constants/typography";

type Props = NativeStackScreenProps<RootStackParamList, "Profile">;

function TagIcon() {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12.586 2.586C12.211 2.2109 11.7024 2.00011 11.172 2H4C3.46957 2 2.96086 2.21071 2.58579 2.58579C2.21071 2.96086 2 3.46957 2 4V11.172C2.00011 11.7024 2.2109 12.211 2.586 12.586L11.29 21.29C11.7445 21.7416 12.3592 21.9951 13 21.9951C13.6408 21.9951 14.2555 21.7416 14.71 21.29L21.29 14.71C21.7416 14.2555 21.9951 13.6408 21.9951 13C21.9951 12.3592 21.7416 11.7445 21.29 11.29L12.586 2.586Z"
        stroke="#000"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M7.5 8.75C8.19036 8.75 8.75 8.19036 8.75 7.5C8.75 6.80964 8.19036 6.25 7.5 6.25C6.80964 6.25 6.25 6.80964 6.25 7.5C6.25 8.19036 6.80964 8.75 7.5 8.75Z"
        fill="#000"
      />
    </Svg>
  );
}

function LockIcon() {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path
        d="M6 11H18C19.1046 11 20 11.8954 20 13V19C20 20.1046 19.1046 21 18 21H6C4.89543 21 4 20.1046 4 19V13C4 11.8954 4.89543 11 6 11Z"
        stroke="#000"
        strokeWidth={1.5}
      />
      <Path
        d="M8 11V7C8 5.93913 8.42143 4.92172 9.17157 4.17157C9.92172 3.42143 10.9391 3 12 3C13.0609 3 14.0783 3.42143 14.8284 4.17157C15.5786 4.92172 16 5.93913 16 7V11"
        stroke="#000"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
    </Svg>
  );
}

function ProfileRule() {
  return <View style={styles.rule} />;
}

export function ProfileScreen({ navigation }: Props) {
  const [ready, setReady] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [profile, setProfile] = useState({
    firstName: "",
    lastName: "",
    email: "",
    image: null as string | null,
  });

  useFocusEffect(
    useCallback(() => {
      let cancelled = false;
      (async () => {
        const id = await session.getUserId();
        if (!id) {
          navigation.replace("Onboarding");
          return;
        }
        const d = await session.getUserDataJson();
        if (cancelled || !d) return;
        setProfile({
          firstName: d.firstName || d.name || "",
          lastName: d.lastName || "",
          email: d.email || "",
          image: resolveMediaUrl(d.profileImage),
        });
        setReady(true);
      })();
      return () => {
        cancelled = true;
      };
    }, [navigation])
  );

  const logout = () => {
    Alert.alert("Log out", "Clear all data and return to login?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Log out",
        style: "destructive",
        onPress: async () => {
          await session.clearSession();
          navigation.reset({ index: 0, routes: [{ name: "Onboarding" }] });
        },
      },
    ]);
  };

  const deleteAccount = () => {
    Alert.alert(
      "Delete account",
      "This permanently deletes your account, profile, and watch collection from Nano Clear. This cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete account",
          style: "destructive",
          onPress: () => {
            Alert.alert(
              "Confirm deletion",
              "Are you sure you want to permanently delete your account?",
              [
                { text: "Cancel", style: "cancel" },
                {
                  text: "Delete",
                  style: "destructive",
                  onPress: async () => {
                    const userId = await session.getUserId();
                    if (!userId) {
                      navigation.replace("Onboarding");
                      return;
                    }
                    setDeleting(true);
                    try {
                      const headers = await session.authHeaders();
                      const res = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.USERS.DELETE(userId)), {
                        method: "DELETE",
                        headers,
                      });
                      const data = await parseApiResponse(res);
                      if (!res.ok || data.success === false) {
                        throw new Error(apiErrorMessage(data, "Could not delete account"));
                      }
                      await session.clearSession();
                      navigation.reset({ index: 0, routes: [{ name: "Onboarding" }] });
                    } catch (err) {
                      Alert.alert(
                        "Delete failed",
                        err instanceof Error ? err.message : "Could not delete account. Please try again."
                      );
                    } finally {
                      setDeleting(false);
                    }
                  },
                },
              ]
            );
          },
        },
      ]
    );
  };

  const share = () => {
    Alert.alert("Share", "Open the Nano Clear watch website?", [
      { text: "Cancel", style: "cancel" },
      { text: "Open", onPress: () => Linking.openURL("http://watch.nanoclear.com/") },
    ]);
  };

  if (!ready) {
    return (
      <View style={styles.center}>
        <LoadingPassImage size="page" />
      </View>
    );
  }

  const display =
    profile.firstName && profile.lastName
      ? `${profile.firstName} ${profile.lastName}`
      : profile.firstName || "User";

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <AppHeader />
      <ScrollView contentContainerStyle={styles.body}>
        <View style={styles.avatarWrap}>
          {profile.image ? (
            <Image source={{ uri: profile.image }} style={styles.avatar} />
          ) : (
            <View style={[styles.avatar, styles.ph]}>
              <Text style={styles.phTxt}>
                {(profile.email && profile.email[0] ? profile.email[0] : "U").toUpperCase()}
              </Text>
            </View>
          )}
        </View>
        <Text style={styles.name}>{display}</Text>
        <Pressable style={styles.edit} onPress={() => navigation.navigate("EditProfile")}>
          <Text style={styles.editTxt}>Edit</Text>
        </Pressable>

        <ProfileRule />
        <Text style={styles.productsLabel}>MY PRODUCTS</Text>
        <View style={styles.productRow}>
          <TagIcon />
          <View style={styles.productCopy}>
            <Text style={styles.productTitle}>Mini Tags</Text>
            <Text style={styles.productSub}>Premium Travel Case · 3 Watch Box</Text>
          </View>
          <View style={styles.countBadge}>
            <Text style={styles.countTxt}>2</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color="#b0b0b0" />
        </View>
        <Pressable
          style={styles.productRow}
          onPress={() => navigation.navigate("Insurance")}
          accessibilityRole="button"
          accessibilityLabel="Nano Secure"
        >
          <LockIcon />
          <View style={styles.productCopy}>
            <Text style={styles.productTitle}>Nano Secure</Text>
            <Text style={styles.productSub}>1 lock registered</Text>
          </View>
          <View style={styles.countBadge}>
            <Text style={styles.countTxt}>1</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color="#b0b0b0" />
        </Pressable>
        <ProfileRule />

        <Pressable style={styles.row} onPress={() => navigation.navigate("Privacy")}>
          <View style={styles.rowLeft}>
            <Ionicons name="shield-checkmark-outline" size={20} color="#5a5a5a" />
            <Text style={styles.rowTxt}>Privacy Policy</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color="#b0b0b0" />
        </Pressable>

        <Pressable style={styles.row} onPress={share}>
          <View style={styles.rowLeft}>
            <Ionicons name="share-social-outline" size={20} color="#5a5a5a" />
            <Text style={styles.rowTxt}>Share</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color="#b0b0b0" />
        </Pressable>

        <Pressable style={styles.row} onPress={() => navigation.navigate("Terms")}>
          <View style={styles.rowLeft}>
            <Ionicons name="document-text-outline" size={20} color="#5a5a5a" />
            <Text style={styles.rowTxt}>Terms & Conditions</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color="#b0b0b0" />
        </Pressable>

        <Pressable style={styles.row} onPress={logout} disabled={deleting}>
          <View style={styles.rowLeft}>
            <Ionicons name="log-out-outline" size={20} color="#c62828" />
            <Text style={[styles.rowTxt, styles.logout]}>Log out</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color="#c62828" />
        </Pressable>

        <Pressable style={styles.row} onPress={deleteAccount} disabled={deleting}>
          <View style={styles.rowLeft}>
            <Ionicons name="trash-outline" size={20} color="#c62828" />
            <Text style={[styles.rowTxt, styles.logout]}>
              {deleting ? "Deleting account…" : "Delete account"}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color="#c62828" />
        </Pressable>
      </ScrollView>
      <BottomNavBar active="profile" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.appBackground },
  center: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: Colors.appBackground },
  body: { paddingBottom: 120, paddingHorizontal: 20 },
  avatarWrap: { alignItems: "center", marginTop: 16 },
  avatar: { width: 120, height: 120, borderRadius: 60 },
  ph: { backgroundColor: "#282931", alignItems: "center", justifyContent: "center" },
  phTxt: { color: "#fff", fontSize: 40, fontFamily: Fonts.titleBold },
  name: { textAlign: "center", fontSize: 18, fontFamily: Fonts.titleSemiBold, color: "#3e3e3e", marginTop: 12 },
  edit: {
    alignSelf: "center",
    width: 328,
    maxWidth: "100%",
    minHeight: 38,
    marginTop: 16,
    paddingHorizontal: 24,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ece9e9",
    borderRadius: 50,
  },
  editTxt: { fontFamily: Fonts.bodyMedium, color: "#282931" },
  rule: {
    alignSelf: "stretch",
    height: 0.5,
    backgroundColor: "#E0E0E0",
    marginTop: 20,
  },
  productsLabel: {
    marginTop: 16,
    marginBottom: 4,
    fontFamily: Fonts.bodyMedium,
    fontSize: 11,
    letterSpacing: 0.6,
    color: "#8A8A8A",
  },
  productRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 12,
  },
  productCopy: { flex: 1, gap: 2 },
  productTitle: { fontFamily: Fonts.bodyMedium, fontSize: 15, color: "#141A19" },
  productSub: { fontFamily: Fonts.bodyLight, fontSize: 13, color: "#8A8A8A" },
  countBadge: {
    minWidth: 22,
    height: 22,
    paddingHorizontal: 6,
    borderRadius: 11,
    backgroundColor: "#E5F3EF",
    alignItems: "center",
    justifyContent: "center",
  },
  countTxt: { fontFamily: Fonts.bodyMedium, fontSize: 12, color: "#3E7C74" },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#eee",
    marginTop: 8,
  },
  rowLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  rowTxt: { fontSize: 16, fontFamily: Fonts.body, color: "#3e3e3e" },
  logout: { color: "#c62828", fontFamily: Fonts.bodyMedium },
});
