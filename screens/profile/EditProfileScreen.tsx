import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import * as ImagePicker from "expo-image-picker";
import { useEffect, useState } from "react";
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BottomNavBar } from "../../components/BottomNavBar";
import { API_CONFIG, buildApiUrl } from "../../lib/userApi";
import * as session from "../../lib/session";
import type { RootStackParamList } from "../../navigation/types";
import { Fonts } from "../../constants/typography";

type Props = NativeStackScreenProps<RootStackParamList, "EditProfile">;

export function EditProfileScreen({ navigation }: Props) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [dob, setDob] = useState("");
  const [email, setEmail] = useState("");
  const [preview, setPreview] = useState<string | null>(null);
  const [localUri, setLocalUri] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const d = await session.getUserDataJson();
      if (cancelled || !d) return;
      setFirstName(d.firstName || d.name || "");
      setLastName(d.lastName || "");
      setEmail(d.email || "");
      if (d.dateOfBirth) {
        try {
          setDob(new Date(d.dateOfBirth).toISOString().slice(0, 10));
        } catch {
          setDob("");
        }
      }
      if (d.profileImage?.startsWith("http")) setPreview(d.profileImage);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const pick = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) {
      Alert.alert("Permission needed", "Allow photo library access to change your picture.");
      return;
    }
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      quality: 0.85,
    });
    if (!res.canceled && res.assets[0]) {
      setLocalUri(res.assets[0].uri);
      setPreview(res.assets[0].uri);
    }
  };

  const save = async () => {
    const userId = await session.getUserId();
    if (!userId) return;
    setBusy(true);
    try {
      const form = new FormData();
      form.append("firstName", firstName);
      form.append("lastName", lastName);
      form.append("dateOfBirth", dob);
      form.append("email", email);
      if (localUri) {
        const name = localUri.split("/").pop() || "photo.jpg";
        const ext = name.split(".").pop()?.toLowerCase();
        const type = ext === "png" ? "image/png" : "image/jpeg";
        form.append("profilepicture", { uri: localUri, name, type } as unknown as Blob);
      }
      const response = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.USERS.UPDATE(userId)), {
        method: "PUT",
        body: form,
      });
      const data = await response.json();
      if (data.success) {
        const prev = (await session.getUserDataJson()) ?? {};
        await session.setSession(userId, {
          ...prev,
          firstName,
          lastName,
          name: data.data?.name ?? firstName,
          email,
          dateOfBirth: data.data?.dateofbirth ?? dob,
          profileImage: data.data?.profilepicture ?? prev.profileImage,
        });
        navigation.goBack();
      } else {
        Alert.alert("Error", data.message || "Update failed");
      }
    } catch {
      Alert.alert("Error", "Network error");
    } finally {
      setBusy(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">
        <Pressable onPress={() => navigation.goBack()}>
          <Text style={styles.backTxt}>‹ Back</Text>
        </Pressable>
        <Text style={styles.title}>Edit profile</Text>
        <Pressable style={styles.picBtn} onPress={pick}>
          {preview ? (
            <Image source={{ uri: preview }} style={styles.pic} />
          ) : (
            <Text style={styles.picPl}>Add photo</Text>
          )}
        </Pressable>
        <Text style={styles.lab}>First name</Text>
        <TextInput style={styles.input} value={firstName} onChangeText={setFirstName} />
        <Text style={styles.lab}>Last name</Text>
        <TextInput style={styles.input} value={lastName} onChangeText={setLastName} />
        <Text style={styles.lab}>Date of birth (YYYY-MM-DD)</Text>
        <TextInput style={styles.input} value={dob} onChangeText={setDob} placeholder="1990-01-01" />
        <Text style={styles.lab}>Email</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <Pressable style={[styles.save, busy && { opacity: 0.6 }]} disabled={busy} onPress={save}>
          <Text style={styles.saveTxt}>{busy ? "Saving…" : "Save"}</Text>
        </Pressable>
      </ScrollView>
      <BottomNavBar active="profile" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fcfcfc" },
  body: { padding: 20, paddingBottom: 120 },
  backTxt: { fontSize: 16, color: "#282931", marginBottom: 12 },
  title: { fontSize: 22, fontFamily: Fonts.titleBold, color: "#282931", marginBottom: 16 },
  picBtn: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#eee",
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
    overflow: "hidden",
  },
  pic: { width: 100, height: 100 },
  picPl: { color: "#666" },
  lab: { fontSize: 12, color: "#666", marginBottom: 4 },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    backgroundColor: "#fff",
  },
  save: {
    backgroundColor: "#282931",
    borderRadius: 50,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 16,
  },
  saveTxt: { color: "#fff", fontFamily: Fonts.bodyMedium, fontSize: 16 },
});
