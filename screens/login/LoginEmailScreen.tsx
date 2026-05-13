import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { API_CONFIG, buildApiUrl } from "../../lib/userApi";
import type { RootStackParamList } from "../../navigation/types";
import { LOGIN_FLOW_PURCHASE_OPTION, validateEmail } from "./loginFlowConstants";

const WATCH_CARD_IMAGE = "https://c.animaapp.com/mox7903t1z7moR/img/imagewithfallback.png";

type Props = NativeStackScreenProps<RootStackParamList, "LoginEmail">;

export function LoginEmailScreen({ navigation }: Props) {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const emailOk = validateEmail(email.trim());
  const previewName = email.trim().split("@")[0] || "there";

  const onContinue = async () => {
    const e = email.trim().toLowerCase();
    if (!validateEmail(e)) {
      setErr("Please enter a valid email");
      return;
    }
    setBusy(true);
    setErr("");
    try {
      const res = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.USERS.SEND_VERIFICATION_EMAIL), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: e, purchaseOption: LOGIN_FLOW_PURCHASE_OPTION }),
      });
      const data = await res.json();
      if (!data.success) {
        setErr(data.message || "Could not send code");
        return;
      }
      navigation.navigate("LoginOtp", { email: e });
    } catch {
      setErr("Network error");
    } finally {
      setBusy(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          onPress={() => navigation.goBack()}
          style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.75 }]}
        >
          <Ionicons name="chevron-back" size={26} color="#201e1e" />
        </Pressable>

        <Text style={styles.title}>Welcome back, {previewName}</Text>
        <Text style={styles.desc}>Enter your email to continue</Text>

        <View style={styles.card}>
          <LinearGradient
            colors={["#023f3c", "#025249", "#028274"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.cardHero}
          >
            <Image source={{ uri: WATCH_CARD_IMAGE }} style={styles.cardHeroImg} resizeMode="cover" />
          </LinearGradient>
          <View style={styles.cardBody}>
            <Text style={styles.cardTitle}>Rolex Submariner</Text>
            <Text style={styles.cardSub}>Last secured: Today, 9:15 AM</Text>
          </View>
        </View>

        <TextInput
          value={email}
          onChangeText={(t) => {
            setEmail(t);
            if (err) setErr("");
          }}
          placeholder="name@example.com"
          placeholderTextColor="#21212180"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          style={styles.input}
          accessibilityLabel="Email"
        />
        {err ? <Text style={styles.err}>{err}</Text> : null}

        <Pressable
          style={({ pressed }) => [styles.primary, (!emailOk || busy) && styles.primaryOff, pressed && emailOk && !busy && { opacity: 0.92 }]}
          disabled={!emailOk || busy}
          onPress={onContinue}
        >
          {busy ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.primaryTxt}>Continue</Text>
          )}
        </Pressable>

        <View style={styles.orWrap}>
          <View style={styles.orLineF} />
          <Text style={styles.orTxt}>or</Text>
          <View style={styles.orLineF} />
        </View>

        <Pressable
          style={({ pressed }) => [styles.appleBtn, pressed && { opacity: 0.92 }]}
          onPress={() => Alert.alert("Coming soon", "Sign in with Apple is not available yet.")}
        >
          <Ionicons name="logo-apple" size={20} color="#fff" />
          <Text style={styles.appleTxt}>Continue with Apple</Text>
        </Pressable>

        <Text style={styles.footer}>
          <Text style={styles.footerMuted}>Don&apos;t have an account? </Text>
          <Text
            accessibilityRole="button"
            onPress={() => navigation.navigate("SignupFlow")}
            style={styles.footerLink}
          >
            Create account
          </Text>
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f8f8f8" },
  scroll: {
    paddingHorizontal: 24,
    paddingBottom: 32,
    maxWidth: 420,
    alignSelf: "center",
    width: "100%",
  },
  backBtn: {
    marginTop: 8,
    width: 40,
    height: 40,
    alignItems: "flex-start",
    justifyContent: "center",
  },
  title: {
    marginTop: 20,
    fontSize: 30,
    fontWeight: "400",
    color: "#201e1e",
    lineHeight: 34,
  },
  desc: {
    marginTop: 8,
    fontSize: 14,
    color: "#717182",
    lineHeight: 21,
  },
  card: {
    marginTop: 28,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#17171714",
    backgroundColor: "#fff",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 2,
  },
  cardHero: {
    height: 140,
    width: "100%",
    overflow: "hidden",
  },
  cardHeroImg: { width: "100%", height: "100%", opacity: 0.4 },
  cardBody: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 20, gap: 2 },
  cardTitle: { fontSize: 15, fontWeight: "600", color: "#201e1e" },
  cardSub: { fontSize: 13, color: "#717182" },
  input: {
    marginTop: 26,
    height: 54,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#16161626",
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    fontSize: 14,
    color: "#212121",
  },
  err: { marginTop: 8, color: "#c62828", fontSize: 13 },
  primary: {
    marginTop: 20,
    height: 56,
    borderRadius: 50,
    backgroundColor: "#ba9156",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#ba9156",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 4,
  },
  primaryOff: { opacity: 0.45 },
  primaryTxt: { color: "#fff", fontSize: 16, fontWeight: "600" },
  orWrap: { marginTop: 24, flexDirection: "row", alignItems: "center" },
  orLineF: { flex: 1, height: StyleSheet.hairlineWidth, backgroundColor: "#1717171a" },
  orTxt: {
    paddingHorizontal: 12,
    fontSize: 12,
    color: "#717182",
  },
  appleBtn: {
    marginTop: 20,
    height: 52,
    borderRadius: 50,
    backgroundColor: "#000",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  appleTxt: { color: "#fff", fontSize: 14, fontWeight: "600" },
  footer: { marginTop: 22, textAlign: "center", fontSize: 14, lineHeight: 21 },
  footerMuted: { color: "#717182" },
  footerLink: { color: "#ba9156", fontWeight: "500" },
});
