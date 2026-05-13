import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RemoteIcon } from "../../components/RemoteIcon";
import { webAsset } from "../../constants/webOrigin";
import { useSignupFlow } from "./SignupFlowContext";
import { SignupProgress } from "./SignupProgress";
import type { SignupStackParamList } from "./signupNavigation";

/** Maps UI ids to API `purchaseOption` (see PurchaseScreen). */
const OPTIONS = [
  {
    id: "nano-clear-website",
    apiId: "nano-clear-website",
    label: "NANO CLEAR",
    sub: "NANO CLEAR OFFICIAL WEBSITE",
    featured: true,
    img: webAsset("/brand-logos/screenshot-2025-05-14-at-23-31-12-2.png"),
  },
  {
    id: "amazon",
    apiId: "amazon",
    label: "Amazon",
    featured: false,
    img: webAsset("/brand-logos/social-1.svg"),
  },
  {
    id: "physical",
    apiId: "physical",
    label: "Physical\nLocation",
    featured: false,
    img: webAsset("/brand-logos/store-1.svg"),
  },
  {
    id: "gift",
    apiId: "gift",
    label: "Gift",
    featured: false,
    img: webAsset("/brand-logos/vector-1.svg"),
  },
] as const;

type Props = NativeStackScreenProps<SignupStackParamList, "SignupPurchase">;

export function SignupPurchaseScreen({ navigation }: Props) {
  const { purchaseOption, setPurchaseOption } = useSignupFlow();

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
        <Text style={styles.title}>
          Where did you purchase{"\n"}your Nano Clear Kit?
        </Text>

        <Pressable
          style={[
            styles.featured,
            purchaseOption === OPTIONS[0].apiId && styles.featuredOn,
          ]}
          onPress={() => setPurchaseOption(OPTIONS[0].apiId)}
        >
          <Text style={styles.featuredTitle}>{OPTIONS[0].label}</Text>
          <Text style={styles.featuredSub}>{OPTIONS[0].sub}</Text>
        </Pressable>

        <View style={styles.row3}>
          {OPTIONS.slice(1).map((o) => {
            const on = purchaseOption === o.apiId;
            return (
              <Pressable
                key={o.id}
                onPress={() => setPurchaseOption(o.apiId)}
                style={[styles.small, on && styles.smallOn]}
              >
                <RemoteIcon uri={o.img} width={26} height={26} />
                <Text style={styles.smallLbl}>{o.label}</Text>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          style={[styles.continue, purchaseOption == null && styles.continueOff]}
          disabled={purchaseOption == null}
          onPress={() => navigation.navigate("SignupProfile")}
        >
          <Text style={styles.continueTxt}>Continue</Text>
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
  body: { paddingHorizontal: 24, paddingBottom: 120 },
  title: {
    fontSize: 30,
    fontWeight: "400",
    color: "#201e1e",
    lineHeight: 34,
    marginTop: 16,
    marginBottom: 24,
  },
  featured: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#1717171a",
    backgroundColor: "#fff",
    alignItems: "center",
    paddingVertical: 22,
    paddingHorizontal: 16,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
  },
  featuredOn: { borderColor: "#b3874a", backgroundColor: "#fdf8f1" },
  featuredTitle: { fontSize: 26, fontWeight: "300", letterSpacing: 1.2, color: "#000" },
  featuredSub: {
    marginTop: 8,
    fontSize: 12,
    fontWeight: "300",
    color: "#000",
    textAlign: "center",
    letterSpacing: 0.6,
  },
  row3: { flexDirection: "row", gap: 10, justifyContent: "space-between" },
  small: {
    flex: 1,
    minHeight: 88,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#1717171a",
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 6,
    gap: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  smallOn: { borderColor: "#b3874a", backgroundColor: "#fdf8f1" },
  smallLbl: {
    fontSize: 11,
    fontWeight: "500",
    color: "#000",
    textAlign: "center",
    lineHeight: 14,
  },
  footer: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    padding: 20,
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
  },
  continueOff: { opacity: 0.45 },
  continueTxt: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
