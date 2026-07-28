import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { LoadingPassImage } from "../../components/LoadingPassImage";
import { SafeAreaView } from "react-native-safe-area-context";
import { API_CONFIG, buildApiUrl } from "../../lib/userApi";
import type { RootStackParamList } from "../../navigation/types";
import { Fonts } from "../../constants/typography";

type Props = NativeStackScreenProps<RootStackParamList, "Privacy">;

export function PrivacyScreen({ navigation }: Props) {
  const [title, setTitle] = useState("Privacy Policy");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    let c = false;
    (async () => {
      try {
        const res = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.TERMS_PRIVACY.GET));
        const data = await res.json();
        if (c || !data.success) {
          setErr("Failed to load");
          return;
        }
        const item = data.data.find((x: { type: string }) => x.type === "privacy");
        if (item) {
          setTitle(item.title);
          setContent(item.content);
        } else setErr("Not found");
      } catch {
        setErr("Network error");
      } finally {
        if (!c) setLoading(false);
      }
    })();
    return () => {
      c = true;
    };
  }, []);

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <View style={styles.head}>
        <Pressable onPress={() => navigation.goBack()}>
          <Text style={styles.back}>‹ Back</Text>
        </Pressable>
        <Text style={styles.h1} numberOfLines={1}>
          {title}
        </Text>
        <View style={{ width: 48 }} />
      </View>
      {loading ? (
        <LoadingPassImage size="card" style={{ marginTop: 24 }} />
      ) : err ? (
        <Text style={styles.err}>{err}</Text>
      ) : (
        <ScrollView contentContainerStyle={styles.scroll}>
          <Text style={styles.txt}>{content}</Text>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fcfcfc" },
  head: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#eee",
  },
  back: { fontSize: 16, color: "#282931" },
  h1: { flex: 1, textAlign: "center", fontFamily: Fonts.titleBold, fontSize: 16, color: "#282931" },
  scroll: { padding: 16 },
  txt: { fontSize: 14, color: "#333", lineHeight: 22 },
  err: { color: "#c62828", textAlign: "center", marginTop: 24 },
});
