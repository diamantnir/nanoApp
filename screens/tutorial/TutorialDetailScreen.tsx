import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import { useMemo } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Path, G, Defs, ClipPath, Rect } from "react-native-svg";
import { WebView } from "react-native-webview";
import { youtubeWebViewSource } from "../../lib/video";
import type { RootStackParamList } from "../../navigation/types";
import { Fonts } from "../../constants/typography";

type Props = NativeStackScreenProps<RootStackParamList, "Tutorial">;

// ── Inline white SVG icons ────────────────────────────────────────────────────
const W = "#ffffff";

function MatteSpongeIcon() {
  return (
    <Svg width={37} height={37} viewBox="0 0 37 37" fill="none">
      <Path d="M13.6997 22.9805L13.6997 26.5498L11.5738 26.5498L11.5738 22.9805L13.6997 22.9805Z" fill={W}/>
      <Path d="M10.4692 22.9805L10.4692 26.5498L8.33778 26.5498L8.33778 22.9805L10.4692 22.9805Z" fill={W}/>
      <Path d="M16.9351 22.9805L16.9351 26.5498L14.8036 26.5498L14.8036 22.9805L16.9351 22.9805Z" fill={W}/>
      <Path d="M6.18147 26.5499L7.2334 26.5499L7.2334 22.9805L6.18147 22.9805C5.81537 22.9805 5.45479 22.9507 5.10194 22.8955L5.10194 26.445C5.45203 26.5118 5.81206 26.5499 6.18147 26.5499Z" fill={W}/>
      <Path d="M20.1655 22.9805L20.1655 26.5498L18.0396 26.5498L18.0396 22.9805L20.1655 22.9805Z" fill={W}/>
      <Path d="M23.4014 22.9805L23.4014 26.5498L21.2699 26.5498L21.2699 22.9805L23.4014 22.9805Z" fill={W}/>
      <Path d="M25.5466 26.5501C25.9166 26.5501 26.281 26.5136 26.6372 26.4457L26.6372 22.8857C26.2788 22.9432 25.916 22.9802 25.5466 22.9802L24.5057 22.9802L24.5057 26.5495L25.5466 26.5501Z" fill={W}/>
      <Path d="M31.3268 20.766L31.3268 19.8174C31.0661 20.221 30.7624 20.602 30.4201 20.9455L30.4201 23.8721C31.0076 22.9549 31.3273 21.8936 31.3301 20.7832C31.3301 20.7771 31.3268 20.7721 31.3268 20.766Z" fill={W}/>
      <Path d="M2.33769 20.4098C2.3664 20.4319 2.39456 20.4524 2.41886 20.4794C3.08425 21.0548 3.87554 21.4712 4.73972 21.692C4.74911 21.6953 4.76015 21.6959 4.76954 21.7003C5.224 21.8141 5.69667 21.8765 6.18205 21.8765L7.77954 21.8765C7.77954 21.8765 7.78396 21.8754 7.78616 21.8754C7.78837 21.8754 7.79058 21.8765 7.79279 21.8765L11.0154 21.8765C11.0154 21.8765 11.0198 21.8754 11.022 21.8754C11.0242 21.8754 11.0264 21.8765 11.0286 21.8765L14.2452 21.8765C14.2452 21.8765 14.2496 21.8754 14.2518 21.8754C14.254 21.8754 14.2562 21.8765 14.2584 21.8765L17.481 21.8765C17.481 21.8765 17.4854 21.8754 17.4876 21.8754C17.4898 21.8754 17.492 21.8765 17.4943 21.8765L20.7108 21.8765C20.7108 21.8765 20.7152 21.8754 20.7174 21.8754C20.7196 21.8754 20.7218 21.8765 20.724 21.8765L23.9466 21.8765C23.9466 21.8765 23.951 21.8754 23.9532 21.8754C23.9555 21.8754 23.9577 21.8765 23.9599 21.8765L25.5463 21.8765C27.082 21.8765 28.532 21.2724 29.6292 20.1752C30.1886 19.6158 30.6315 18.941 30.9103 18.2237C31.1467 17.6544 31.277 17.0569 31.314 16.4385C31.0522 16.8421 30.7579 17.2281 30.41 17.576C29.098 18.8753 27.3713 19.5893 25.5463 19.5893L6.18039 19.5893C3.81646 19.5893 1.66677 18.3656 0.423237 16.4561C0.461891 17.0575 0.59 17.6583 0.814741 18.2182C1.15544 19.0807 1.68334 19.8223 2.33769 20.4098Z" fill={W}/>
      <Path d="M3.99756 26.1169L3.99756 22.6243C3.49175 22.4559 3.01079 22.2295 2.56186 21.9512L2.56186 25.2649C2.99367 25.6144 3.47629 25.9027 3.99756 26.1169Z" fill={W}/>
      <Path d="M25.5468 18.485C27.0791 18.485 28.5297 17.8842 29.6314 16.793C30.3128 16.1111 30.7998 15.2817 31.0571 14.3932C30.3211 11.9724 28.0847 10.3081 25.5463 10.3081L6.18033 10.3081C3.64466 10.3081 1.40277 11.9829 0.668903 14.3965C1.40276 16.8107 3.64466 18.485 6.18033 18.485L25.5468 18.485Z" fill={W}/>
      <Path d="M1.45752 24.0806L1.45752 21.1015C1.06105 20.7249 0.709299 20.2976 0.408354 19.8276L0.408354 20.7658C0.408354 21.9989 0.798755 23.1413 1.45752 24.0806Z" fill={W}/>
      <Path d="M27.7417 26.1199C28.3115 25.8863 28.8405 25.5561 29.3154 25.1453L29.3154 21.8481C28.824 22.1728 28.2944 22.4268 27.7417 22.614L27.7417 26.1199Z" fill={W}/>
    </Svg>
  );
}

function SprayPaths() {
  return (
    <>
      <Path d="M13.601 6.19013V11.4376C12.808 11.2428 11.9936 11.1417 11.164 11.1417C10.3344 11.1417 9.51999 11.2428 8.72701 11.4376V6.19013H13.601ZM19.6935 21.0448C20.3666 21.0448 20.912 21.5946 20.912 22.2827V25.9959H1.41601V22.2827C1.41601 21.5845 1.97433 21.0448 2.63451 21.0448H19.6935ZM18.4764 18.569H3.8511C5.07532 15.585 7.94165 13.6175 11.1635 13.6175C14.393 13.6175 17.2556 15.5923 18.4764 18.569Z" fill={W}/>
      <Path d="M31.0193 12.8971L29.3256 12.263C28.8876 12.0992 28.3996 12.3205 28.2352 12.7578C28.0711 13.1951 28.2931 13.6826 28.7311 13.8464L30.4248 14.4805C30.8635 14.6447 31.3511 14.4221 31.5149 13.9858C31.6793 13.5485 31.4573 13.061 31.0193 12.8971Z" fill={W}/>
      <Path d="M25.8914 10.9435L24.1976 10.3094C23.7596 10.1456 23.2717 10.3669 23.1073 10.8042C22.9432 11.2415 23.1652 11.729 23.6032 11.8928L25.2969 12.5269C25.7356 12.6911 26.2232 12.4685 26.3869 12.0322C26.5513 11.5949 26.3294 11.1074 25.8914 10.9435Z" fill={W}/>
      <Path d="M21.3503 6.90367C21.1847 6.46111 20.6927 6.23682 20.2503 6.40295L16.8318 7.68651C16.4983 7.81186 16.2773 8.13108 16.2773 8.48774C16.2773 8.84439 16.4983 9.16361 16.8318 9.28896L20.2503 10.5725C20.693 10.7387 21.1851 10.5134 21.3503 10.0718C21.5162 9.62924 21.2922 9.13587 20.8502 8.97008L19.5656 8.48774L20.8502 8.0054C21.2922 7.8396 21.5162 7.34623 21.3503 6.90367Z" fill={W}/>
      <Path d="M24.1976 6.75743L25.8914 6.09794C26.3294 5.92758 26.5513 5.4206 26.3869 4.96583C26.2229 4.5114 25.7349 4.28059 25.2969 4.4513L23.6032 5.11078C23.1652 5.28115 22.9432 5.78812 23.1073 6.24289C23.2714 6.69663 23.759 6.92814 24.1976 6.75743Z" fill={W}/>
      <Path d="M29.3326 4.80139L31.0264 4.12931C31.4627 3.95608 31.6804 3.45074 31.5123 3.00098C31.3443 2.55121 30.854 2.3265 30.4177 2.50007L28.7239 3.17215C28.2875 3.34537 28.0699 3.85038 28.2379 4.30048C28.406 4.7499 28.8959 4.97495 29.3326 4.80139Z" fill={W}/>
      <Path d="M35.85 9.3253C36.3179 9.3253 36.697 8.95052 36.697 8.48809C36.697 8.02566 36.3179 7.65088 35.85 7.65088H34.1561C33.6886 7.65088 33.3091 8.02566 33.3091 8.48809C33.3091 8.95052 33.6886 9.3253 34.1561 9.3253H35.85Z" fill={W}/>
      <Path d="M29.0281 9.3253H30.7221C31.1899 9.3253 31.5691 8.95052 31.5691 8.48809C31.5691 8.02566 31.1899 7.65088 30.7221 7.65088H29.0281C28.5606 7.65088 28.1812 8.02566 28.1812 8.48809C28.1812 8.95052 28.5606 9.3253 29.0281 9.3253Z" fill={W}/>
      <Path d="M23.9003 9.3253H25.5941C26.062 9.3253 26.4412 8.95052 26.4412 8.48809C26.4412 8.02566 26.062 7.65088 25.5941 7.65088H23.9003C23.4324 7.65088 23.0532 8.02566 23.0532 8.48809C23.0532 8.95052 23.4324 9.3253 23.9003 9.3253Z" fill={W}/>
    </>
  );
}

function WatchSprayIcon() {
  return (
    <Svg width={38} height={28} viewBox="0 0 38 28" fill="none">
      <Defs><ClipPath id="clip_ws"><Rect width={38} height={28} fill={W}/></ClipPath></Defs>
      <G clipPath="url(#clip_ws)"><SprayPaths /></G>
    </Svg>
  );
}

function LeatherSprayIcon() {
  return (
    <Svg width={38} height={28} viewBox="0 0 38 28" fill="none">
      <Defs><ClipPath id="clip_ls"><Rect width={38} height={28} fill={W}/></ClipPath></Defs>
      <G clipPath="url(#clip_ls)"><SprayPaths /></G>
    </Svg>
  );
}

function MicroPolishIcon() {
  return (
    <Svg width={36} height={36} viewBox="0 0 24 24" fill="none">
      <Path d="M7 14c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm13.71-9.37-1.34-1.34a1 1 0 0 0-1.41 0L9 12.25 11.75 15l8.96-8.96a1 1 0 0 0 0-1.41z" fill={W}/>
    </Svg>
  );
}

function FeatureIcon({ name }: { name: string }) {
  const lower = name.toLowerCase();
  if (lower.includes("matte sponge"))  return <MatteSpongeIcon />;
  if (lower.includes("watch spray"))   return <WatchSprayIcon />;
  if (lower.includes("leather spray")) return <LeatherSprayIcon />;
  if (lower.includes("micro polish") || lower.includes("polish")) return <MicroPolishIcon />;
  return <Ionicons name="cube-outline" size={28} color={W} />;
}

function FeatureCard({ name }: { name: string }) {
  const label = name.replace(/\b\w/g, (c) => c.toUpperCase());
  return (
    <View style={fc.card}>
      <FeatureIcon name={name} />
      <Text style={fc.label} numberOfLines={1}>{label}</Text>
    </View>
  );
}

const fc = StyleSheet.create({
  card: {
    width: 87.568,
    height: 60,
    borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.10)",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
    gap: 4,
  },
  iconRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
  },
  label: {
    fontFamily: Fonts.body,
    fontSize: 10,
    color: "#fff",
    textAlign: "center",
  },
});

export function TutorialDetailScreen({ navigation, route }: Props) {
  const w = route.params?.selectedWatch;
  const videoUrl = route.params?.videoUrl || w?.video || "";
  const watchName = route.params?.watchName || w?.name || "Tutorial";
  const brandName = route.params?.brandName || w?.brandId?.name || "";
  const desc =
    w?.description ||
    "Learn how to properly care for your luxury timepiece with this tutorial.";
  const features: string[] = w?.features ?? [];
  const videoSource = useMemo(() => youtubeWebViewSource(videoUrl), [videoUrl]);

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <ScrollView
        contentContainerStyle={styles.body}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Header ── */}
        <View style={styles.header}>
          <Text style={styles.title}>
            
          Renew & Protect
          </Text>
          <Pressable
            style={styles.closeBtn}
            onPress={() => navigation.goBack()}
            hitSlop={8}
          >
            <Ionicons name="close" size={18} color="#fff" />
          </Pressable>
        </View>

        {/* ── Video player ── */}
        <View style={styles.playerWrap}>
          {videoSource ? (
            <WebView
              source={videoSource}
              style={styles.webView}
              allowsFullscreenVideo
              allowsInlineMediaPlayback
              javaScriptEnabled
              domStorageEnabled
              mediaPlaybackRequiresUserAction={false}
              originWhitelist={["*"]}
            />
          ) : (
            <View style={styles.noVideo}>
              <Ionicons name="videocam-off-outline" size={36} color="#555" />
              <Text style={styles.noVideoTxt}>No video available for this watch.</Text>
            </View>
          )}
        </View>


    

        {/* ── Products from this watch ── */}
        {features.length > 0 && (
          <View style={styles.productsSection}>
            <Text style={styles.productsTitle}>Use the following products:</Text>
            <View style={styles.productsGrid}>
              {features.map((f) => (
                <FeatureCard key={f} name={f} />
              ))}
            </View>
          </View>
        )}

 
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#0c1012" },
  body: { paddingHorizontal: 12, paddingTop: 16, paddingBottom: 40 },

  /* Header */
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "center",
    paddingVertical: 16,
    paddingHorizontal: 4,
    position: "relative",
  },
  title: {
    fontFamily: Fonts.titleLight,
    fontSize: 28,
    color: "#fff",
    textAlign: "center",
    lineHeight: 34,
    flex: 1,
    paddingHorizontal: 40,
  },
  closeBtn: {
    position: "absolute",
    right: 0,
    top: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.8)",
    alignItems: "center",
    justifyContent: "center",
  },

  /* Video */
  playerWrap: {
    width: 284,
    height: 418,
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: "#000",
    alignSelf: "center",
    marginTop: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 18,
    elevation: 16,
  },
  webView: { flex: 1, backgroundColor: "#000" },
  noVideo: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  noVideoTxt: { color: "#666", fontSize: 14, textAlign: "center" },

  /* Description */
  desc: {
    color: "rgba(255,255,255,0.75)",
    fontSize: 14,
    lineHeight: 22,
    marginTop: 20,
    marginBottom: 8,
    textAlign: "center",
  },

  /* Products */
  productsSection: { marginTop: 16 },
  productsTitle: {
    fontFamily: Fonts.body,
    fontSize: 14,
    color: "rgba(230,230,230,0.9)",
    textAlign: "center",
    marginBottom: 14,
  },
  productsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 8,
  },

  /* Bottom indicator */
  indicator: {
    width: 130,
    height: 5,
    borderRadius: 96,
    backgroundColor: "rgba(255,255,255,0.39)",
    alignSelf: "center",
    marginTop: 32,
  },
});
