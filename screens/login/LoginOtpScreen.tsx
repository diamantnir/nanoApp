import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { OtpCodeInput, OTP_LENGTH } from "../../components/OtpCodeInput";
import { API_CONFIG, buildApiUrl } from "../../lib/userApi";
import * as session from "../../lib/session";
import type { RootStackParamList } from "../../navigation/types";
import { LOGIN_FLOW_PURCHASE_OPTION } from "./loginFlowConstants";
import { Fonts } from "../../constants/typography";

const TOTAL_STEPS = 4;

type Props = NativeStackScreenProps<RootStackParamList, "LoginOtp">;

export function LoginOtpScreen({ navigation, route }: Props) {
  const email = route.params.email.toLowerCase();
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

  const completeLogin = useCallback(
    async (verificationCode: string) => {
      if (verificationCode.length !== OTP_LENGTH) return;
      setBusy(true);
      setErr("");
      try {
        const name = email.split("@")[0];
        const selectedWatches = await session.getSelectedWatchIds();
        const res = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.USERS.REGISTER), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email,
            verificationCode,
            name,
            password: "qwe123",
            purchaseOption: LOGIN_FLOW_PURCHASE_OPTION,
          }),
        });
        const data = await res.json();
        if (!data.success) {
          setErr(data.message || "Invalid code");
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
          email,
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
      } catch {
        setErr("Network error");
      } finally {
        setBusy(false);
      }
    },
    [email, navigation],
  );

  const onVerify = () => {
    if (code.length !== OTP_LENGTH) {
      setErr("Enter all 6 digits");
      return;
    }
    void completeLogin(code);
  };

  const resend = async () => {
    if (resendLeft > 0 || busy) return;
    setBusy(true);
    setErr("");
    try {
      const res = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.USERS.RESEND_VERIFICATION_EMAIL), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, purpose: "login" }),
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

  return (
    <SafeAreaView style={styles.safe} edges={["top", "bottom"]}>
      <KeyboardAvoidingView
        style={styles.kav}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={0}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
          <View style={styles.inner}>
            <View style={styles.topBar}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Go back"
                onPress={() => navigation.goBack()}
                style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.75 }]}
              >
                <Ionicons name="chevron-back" size={24} color="#201e1e" />
              </Pressable>

              <View style={styles.progress}>
                {Array.from({ length: TOTAL_STEPS }, (_, i) => (
                  <View key={i} style={styles.progressDot} />
                ))}
              </View>

              <View style={styles.topBarSpacer} />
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
                  onFilled={(filled) => void completeLogin(filled)}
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
                style={({ pressed }) => [
                  styles.verify,
                  (code.length !== OTP_LENGTH || busy) && styles.verifyOff,
                  pressed && code.length === OTP_LENGTH && !busy && { opacity: 0.92 },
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
  safe: {
    flex: 1,
    backgroundColor: "#f3f3f3",
  },
  kav: {
    flex: 1,
  },
  inner: {
    flex: 1,
    maxWidth: 440,
    alignSelf: "center",
    width: "100%",
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 32,
    paddingTop: 8,
    marginBottom: 36,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  progress: {
    flexDirection: "row",
    gap: 8,
  },
  progressDot: {
    width: 24,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#ba9156",
  },
  topBarSpacer: {
    width: 40,
  },
  content: {
    flex: 1,
    paddingHorizontal: 32,
  },
  title: {
    fontSize: 28,
    fontFamily: Fonts.title,
    color: "#201e1e",
    lineHeight: 34,
  },
  desc: {
    marginTop: 6,
    fontSize: 16,
    color: "#717182",
    lineHeight: 22,
  },
  emailEm: {
    fontFamily: Fonts.bodyMedium,
    color: "#201e1e",
  },
  otpWrap: {
    marginTop: 36,
  },
  otpRow: {},
  otpCell: {},
  err: {
    marginTop: 12,
    color: "#c62828",
    fontSize: 13,
  },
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
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 4,
  },
  verifyOff: {
    opacity: 0.45,
    shadowOpacity: 0,
    elevation: 0,
  },
  verifyTxt: {
    color: "#fff",
    fontSize: 16,
    fontFamily: Fonts.bodyMedium,
  },
});
