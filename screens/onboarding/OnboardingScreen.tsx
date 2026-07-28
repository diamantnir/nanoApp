import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useEffect } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import * as session from "../../lib/session";
import type { RootStackParamList } from "../../navigation/types";
import { Fonts } from "../../constants/typography";

const LOGO_URL = "https://c.animaapp.com/mq7nqaxy6Lnpkt/img/image--nano-clear-logo-.png";
const HERO_URL = "https://c.animaapp.com/mq7nqaxy6Lnpkt/img/image--luxury-watch-.png";

type Props = NativeStackScreenProps<RootStackParamList, "Onboarding">;

export function OnboardingScreen({ navigation }: Props) {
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
    <View style={styles.root}>
      <Image
        source={{ uri: HERO_URL }}
        style={styles.hero}
        resizeMode="cover"
        accessibilityLabel="Luxury watch"
      />
      <LinearGradient
        pointerEvents="none"
        colors={[
          "rgba(0,0,0,0.58)",
          "rgba(0,0,0,0.34)",
          "rgba(0,0,0,0.18)",
          "rgba(0,0,0,0.52)",
          "rgba(0,0,0,0.82)",
        ]}
        locations={[0, 0.3, 0.55, 0.78, 1]}
        style={StyleSheet.absoluteFill}
      />
      <SafeAreaView style={styles.safe} edges={["top", "bottom"]}>
        <View style={styles.logoWrap}>
          <Image
            source={{ uri: LOGO_URL }}
            style={styles.logo}
            resizeMode="contain"
            accessibilityLabel="Nano Clear"
          />
        </View>

        <View style={styles.spacer} />

        <View style={styles.bottom}>
          <Text style={styles.title}>
            {"Renew & Protect\nYour Luxury Watch"}
          </Text>

          <View style={styles.actions}>
            <Pressable
              style={({ pressed }) => [styles.btnPrimary, pressed && { opacity: 0.92 }]}
              onPress={() => navigation.navigate("SignupFlow")}
            >
              <Text style={styles.btnPrimaryText}>Create Collector Account</Text>
            </Pressable>

            <Pressable
              style={({ pressed }) => [styles.btnOutline, pressed && { opacity: 0.92 }]}
              onPress={() => navigation.navigate("LoginEmail")}
            >
              <Text style={styles.btnOutlineText}>Member Log In</Text>
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#131313",
  },
  hero: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.6,
  },
  safe: {
    flex: 1,
  },
  logoWrap: {
    alignItems: "center",
    marginTop: 20,
  },
  logo: {
    width: 202,
    height: 36,
  },
  spacer: {
    flex: 1,
  },
  bottom: {
    paddingHorizontal: 24,
    paddingBottom: 48,
    alignItems: "center",
  },
  title: {
    color: "#fff",
    fontSize: 36,
    fontFamily: Fonts.titleMedium,
    textAlign: "center",
    lineHeight: 38,
    marginBottom: 36,
  },
  actions: {
    width: "100%",
    gap: 16,
  },
  btnPrimary: {
    minHeight: 60,
    borderRadius: 50,
    backgroundColor: "#ba9156",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 18,
    paddingHorizontal: 24,
    shadowColor: "#ba9156",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 14,
    elevation: 5,
  },
  btnPrimaryText: {
    color: "#fff",
    fontSize: 18,
    fontFamily: Fonts.bodyMedium,
  },
  btnOutline: {
    minHeight: 60,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: "#fff",
    backgroundColor: "transparent",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 18,
    paddingHorizontal: 24,
  },
  btnOutlineText: {
    color: "#fff",
    fontSize: 18,
    fontFamily: Fonts.bodyMedium,
  },
});
