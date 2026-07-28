import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Fonts } from "../../constants/typography";
import { useSignupFlow } from "./SignupFlowContext";
import { SignupProgress } from "./SignupProgress";
import type { SignupStackParamList } from "./signupNavigation";

const OPTIONS = [
  { id: "yes" as const, label: "Yes, I do" },
  { id: "not-yet" as const, label: "Not yet" },
];

type Props = NativeStackScreenProps<SignupStackParamList, "SignupNano">;

export function SignupNanoProductScreen({ navigation }: Props) {
  const { ownsNanoClear, setOwnsNanoClear } = useSignupFlow();

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <View style={styles.topBar}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backBtn} accessibilityLabel="Go back">
          <Ionicons name="chevron-back" size={26} color="#201e1e" />
        </Pressable>
        <SignupProgress step={1} />
        <View style={styles.spacer} />
      </View>

      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.title}>
          Do you own any{"\n"}Nano Clear products?
        </Text>
        <Text style={styles.sub}>This helps us tailor your experience</Text>

        <View style={styles.options}>
          {OPTIONS.map((o) => {
            const on = ownsNanoClear === o.id;
            return (
              <Pressable
                key={o.id}
                onPress={() => setOwnsNanoClear(o.id)}
                style={[styles.card, on && styles.cardOn]}
              >
                <Text style={styles.cardLabel}>{o.label}</Text>
                <View style={[styles.radio, on && styles.radioOn]}>
                  {on ? <View style={styles.radioDot} /> : null}
                </View>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          style={[
            styles.continue,
            ownsNanoClear == null && styles.continueOff,
          ]}
          disabled={ownsNanoClear == null}
          onPress={() => navigation.navigate("SignupPurchase")}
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
    fontSize: 36,
    fontFamily: Fonts.title,
    color: "#201e1e",
    lineHeight: 38,
    marginTop: 16,
  },
  sub: { marginTop: 12, fontSize: 14, color: "#717182", lineHeight: 21 },
  options: { marginTop: 32, gap: 16 },
  card: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#1717171a",
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  cardOn: { borderColor: "#b78a49" },
  cardLabel: { fontSize: 16, fontFamily: Fonts.bodyMedium, color: "#201e1e" },
  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#ccc",
    alignItems: "center",
    justifyContent: "center",
  },
  radioOn: { borderColor: "#b78a49" },
  radioDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: "#b78a49" },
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
  continueTxt: { color: "#fff", fontSize: 16, fontFamily: Fonts.bodyMedium },
});
