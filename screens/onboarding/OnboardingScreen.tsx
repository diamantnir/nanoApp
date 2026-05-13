import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useEffect } from "react";
import { Image, Pressable, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import * as session from "../../lib/session";
import type { RootStackParamList } from "../../navigation/types";

/**
 * RN port of `tempfiles/screens/Home/Home.tsx` (web scaffold — DOM/Tailwind not used here).
 */
const LOGO_URL = "https://c.animaapp.com/mox6mgrd12diPv/img/logo-1.png";
const HERO_URL = "https://c.animaapp.com/mox6mgrd12diPv/img/heroimage.png";

type Props = NativeStackScreenProps<RootStackParamList, "Onboarding">;

export function OnboardingScreen({ navigation }: Props) {
  const { width, height } = useWindowDimensions();
  /** Taller strip + `contain` so the full hero artwork fits (no aggressive crop). */
  const heroHeight = 400

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const id = await session.getUserId();
      const data = await session.getUserDataJson();
      if (!cancelled && id && data) {
        navigation.reset({ index: 0, routes: [{ name: "Home" }] });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [navigation]);

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <View style={[styles.column, { width }]}>
        <View style={styles.header}>
          <Image source={{ uri: LOGO_URL }} style={styles.logo} resizeMode="contain" accessibilityLabel="Logo" />
        </View>

        <View style={[styles.heroWrap, { height: heroHeight }]}>
          <Image
            source={{ uri: HERO_URL }}
            style={styles.heroImg}
            resizeMode="cover"
            accessibilityLabel="Hero"
          />
          <LinearGradient
            pointerEvents="none"
            colors={[
              "rgba(2,63,60,0.05)",
              "rgba(2,63,60,0.14)",
              "rgba(2,63,60,0.32)",
              "rgba(2,63,60,0.48)",
            ]}
            locations={[0, 0.22, 0.62, 1]}
            style={StyleSheet.absoluteFill}
          />
        </View>

        <View style={styles.content}>
          <View style={styles.copyAndActions}>
            <View style={styles.textBlock}>
              <Text style={styles.title} numberOfLines={2} adjustsFontSizeToFit minimumFontScale={0.85}>
                Renew & Protect
              </Text>
              <Text style={[styles.title, styles.titleSecond]} numberOfLines={2} adjustsFontSizeToFit minimumFontScale={0.85}>
                Your Luxury Watch
              </Text>
              <Text style={styles.subtitle} numberOfLines={2}>
                Discreet protection against snatch-and-run theft.
              </Text>
            </View>

            <View style={styles.actions}>
              <Pressable
                style={({ pressed }) => [styles.btnPrimary, pressed && { opacity: 0.92 }]}
                onPress={() => navigation.navigate("SignupFlow")}
              >
                <Text style={styles.btnPrimaryText}>Sign Up</Text>
              </Pressable>
              <Pressable
                style={({ pressed }) => [styles.btnOutline, pressed && { opacity: 0.92 }]}
                onPress={() => navigation.navigate("LoginEmail")}
              >
                <Text style={styles.btnOutlineText}>Log In</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#023f3c",
  },
  column: {
    flex: 1,
    backgroundColor: "#023f3c",
    alignSelf: "center",
  },
  header: {
    alignItems: "center",
    paddingTop: 10,
    paddingBottom: 6,
    zIndex: 2,
  },
  logo: { width: 168, height: 30 },
  heroWrap: {
    width: "100%",
    position: "relative",
    backgroundColor: "#023f3c",
    overflow: "hidden",
  },
  /** Fills strip; `contain` keeps full image visible inside the box. */
  heroImg: {
    ...StyleSheet.absoluteFillObject,
    width: "100%",
    height: "100%",
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 4,
    paddingBottom: 10,
    alignItems: "center",
    justifyContent: "flex-end",
    zIndex: 2,
    minHeight: 0,
  },
  copyAndActions: {
    width: "100%",
    alignItems: "center",
    gap: 6,
    marginBottom: 4,
  },
  textBlock: { alignItems: "center", width: "100%" },
  title: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "600",
    textAlign: "center",
    lineHeight: 36,
    letterSpacing: 0,
  },
  titleSecond: { marginTop: 2 },
  subtitle: {
    marginTop: 10,
    color: "rgba(255,255,255,0.75)",
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center",
    fontWeight: "400",
    paddingHorizontal: 8,
    maxWidth: 340,
  },
  actions: {
    width: "100%",
    maxWidth: 360,
    gap: 10,
    paddingTop: 8,
    marginBottom: 80,
  },
  btnPrimary: {
    minHeight: 48,
    borderRadius: 50,
    backgroundColor: "#ba9156",
    paddingVertical: 14,
    paddingHorizontal: 24,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#ba9156",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.28,
    shadowRadius: 10,
    elevation: 5,
  },
  btnPrimaryText: { color: "#fff", fontSize: 15, fontWeight: "600" },
  btnOutline: {
    minHeight: 48,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: "#fff",
    backgroundColor: "transparent",
    paddingVertical: 14,
    paddingHorizontal: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  btnOutlineText: { color: "#fff", fontSize: 15, fontWeight: "600" },
});
