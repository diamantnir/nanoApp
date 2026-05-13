import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useEffect, useState } from "react";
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
import { SafeAreaView } from "react-native-safe-area-context";
import { BottomNavBar } from "../../components/BottomNavBar";
import * as session from "../../lib/session";
import type { RootStackParamList } from "../../navigation/types";

type Props = NativeStackScreenProps<RootStackParamList, "Profile">;

export function ProfileScreen({ navigation }: Props) {
  const [ready, setReady] = useState(false);
  const [profile, setProfile] = useState({
    firstName: "",
    lastName: "",
    email: "",
    image: null as string | null,
  });

  useEffect(() => {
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
        image: d.profileImage?.startsWith("http") ? d.profileImage : null,
      });
      setReady(true);
    })();
    return () => {
      cancelled = true;
    };
  }, [navigation]);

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

  const share = () => {
    Alert.alert("Share", "Open the Nano Clear watch website?", [
      { text: "Cancel", style: "cancel" },
      { text: "Open", onPress: () => Linking.openURL("http://watch.nanoclear.com/") },
    ]);
  };

  if (!ready) {
    return (
      <View style={styles.center}>
        <Text>Loading…</Text>
      </View>
    );
  }

  const display =
    profile.firstName && profile.lastName
      ? `${profile.firstName} ${profile.lastName}`
      : profile.firstName || "User";

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <ScrollView contentContainerStyle={styles.body}>
        <Pressable style={styles.back} onPress={() => navigation.goBack()}>
          <Text style={styles.backTxt}>‹</Text>
        </Pressable>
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
        <Pressable style={styles.row} onPress={() => navigation.navigate("Privacy")}>
          <Text style={styles.rowTxt}>Privacy Policy</Text>
        </Pressable>
        <Pressable style={styles.row} onPress={share}>
          <Text style={styles.rowTxt}>Share</Text>
        </Pressable>
        <Pressable style={styles.row} onPress={() => navigation.navigate("Terms")}>
          <Text style={styles.rowTxt}>Terms & Conditions</Text>
        </Pressable>
        <Pressable style={styles.row} onPress={logout}>
          <Text style={[styles.rowTxt, styles.logout]}>Log out</Text>
        </Pressable>
      </ScrollView>
      <BottomNavBar active="profile" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fcfcfc" },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  body: { paddingBottom: 120, paddingHorizontal: 20 },
  back: { marginTop: 8, marginBottom: 8, width: 40 },
  backTxt: { fontSize: 28, color: "#282931" },
  avatarWrap: { alignItems: "center", marginTop: 8 },
  avatar: { width: 120, height: 120, borderRadius: 60 },
  ph: { backgroundColor: "#282931", alignItems: "center", justifyContent: "center" },
  phTxt: { color: "#fff", fontSize: 40, fontWeight: "700" },
  name: { textAlign: "center", fontSize: 18, fontWeight: "600", color: "#3e3e3e", marginTop: 12 },
  edit: {
    alignSelf: "center",
    marginTop: 16,
    backgroundColor: "#ece9e9",
    paddingHorizontal: 40,
    paddingVertical: 10,
    borderRadius: 50,
  },
  editTxt: { fontWeight: "600", color: "#282931" },
  row: {
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#eee",
    marginTop: 8,
  },
  rowTxt: { fontSize: 16, color: "#3e3e3e" },
  logout: { color: "#c62828", fontWeight: "600" },
});
