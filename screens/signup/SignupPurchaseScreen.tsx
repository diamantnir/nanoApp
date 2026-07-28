import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RemoteIcon } from "../../components/RemoteIcon";
import { webAsset } from "../../constants/webOrigin";
import { Fonts } from "../../constants/typography";
import { useSignupFlow } from "./SignupFlowContext";
import { SignupProgress } from "./SignupProgress";
import type { SignupStackParamList } from "./signupNavigation";

/** Maps UI ids to API `purchaseOption` (see PurchaseScreen). */
const OPTIONS = [
  {
    id: "nano-clear-website",
    apiId: "nano-clear-website" as const,
    label: "Nano Clear Official Website",
    featured: true,
    img: webAsset("/brand-logos/screenshot-2025-05-14-at-23-31-12-2.png"),
  },
  {
    id: "amazon",
    apiId: "amazon" as const,
    label: "Amazon",
    featured: false,
    img: webAsset("/brand-logos/social-1.svg"),
  },
  {
    id: "physical",
    apiId: "physical" as const,
    label: "Store",
    featured: false,
    img: webAsset("/brand-logos/store-1.svg"),
  },
  {
    id: "gift",
    apiId: "gift" as const,
    label: "Gift",
    featured: false,
    img: webAsset("/brand-logos/vector-1.svg"),
  },
] as const;

type Props = NativeStackScreenProps<SignupStackParamList, "SignupPurchase">;

export function SignupPurchaseScreen({ navigation }: Props) {
  const { purchaseOption, setPurchaseOption } = useSignupFlow();

  const onSkip = () => {
    setPurchaseOption(null);
    navigation.navigate("SignupProfile");
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <View style={styles.topBar}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backBtn} accessibilityLabel="Go back">
          <Ionicons name="chevron-back" size={26} color="#201e1e" />
        </Pressable>
        <SignupProgress step={1} />
        <View style={styles.spacer} />
      </View>

      <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>
          {"Where did you purchase\nyour Nano Clear?"}
        </Text>

        <Pressable
          style={[
            styles.featured,
            purchaseOption === OPTIONS[0].apiId && styles.featuredOn,
          ]}
          onPress={() => setPurchaseOption(OPTIONS[0].apiId)}
        >
          <RemoteIcon uri={OPTIONS[0].img} width={167} height={20} />
          <Text style={styles.featuredLabel}>{OPTIONS[0].label}</Text>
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

        <View style={styles.orWrap}>
          <View style={styles.orLine} />
          <Text style={styles.orTxt}>Or</Text>
          <View style={styles.orLine} />
        </View>

        <Text style={styles.skipRow}>
          <Text style={styles.skipMuted}>{"Don't have a Nano Clear Product? "}</Text>
          <Text
            accessibilityRole="button"
            onPress={onSkip}
            style={styles.skipLink}
          >
            Skip this step
          </Text>
        </Text>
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
  body: { paddingHorizontal: 24, paddingBottom: 120, paddingTop: 16 },
  title: {
    fontSize: 34,
    fontFamily: Fonts.title,
    color: "#201e1e",
    lineHeight: 36,
    marginBottom: 28,
  },
  featured: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#1717171a",
    backgroundColor: "#fff",
    alignItems: "center",
    paddingVertical: 22,
    paddingHorizontal: 16,
    gap: 10,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
  },
  featuredOn: { borderColor: "#b3874a", backgroundColor: "#fdf8f1" },
  featuredLabel: {
    fontSize: 12,
    color: "#000",
    textAlign: "center",
  },
  row3: { flexDirection: "row", gap: 10, justifyContent: "space-between" },
  small: {
    flex: 1,
    minHeight: 75,
    borderRadius: 12,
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
    fontFamily: Fonts.bodyMedium,
    color: "#000",
    textAlign: "center",
    lineHeight: 14,
  },
  orWrap: {
    marginTop: 28,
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
    fontSize: 14,
    color: "#717182",
  },
  skipRow: {
    marginTop: 16,
    textAlign: "center",
    fontSize: 14,
    lineHeight: 21,
  },
  skipMuted: { color: "#717182" },
  skipLink: { color: "#ba9156", fontFamily: Fonts.bodyMedium },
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
    shadowColor: "#ba9156",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 3,
  },
  continueOff: { opacity: 0.45, shadowOpacity: 0, elevation: 0 },
  continueTxt: { color: "#fff", fontSize: 16, fontFamily: Fonts.bodyMedium },
});
