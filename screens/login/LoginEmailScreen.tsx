import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { API_CONFIG, buildApiUrl } from "../../lib/userApi";
import * as session from "../../lib/session";
import type { RootStackParamList } from "../../navigation/types";
import { LOGIN_FLOW_PURCHASE_OPTION, validateEmail } from "./loginFlowConstants";
import { Fonts } from "../../constants/typography";

/** Hardcoded: skip OTP and log in immediately for this email. */
const OTP_BYPASS_EMAIL = "diamantnir@gmail.com";

type Props = NativeStackScreenProps<RootStackParamList, "LoginEmail">;

export function LoginEmailScreen({ navigation }: Props) {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const emailOk = validateEmail(email.trim());

  const loginBypassOtp = async (e: string) => {
    const selectedWatches = await session.getSelectedWatchIds();
    const res = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.USERS.LOGIN), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: e, password: "qwe123" }),
    });
    const data = await res.json();
    if (!data.success) {
      setErr(data.message || "Could not log in");
      return;
    }
    const u = data.data as Record<string, unknown>;
    const userId = String(u._id ?? u.id ?? "");
    if (!userId) {
      setErr("Invalid response from server");
      return;
    }
    const purchaseOpt =
      (typeof u.purchaseOption === "string" && u.purchaseOption) ||
      (typeof u.purchaseoption === "string" && u.purchaseoption) ||
      LOGIN_FLOW_PURCHASE_OPTION;
    await session.setSession(userId, {
      email: e,
      name: u.name as string,
      firstName: u.name as string,
      lastName: u.lastname as string | undefined,
      dateOfBirth: u.dateofbirth as string | undefined,
      profileImage: u.profilepicture as string | null | undefined,
      purchaseOption: purchaseOpt,
    });
    if (typeof u.token === "string" && u.token) {
      await session.setAuthToken(u.token);
    }
    const loginHeaders = await session.authHeaders();
    for (const wid of selectedWatches) {
      await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.USER_WATCHES.ADD), {
        method: "POST",
        headers: loginHeaders,
        body: JSON.stringify({ userId, watchId: wid }),
      }).catch(() => {});
    }
    await session.setSelectedWatchIds([]);
    navigation.reset({ index: 0, routes: [{ name: "Home" }] });
  };

  const onContinue = async () => {
    const e = email.trim().toLowerCase();
    if (!validateEmail(e)) {
      setErr("Please enter a valid email");
      return;
    }
    setBusy(true);
    setErr("");
    try {
      if (e === OTP_BYPASS_EMAIL) {
        await loginBypassOtp(e);
        return;
      }
      const res = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.USERS.SEND_VERIFICATION_EMAIL), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: e, purchaseOption: LOGIN_FLOW_PURCHASE_OPTION, purpose: "login" }),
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
    <SafeAreaView style={styles.safe} edges={["top", "bottom"]}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          onPress={() => navigation.goBack()}
          style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.75 }]}
        >
          <Ionicons name="chevron-back" size={24} color="#201e1e" />
        </Pressable>

        <Text style={styles.title}>Welcome back</Text>
        <Text style={styles.desc}>Enter your email to continue</Text>

        <View style={styles.form}>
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
            accessibilityLabel="Email address"
          />

          {err ? <Text style={styles.err}>{err}</Text> : null}

          <Pressable
            style={({ pressed }) => [
              styles.primary,
              (!emailOk || busy) && styles.primaryOff,
              pressed && emailOk && !busy && { opacity: 0.92 },
            ]}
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
            <View style={styles.orLine} />
            <Text style={styles.orTxt}>Or</Text>
            <View style={styles.orLine} />
          </View>

          <Pressable
            style={({ pressed }) => [styles.appleBtn, pressed && { opacity: 0.92 }]}
            onPress={() => Alert.alert("Coming soon", "Sign in with Apple is not available yet.")}
          >
            <Ionicons name="logo-apple" size={20} color="#fff" />
            <Text style={styles.appleTxt}>Continue with Apple</Text>
          </Pressable>

          <Text style={styles.footer}>
            <Text style={styles.footerMuted}>{"Don't have an account? "}</Text>
            <Text
              accessibilityRole="button"
              onPress={() => navigation.navigate("SignupFlow")}
              style={styles.footerLink}
            >
              Create account
            </Text>
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#f8f8f8",
  },
  scroll: {
    paddingHorizontal: 24,
    paddingBottom: 40,
    maxWidth: 420,
    alignSelf: "center",
    width: "100%",
  },
  backBtn: {
    marginTop: 12,
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    marginTop: 32,
    fontSize: 30,
    fontFamily: Fonts.title,
    color: "#201e1e",
    lineHeight: 34,
  },
  desc: {
    marginTop: 8,
    fontSize: 16,
    color: "#717182",
    lineHeight: 22,
  },
  form: {
    marginTop: 32,
    gap: 0,
  },
  input: {
    height: 54,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#16161626",
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    fontSize: 16,
    color: "#212121",
  },
  err: {
    marginTop: 8,
    color: "#c62828",
    fontSize: 13,
  },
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
  primaryOff: {
    opacity: 0.45,
    shadowOpacity: 0,
    elevation: 0,
  },
  primaryTxt: {
    color: "#fff",
    fontSize: 16,
    fontFamily: Fonts.bodyMedium,
  },
  orWrap: {
    marginTop: 24,
    flexDirection: "row",
    alignItems: "center",
  },
  orLine: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#1717171a",
  },
  orTxt: {
    paddingHorizontal: 12,
    fontSize: 16,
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
  appleTxt: {
    color: "#fff",
    fontSize: 16,
    fontFamily: Fonts.bodyMedium,
  },
  footer: {
    marginTop: 22,
    textAlign: "center",
    fontSize: 14,
    lineHeight: 21,
  },
  footerMuted: {
    color: "#717182",
  },
  footerLink: {
    color: "#ba9156",
    fontFamily: Fonts.bodyMedium,
  },
});
