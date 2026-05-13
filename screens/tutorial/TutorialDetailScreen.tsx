import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";
import { embedVideoUrl } from "../../lib/video";
import type { RootStackParamList } from "../../navigation/types";

type Props = NativeStackScreenProps<RootStackParamList, "Tutorial">;

export function TutorialDetailScreen({ navigation, route }: Props) {
  const w = route.params?.selectedWatch;
  const videoUrl = route.params?.videoUrl || w?.video || "";
  const watchName = route.params?.watchName || w?.name || "Tutorial";
  const brandName = route.params?.brandName || w?.brandId?.name || "";
  const desc =
    w?.description || "Learn how to properly care for your luxury timepiece with this tutorial.";
  const src = embedVideoUrl(videoUrl);

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.back} onPress={() => navigation.goBack()}>
          ‹ Back
        </Text>
        <Text style={styles.title}>
          {watchName}
          {brandName ? `\n${brandName}` : ""}
        </Text>
        <View style={styles.player}>
          {src ? (
            <WebView
              source={{ uri: src }}
              style={styles.web}
              allowsFullscreenVideo
              mediaPlaybackRequiresUserAction={false}
            />
          ) : (
            <View style={styles.placeholder}>
              <Text style={styles.phTxt}>No video URL for this watch.</Text>
            </View>
          )}
        </View>
        <Text style={styles.desc}>{desc}</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#2c2b34" },
  body: { padding: 16, paddingBottom: 40 },
  back: { color: "#fff", marginBottom: 12, fontSize: 16 },
  title: { color: "#fff", fontSize: 22, fontWeight: "300", textAlign: "center", marginBottom: 16 },
  player: { borderRadius: 12, overflow: "hidden", height: 220, backgroundColor: "#000" },
  web: { flex: 1, backgroundColor: "#000" },
  placeholder: { flex: 1, alignItems: "center", justifyContent: "center" },
  phTxt: { color: "#ccc" },
  desc: { color: "rgba(255,255,255,0.85)", marginTop: 20, lineHeight: 22, fontSize: 14 },
});
