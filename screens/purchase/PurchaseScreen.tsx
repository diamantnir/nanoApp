import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useState } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { LoadingPassImage } from "../../components/LoadingPassImage";
import { SafeAreaView } from "react-native-safe-area-context";
import { RemoteIcon } from "../../components/RemoteIcon";
import { webAsset } from "../../constants/webOrigin";
import { API_CONFIG, buildApiUrl } from "../../lib/userApi";
import * as session from "../../lib/session";
import type { RootStackParamList } from "../../navigation/types";
import { Fonts } from "../../constants/typography";

type Props = NativeStackScreenProps<RootStackParamList, "Purchase">;

const OPTIONS = [
  { id: "nano-clear-website", label: "Nano Clear Website", img: webAsset("/brand-logos/screenshot-2025-05-14-at-23-31-12-2.png") },
  { id: "amazon", label: "Amazon", img: webAsset("/brand-logos/social-1.svg") },
  { id: "physical", label: "Physical Store", img: webAsset("/brand-logos/store-1.svg") },
  { id: "gift", label: "Gift", img: webAsset("/brand-logos/vector-1.svg") },
  { id: "none", label: "Not Purchased", img: webAsset("/brand-logos/shopping-1.svg") },
] as const;

function validateEmail(e: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
}

export function PurchaseScreen({ navigation }: Props) {
  const [option, setOption] = useState<string>("nano-clear-website");
  const [email, setEmail] = useState("");
  const [guid, setGuid] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [emailErr, setEmailErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [verifyOpen, setVerifyOpen] = useState(false);
  const [notFoundOpen, setNotFoundOpen] = useState(false);
  const [legalOpen, setLegalOpen] = useState<"terms" | "privacy" | null>(null);
  const [legalHtml, setLegalHtml] = useState("");
  const [legalTitle, setLegalTitle] = useState("");
  const [legalLoading, setLegalLoading] = useState(false);

  const emailOk = validateEmail(email);

  const sendVerification = async () => {
    if (!emailOk) {
      setEmailErr("Please enter a valid email address");
      return;
    }
    if (!accepted) return;
    if (!option) {
      setErr("Select a purchase option");
      return;
    }
    setBusy(true);
    setErr("");
    try {
      const res = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.USERS.SEND_VERIFICATION_EMAIL), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, purchaseOption: option, purpose: "signup" }),
      });
      const data = await res.json();
      if (data.success) {
        setVerifyOpen(true);
      } else if (data.message === "User not exist in shopify") {
        setNotFoundOpen(true);
      } else {
        setErr(data.message || "Failed to send verification email");
      }
    } catch {
      setErr("Network error");
    } finally {
      setBusy(false);
    }
  };

  const completeRegistration = async () => {
    if (!emailOk || !accepted || !option) return;
    if (!guid.trim()) {
      setErr("Enter the code from your email");
      return;
    }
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
          verificationCode: guid.trim(),
          name,
          password: "qwe123",
          purchaseOption: option,
        }),
      });
      const data = await res.json();
      if (!data.success) {
        setErr(data.message || "Registration failed");
        return;
      }
      const userId = data.data._id || data.data.id;
      const token = data.data.token;
      await session.setSession(userId, {
        email,
        name: data.data.name,
        firstName: data.data.name,
        lastName: data.data.lastname,
        dateOfBirth: data.data.dateofbirth,
        profileImage: data.data.profilepicture,
        purchaseOption: option,
      });
      if (typeof token === "string" && token) {
        await session.setAuthToken(token);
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
      await session.setShowVerificationPopupFlag();
      setVerifyOpen(false);
      navigation.reset({ index: 0, routes: [{ name: "Home" }] });
    } catch {
      setErr("Network error");
    } finally {
      setBusy(false);
    }
  };

  const loadLegal = async (t: "terms" | "privacy") => {
    setLegalOpen(t);
    setLegalLoading(true);
    setLegalHtml("");
    try {
      const res = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.TERMS_PRIVACY.GET));
      const data = await res.json();
      if (data.success && data.data) {
        const item = data.data.find((x: { type: string }) => x.type === t);
        setLegalTitle(item?.title ?? t);
        setLegalHtml(item?.content ?? "");
      }
    } catch {
      setLegalTitle(t);
      setLegalHtml("Could not load.");
    } finally {
      setLegalLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} hitSlop={12}>
          <Text style={styles.backTxt}>‹</Text>
        </Pressable>
        <RemoteIcon uri={webAsset("/brand-logos/logo.png")} width={186} height={30} />
        <View style={{ width: 24 }} />
      </View>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <Text style={styles.h1}>Where Did you Purchase{"\n"}Your Nano Clear Kit?</Text>
        <View style={styles.optRow}>
          {OPTIONS.map((o) => (
            <Pressable
              key={o.id}
              onPress={() => setOption(o.id)}
              style={[styles.opt, o.id === "nano-clear-website" && styles.optWide, option === o.id && styles.optOn]}
            >
              <RemoteIcon uri={o.img} width={48} height={48} />
              <Text style={styles.optLbl} numberOfLines={2}>
                {o.label}
              </Text>
            </Pressable>
          ))}
        </View>
        <Text style={styles.section}>Login To The System Via Email:</Text>
        <TextInput
          value={email}
          onChangeText={(v) => {
            setEmail(v);
            setEmailErr(v && !validateEmail(v) ? "Please enter a valid email address" : "");
          }}
          placeholder="Your email address*"
          placeholderTextColor="#999"
          keyboardType="email-address"
          autoCapitalize="none"
          style={[styles.input, emailErr ? styles.inputErr : null]}
        />
        {emailErr ? <Text style={styles.inputErrTxt}>{emailErr}</Text> : null}
        <Pressable style={styles.checkRow} onPress={() => setAccepted(!accepted)}>
          <View style={[styles.checkbox, accepted && styles.checkboxOn]} />
          <Text style={styles.checkTxt}>
            I've read and agree with the{" "}
            <Text style={styles.link} onPress={() => loadLegal("terms")}>
              Terms and Conditions
            </Text>{" "}
            and the{" "}
            <Text style={styles.link} onPress={() => loadLegal("privacy")}>
              Privacy Policy
            </Text>
            .
          </Text>
        </Pressable>
        {err ? <Text style={styles.err}>{err}</Text> : null}
        <Pressable
          style={[styles.btn, (!emailOk || !accepted || !option || busy) && styles.btnOff]}
          disabled={!emailOk || !accepted || !option || busy}
          onPress={sendVerification}
        >
          <Text style={styles.btnTxt}>{busy ? "Sending…" : "Login"}</Text>
        </Pressable>
      </ScrollView>

      <Modal visible={verifyOpen} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Check your email</Text>
            <Text style={styles.modalBody}>Enter the verification code we sent you.</Text>
            <TextInput
              value={guid}
              onChangeText={setGuid}
              placeholder="Verification code"
              style={styles.input}
            />
            {err ? <Text style={styles.err}>{err}</Text> : null}
            <Pressable style={styles.btn} disabled={busy} onPress={completeRegistration}>
              <Text style={styles.btnTxt}>{busy ? "Please wait…" : "Complete registration"}</Text>
            </Pressable>
            <Pressable onPress={() => setVerifyOpen(false)}>
              <Text style={styles.link}>Cancel</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      <Modal visible={notFoundOpen} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Account not found</Text>
            <Text style={styles.modalBody}>
              This email is not registered in our Shopify store. Check your email or contact support.
            </Text>
            <Pressable style={styles.btn} onPress={() => setNotFoundOpen(false)}>
              <Text style={styles.btnTxt}>OK</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      <Modal visible={!!legalOpen} animationType="slide">
        <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
          <View style={styles.legalHead}>
            <Pressable onPress={() => setLegalOpen(null)}>
              <Text style={styles.backTxt}>‹ Back</Text>
            </Pressable>
            <Text style={styles.legalTitle} numberOfLines={1}>
              {legalTitle}
            </Text>
            <View style={{ width: 48 }} />
          </View>
          {legalLoading ? (
            <LoadingPassImage size="card" style={{ marginTop: 24 }} />
          ) : (
            <ScrollView contentContainerStyle={{ padding: 16 }}>
              <Text style={styles.legalContent}>{legalHtml}</Text>
            </ScrollView>
          )}
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f8f8f8" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  backTxt: { fontSize: 28, color: "#282931" },
  scroll: { padding: 20, paddingBottom: 48 },
  h1: { fontSize: 22, fontFamily: Fonts.titleSemiBold, color: "#282931", marginBottom: 20 },
  optRow: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 24 },
  opt: {
    width: "30%",
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 8,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "transparent",
  },
  optWide: { width: "100%" },
  optOn: { borderColor: "#282931" },
  optLbl: { fontSize: 10, textAlign: "center", marginTop: 4 },
  section: { fontFamily: Fonts.bodyMedium, marginBottom: 8, color: "#282931" },
  input: {
    borderWidth: 1,
    borderColor: "#16161626",
    borderRadius: 10,
    padding: 12,
    backgroundColor: "#fff",
    marginBottom: 8,
  },
  inputErr: { borderColor: "#c62828" },
  inputErrTxt: { color: "#c62828", fontSize: 12, marginBottom: 8 },
  checkRow: { flexDirection: "row", alignItems: "flex-start", gap: 10, marginVertical: 16 },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: "#16161626",
    marginTop: 2,
  },
  checkboxOn: { backgroundColor: "#282931" },
  checkTxt: { flex: 1, fontSize: 12, color: "#71727a" },
  link: { color: "#282931", textDecorationLine: "underline", fontFamily: Fonts.bodyMedium },
  err: { color: "#c62828", fontSize: 12, textAlign: "center", marginBottom: 8 },
  btn: { backgroundColor: "#ece9e9", borderRadius: 50, paddingVertical: 14, alignItems: "center", marginTop: 8 },
  btnOff: { opacity: 0.5 },
  btnTxt: { fontFamily: Fonts.bodyMedium, color: "#282931", fontSize: 16 },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    padding: 24,
  },
  modalCard: { backgroundColor: "#fff", borderRadius: 16, padding: 20 },
  modalTitle: { fontSize: 18, fontFamily: Fonts.titleBold, marginBottom: 8, color: "#282931" },
  modalBody: { fontSize: 14, color: "#3e3e3e", marginBottom: 12 },
  legalHead: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#eee",
  },
  legalTitle: { fontSize: 16, fontFamily: Fonts.titleSemiBold, flex: 1, textAlign: "center" },
  legalContent: { fontSize: 14, color: "#333", lineHeight: 22 },
});
