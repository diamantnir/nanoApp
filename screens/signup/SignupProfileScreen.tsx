import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { API_CONFIG, buildApiUrl } from "../../lib/userApi";
import { Fonts } from "../../constants/typography";
import { useSignupFlow } from "./SignupFlowContext";
import { SignupProgress } from "./SignupProgress";
import type { SignupStackParamList } from "./signupNavigation";

function validateEmail(e: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
}

type Props = NativeStackScreenProps<SignupStackParamList, "SignupProfile">;

export function SignupProfileScreen({ navigation }: Props) {
  const { fullName, email, purchaseOption, setFullName, setEmail } = useSignupFlow();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const onContinue = async () => {
    const name = fullName.trim();
    const em = email.trim().toLowerCase();
    if (!name) {
      setErr("Enter your name");
      return;
    }
    if (!validateEmail(em)) {
      setErr("Enter a valid email");
      return;
    }
    setBusy(true);
    setErr("");
    try {
      const res = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.USERS.SEND_VERIFICATION_EMAIL), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: em, purchaseOption, purpose: "signup" }),
      });
      const data = await res.json();
      if (!data.success) {
        setErr(data.message || "Could not send verification email");
        return;
      }
      setFullName(name);
      setEmail(em);
      navigation.navigate("SignupOtp");
    } catch {
      setErr("Network error");
    } finally {
      setBusy(false);
    }
  };

  const canContinue = fullName.trim().length > 0 && validateEmail(email.trim());

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <View style={styles.topBar}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backBtn} accessibilityLabel="Go back">
          <Ionicons name="chevron-back" size={26} color="#201e1e" />
        </Pressable>
        <SignupProgress step={2} />
        <View style={styles.spacer} />
      </View>

      <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">
        <Text style={styles.fieldLabel}>What should we call you?</Text>
        <TextInput
          value={fullName}
          onChangeText={(t) => {
            setFullName(t);
            if (err) setErr("");
          }}
          placeholder="Full name"
          placeholderTextColor="#21212180"
          style={styles.input}
          accessibilityLabel="Full name"
        />

        <Text style={[styles.fieldLabel, styles.fieldGap]}>Your email address</Text>
        <Text style={styles.hint}>{"We'll send you a verification code"}</Text>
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
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          style={[styles.continue, (!canContinue || busy) && styles.continueOff]}
          disabled={!canContinue || busy}
          onPress={onContinue}
        >
          {busy ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.continueTxt}>Continue</Text>
          )}
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f8f8f8" },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  backBtn: { width: 40, height: 40, justifyContent: "center" },
  spacer: { width: 40 },
  body: { paddingHorizontal: 24, paddingTop: 28, paddingBottom: 120 },
  fieldLabel: {
    fontSize: 30,
    fontFamily: Fonts.title,
    color: "#201e1e",
    lineHeight: 34,
  },
  fieldGap: { marginTop: 32 },
  hint: {
    marginTop: 6,
    fontSize: 14,
    color: "#717182",
    lineHeight: 21,
  },
  input: {
    marginTop: 16,
    height: 47,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#16161626",
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    fontSize: 16,
    color: "#212121",
  },
  err: { marginTop: 16, color: "#c62828", fontSize: 14 },
  footer: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 20,
    paddingBottom: 28,
    paddingTop: 12,
    backgroundColor: "#f8f8f8",
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#e0e0e0",
  },
  continue: {
    height: 52,
    borderRadius: 50,
    backgroundColor: "#ba9156",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#ba9156",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 3,
  },
  continueOff: { opacity: 0.45, shadowOpacity: 0, elevation: 0 },
  continueTxt: { color: "#fff", fontSize: 16, fontFamily: Fonts.bodyMedium },
});
