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
import { Colors } from "../../constants/colors";
import { API_CONFIG, buildApiUrl } from "../../lib/userApi";
import { resolveMediaUrl } from "../../lib/mediaUrl";
import { apiErrorMessage, parseApiResponse } from "../../lib/parseApiResponse";
import { prepareProfileImage } from "../../lib/prepareProfileImage";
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
      if (d.profileImage) setPreview(resolveMediaUrl(d.profileImage));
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
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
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
      const headers = await session.authFormHeaders();
      if (!headers.Authorization) {
        Alert.alert("Session expired", "Please log in again to save your profile.");
        return;
      }

      const form = new FormData();
      form.append("firstName", firstName);
      form.append("lastName", lastName);
      form.append("dateOfBirth", dob);
      form.append("email", email);

      if (localUri) {
        const prepared = await prepareProfileImage(localUri);
        console.log("[profile-upload] client: prepared image", {
          originalUri: localUri.slice(0, 60),
          uploadUri: prepared.uri.slice(0, 60),
          name: prepared.name,
          type: prepared.type,
        });
        form.append("profilepicture", {
          uri: prepared.uri,
          name: prepared.name,
          type: prepared.type,
        } as unknown as Blob);
      }

      const url = buildApiUrl(API_CONFIG.ENDPOINTS.USERS.UPDATE(userId));
      console.log("[profile-upload] client: PUT", { url, userId, hasImage: Boolean(localUri) });

      const response = await fetch(url, {
        method: "PUT",
        headers,
        body: form,
      });

      const data = await parseApiResponse(response);
      console.log("[profile-upload] client: response", {
        status: response.status,
        ok: response.ok,
        success: data.success,
        message: data.message,
        profilepicture: data.data?.profilepicture ?? null,
      });
      if (data.success) {
        const profilePicture = data.data?.profilepicture as string | undefined;
        const prev = (await session.getUserDataJson()) ?? {};
        await session.setSession(userId, {
          ...prev,
          firstName,
          lastName,
          name: (data.data?.name as string | undefined) ?? firstName,
          email,
          dateOfBirth: (data.data?.dateofbirth as string | undefined) ?? dob,
          profileImage: profilePicture ?? prev.profileImage,
        });
        navigation.goBack();
        return;
      }

      Alert.alert("Error", apiErrorMessage(data));
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Network error";
      Alert.alert("Error", msg.includes("Network") ? "Could not reach the server. Check your connection and try again." : msg);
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
  safe: { flex: 1, backgroundColor: Colors.appBackground },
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
