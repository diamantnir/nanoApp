import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  View,
  Keyboard,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { OtpCodeInput, OTP_LENGTH } from "../../components/OtpCodeInput";
import { API_CONFIG, buildApiUrl } from "../../lib/userApi";
import * as session from "../../lib/session";
import { Fonts } from "../../constants/typography";
import { useSignupFlow } from "./SignupFlowContext";
import { SignupProgress } from "./SignupProgress";
import type { SignupStackParamList } from "./signupNavigation";

type Props = NativeStackScreenProps<SignupStackParamList, "SignupOtp">;

export function SignupOtpScreen({ navigation }: Props) {
  const { email, fullName, purchaseOption, watchIds, reset } = useSignupFlow();
  const [digits, setDigits] = useState<string[]>(() => Array(OTP_LENGTH).fill(""));
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [resendLeft, setResendLeft] = useState(27);

  const code = digits.join("");

  useEffect(() => {
    const id = setInterval(() => {
      setResendLeft((s) => (s <= 1 ? 0 : s - 1));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const completeSignup = useCallback(
    async (verificationCode: string) => {
      if (!email) return;
      if (verificationCode.length !== OTP_LENGTH) return;
      const name = fullName.trim() || email.split("@")[0];
      setBusy(true);
      setErr("");
      try {
        const res = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.USERS.REGISTER), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: email.trim().toLowerCase(),
            verificationCode,
            name,
            password: "qwe123",
            purchaseOption,
          }),
        });
        const data = await res.json();
        if (!data.success) {
          setErr(data.message || "Registration failed");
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
          purchaseOption;
        await session.setSession(userId, {
          email: email.trim().toLowerCase(),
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
        const signupHeaders = await session.authHeaders();
        for (const wid of watchIds) {
          await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.USER_WATCHES.ADD), {
            method: "POST",
            headers: signupHeaders,
            body: JSON.stringify({ userId, watchId: wid }),
          }).catch(() => {});
        }
        await session.setSelectedWatchIds([]);
        await session.setShowVerificationPopupFlag();
        reset();
        navigation.getParent()?.reset({ index: 0, routes: [{ name: "Home" }] });
      } catch {
        setErr("Network error");
      } finally {
        setBusy(false);
      }
    },
    [email, fullName, purchaseOption, watchIds, navigation, reset],
  );

  const onVerify = () => {
    if (code.length !== OTP_LENGTH) {
      setErr("Enter all 6 digits");
      return;
    }
    void completeSignup(code);
  };

  const resend = async () => {
    if (resendLeft > 0 || busy || !email) return;
    setBusy(true);
    setErr("");
    try {
      const res = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.USERS.RESEND_VERIFICATION_EMAIL), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          purpose: "signup",
        }),
      });
      const data = await res.json();
      if (!data.success) {
        setErr(data.message || "Could not resend");
        return;
      }
      setResendLeft(27);
      setDigits(Array(OTP_LENGTH).fill(""));
    } catch {
      setErr("Network error");
    } finally {
      setBusy(false);
    }
  };

  if (!email) {
    return (
      <SafeAreaView style={styles.safe}>
        <Text style={styles.err}>Missing signup data. Go back and try again.</Text>
        <Pressable onPress={() => navigation.navigate("SignupProfile")}>
          <Text style={styles.link}>Back to profile</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right", "bottom"]}>
      <KeyboardAvoidingView
        style={styles.kav}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={0}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
          <View style={styles.inner}>
            <View style={styles.topBar}>
              <Pressable onPress={() => navigation.goBack()} style={styles.backBtn} accessibilityLabel="Go back">
                <Ionicons name="chevron-back" size={26} color="#201e1e" />
              </Pressable>
              <SignupProgress step={3} />
              <View style={styles.spacer} />
            </View>

            <View style={styles.content}>
              <Text style={styles.title}>Enter the 6-digit code</Text>
              <Text style={styles.desc}>
                {"Sent to "}
                <Text style={styles.emailEm}>{email}</Text>
              </Text>

              <View style={styles.otpWrap}>
                <OtpCodeInput
                  digits={digits}
                  onChange={(next) => {
                    setDigits(next);
                    if (err) setErr("");
                  }}
                  onFilled={(filled) => void completeSignup(filled)}
                  disabled={busy}
                  rowStyle={styles.otpRow}
                  cellStyle={styles.otpCell}
                />
              </View>

              {err ? <Text style={styles.err}>{err}</Text> : null}

              <Text style={styles.resendTxt}>
                {resendLeft > 0 ? `Resend code in ${resendLeft}s` : ""}
              </Text>

              {resendLeft === 0 && (
                <Pressable
                  onPress={resend}
                  disabled={busy}
                  style={({ pressed }) => [styles.resendBtn, pressed && { opacity: 0.75 }]}
                >
                  <Text style={styles.resendLinkTxt}>Resend code</Text>
                </Pressable>
              )}
            </View>

            <View style={styles.footer}>
              <Pressable
                style={[
                  styles.verify,
                  (code.length !== OTP_LENGTH || busy) && styles.verifyOff,
                ]}
                disabled={code.length !== OTP_LENGTH || busy}
                onPress={onVerify}
              >
                {busy ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.verifyTxt}>Enter The App</Text>
                )}
              </Pressable>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f3f3f3" },
  kav: { flex: 1 },
  inner: { flex: 1, maxWidth: 440, alignSelf: "center", width: "100%" },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  backBtn: { width: 40, height: 40, justifyContent: "center" },
  spacer: { width: 40 },
  content: { flex: 1, paddingHorizontal: 32, paddingTop: 28 },
  title: {
    fontSize: 28,
    fontFamily: Fonts.title,
    color: "#201e1e",
    lineHeight: 34,
  },
  desc: { marginTop: 6, fontSize: 16, color: "#717182", lineHeight: 22 },
  emailEm: { fontFamily: Fonts.bodyMedium, color: "#201e1e" },
  otpWrap: { marginTop: 36 },
  otpRow: {},
  otpCell: {},
  err: { marginTop: 12, color: "#c62828", fontSize: 13 },
  link: { marginTop: 12, color: "#ba9156", fontSize: 16 },
  resendTxt: {
    marginTop: 28,
    textAlign: "center",
    fontSize: 14,
    color: "#717182",
    minHeight: 22,
  },
  resendBtn: {
    alignSelf: "center",
    paddingVertical: 8,
    marginTop: 4,
  },
  resendLinkTxt: {
    fontSize: 14,
    color: "#ba9156",
    fontFamily: Fonts.bodyMedium,
  },
  footer: {
    paddingHorizontal: 30,
    paddingBottom: 20,
    paddingTop: 12,
  },
  verify: {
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
  verifyOff: { opacity: 0.45, shadowOpacity: 0, elevation: 0 },
  verifyTxt: { color: "#fff", fontSize: 16, fontFamily: Fonts.bodyMedium },
});
