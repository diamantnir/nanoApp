import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  NativeSyntheticEvent,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TextInputKeyPressEventData,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { API_CONFIG, buildApiUrl } from "../../lib/userApi";
import * as session from "../../lib/session";
import type { RootStackParamList } from "../../navigation/types";
import { LOGIN_FLOW_PURCHASE_OPTION } from "./loginFlowConstants";

const OTP_LEN = 6;

type Props = NativeStackScreenProps<RootStackParamList, "LoginOtp">;

export function LoginOtpScreen({ navigation, route }: Props) {
  const email = route.params.email.toLowerCase();
  const [digits, setDigits] = useState<string[]>(() => Array(OTP_LEN).fill(""));
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [resendLeft, setResendLeft] = useState(27);
  const inputs = useRef<(TextInput | null)[]>([]);

  const code = digits.join("");

  useEffect(() => {
    const id = setInterval(() => {
      setResendLeft((s) => (s <= 1 ? 0 : s - 1));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const completeLogin = useCallback(
    async (verificationCode: string) => {
      if (verificationCode.length !== OTP_LEN) return;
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
        for (const wid of selectedWatches) {
          await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.USER_WATCHES.ADD), {
            method: "POST",
            headers: { "Content-Type": "application/json" },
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
    if (code.length !== OTP_LEN) {
      setErr("Enter all 6 digits");
      return;
    }
    void completeLogin(code);
  };

  const setAt = (i: number, ch: string) => {
    const d = ch.replace(/\D/g, "").slice(-1);
    const next = [...digits];
    next[i] = d;
    setDigits(next);
    if (err) setErr("");
    if (d && i < OTP_LEN - 1) inputs.current[i + 1]?.focus();
  };

  const onKeyPress = (i: number, e: NativeSyntheticEvent<TextInputKeyPressEventData>) => {
    if (e.nativeEvent.key !== "Backspace") return;
    if (digits[i]) return;
    if (i > 0) inputs.current[i - 1]?.focus();
  };

  const resend = async () => {
    if (resendLeft > 0 || busy) return;
    setBusy(true);
    setErr("");
    try {
      const res = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.USERS.SEND_VERIFICATION_EMAIL), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, purchaseOption: LOGIN_FLOW_PURCHASE_OPTION }),
      });
      const data = await res.json();
      if (!data.success) {
        setErr(data.message || "Could not resend");
        return;
      }
      setResendLeft(27);
      setDigits(Array(OTP_LEN).fill(""));
      inputs.current[0]?.focus();
    } catch {
      setErr("Network error");
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    const t = setTimeout(() => inputs.current[0]?.focus(), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <View style={styles.inner}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          onPress={() => navigation.goBack()}
          style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.75 }]}
        >
          <Ionicons name="chevron-back" size={26} color="#201e1e" />
        </Pressable>

        <Text style={styles.title}>Enter the 6-digit code</Text>
        <Text style={styles.desc}>
          Sent to <Text style={styles.emailEm}>{email}</Text>
        </Text>

        <View style={styles.badge}>
          <Ionicons name="checkmark-circle" size={14} color="#ba9156" style={styles.badgeIcon} />
          <Text style={styles.badgeTxt}>Verified Nano Clear customer</Text>
        </View>

        <View style={styles.otpRow}>
          {digits.map((d, i) => (
            <TextInput
              key={`o-${i}`}
              ref={(r) => {
                inputs.current[i] = r;
              }}
              value={d}
              onChangeText={(t) => setAt(i, t)}
              onKeyPress={(e) => onKeyPress(i, e)}
              keyboardType="number-pad"
              maxLength={1}
              textAlign="center"
              style={styles.otpCell}
              editable={!busy}
              accessibilityLabel={`Digit ${i + 1}`}
            />
          ))}
        </View>

        {err ? <Text style={styles.err}>{err}</Text> : null}

        <Pressable
          style={({ pressed }) => [
            styles.verify,
            (code.length !== OTP_LEN || busy) && styles.verifyOff,
            pressed && code.length === OTP_LEN && !busy && { opacity: 0.92 },
          ]}
          disabled={code.length !== OTP_LEN || busy}
          onPress={onVerify}
        >
          {busy ? <ActivityIndicator color="#fff" /> : <Text style={styles.verifyTxt}>Continue</Text>}
        </Pressable>

        <Pressable
          onPress={resend}
          disabled={resendLeft > 0 || busy}
          style={({ pressed }) => [styles.resend, (resendLeft > 0 || busy) && styles.resendOff, pressed && resendLeft === 0 && !busy && { opacity: 0.8 }]}
        >
          <Text style={styles.resendTxt}>{resendLeft > 0 ? `Resend code in ${resendLeft}s` : "Resend code"}</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f3f3f3" },
  inner: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 8,
    maxWidth: 420,
    alignSelf: "center",
    width: "100%",
  },
  backBtn: {
    width: 40,
    height: 40,
    alignItems: "flex-start",
    justifyContent: "center",
    marginBottom: 16,
  },
  title: {
    fontSize: 30,
    fontWeight: "400",
    color: "#201e1e",
    lineHeight: 34,
  },
  desc: { marginTop: 8, fontSize: 14, color: "#717182", lineHeight: 21 },
  emailEm: { fontWeight: "600", color: "#201e1e" },
  badge: {
    marginTop: 16,
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ba91561a",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  badgeIcon: { marginRight: 6 },
  badgeTxt: { fontSize: 12, fontWeight: "500", color: "#ba9156" },
  otpRow: {
    marginTop: 28,
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 6,
  },
  otpCell: {
    flex: 1,
    maxWidth: 48,
    height: 55,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#16161626",
    backgroundColor: "#fff",
    fontSize: 18,
    fontWeight: "600",
    color: "#201e1e",
  },
  err: { marginTop: 12, color: "#c62828", fontSize: 13 },
  verify: {
    marginTop: 20,
    height: 52,
    borderRadius: 50,
    backgroundColor: "#ba9156",
    alignItems: "center",
    justifyContent: "center",
  },
  verifyOff: { opacity: 0.45 },
  verifyTxt: { color: "#fff", fontSize: 16, fontWeight: "600" },
  resend: { marginTop: 16, alignSelf: "center", paddingVertical: 8 },
  resendOff: { opacity: 0.5 },
  resendTxt: { fontSize: 14, color: "#717182" },
});
