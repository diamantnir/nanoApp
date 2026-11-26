import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import { Fonts } from "../../constants/typography";
import { formatUsd } from "../../lib/insuranceConfig";
import type { InsuranceStackParamList } from "./insuranceNavigation";
import { useInsurance } from "./InsuranceContext";
import { Eyebrow, Ins, InsuranceScreen, PrimaryButton } from "./ui";

type Props = NativeStackScreenProps<InsuranceStackParamList, "InsuranceOverview">;

const steps = [
  { n: "1", title: "Confirm your watches", description: "Year made and value for each piece" },
  { n: "2", title: "Tell us where you live", description: "How close you are to a risk area" },
  { n: "3", title: "Flights and home security", description: "How often you fly, and how the watches are kept" },
];

export function InsuranceOverviewScreen({ navigation }: Props) {
  const { watches, loading, config } = useInsurance();
  const total = watches.reduce((sum, watch) => sum + (watch.value || 0), 0);
  const partner = config.partnerName.trim();

  return (
    <InsuranceScreen>
      <View style={styles.top}>
        <View style={styles.titles}>
          <Eyebrow>PROTECT YOUR COLLECTION</Eyebrow>
          <Text style={styles.h1}>Insurance</Text>
        </View>
        <Ionicons name="shield-checkmark-outline" size={34} color={Ins.green} />
      </View>

      <Text style={styles.headline}>What should insurance for your watches cost?</Text>
      <Text style={styles.lead}>
        Confirm your watches, answer a few quick questions, and see an estimated yearly premium for your collection.
      </Text>

      <View style={styles.valueCard}>
        <Text style={styles.valueKicker}>YOUR COLLECTION</Text>
        <Text style={styles.valueAmt}>{loading ? "…" : formatUsd(total)}</Text>
        <View style={styles.valueMeta}>
          <View style={styles.countPill}>
            <Text style={styles.countTxt}>
              {loading ? "LOADING" : `${watches.length} ${watches.length === 1 ? "WATCH" : "WATCHES"}`}
            </Text>
          </View>
          <Text style={styles.imported}>Imported from My Watches</Text>
        </View>
      </View>

      <View style={styles.how}>
        <Text style={styles.howKicker}>HOW IT WORKS</Text>
        {steps.map((step) => (
          <View key={step.n} style={styles.stepRow}>
            <View style={styles.stepNum}>
              <Text style={styles.stepNumTxt}>{step.n}</Text>
            </View>
            <View style={styles.stepCopy}>
              <Text style={styles.stepTitle}>{step.title}</Text>
              <Text style={styles.stepDesc}>{step.description}</Text>
            </View>
          </View>
        ))}
      </View>

      <PrimaryButton label="Start my estimate" onPress={() => navigation.navigate("InsuranceWatches")} />
      <Text style={styles.fine}>No email needed · Nothing is stored · About one minute</Text>
      <Text style={styles.finer}>
        {partner ? `Real quotes come from our insurance partner, ${partner}` : "Real quotes come from an insurance partner"}
      </Text>
    </InsuranceScreen>
  );
}

const styles = StyleSheet.create({
  top: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  titles: { gap: 4 },
  h1: { fontFamily: Fonts.titleLight, fontSize: 34, color: Ins.green },
  headline: { fontFamily: Fonts.titleLight, fontSize: 28, lineHeight: 34, color: Ins.green },
  lead: { fontFamily: Fonts.bodyLight, fontSize: 14, lineHeight: 20, color: Ins.muted, marginTop: -8 },
  valueCard: { backgroundColor: Ins.greenDeep, borderRadius: 22, padding: 20, gap: 8 },
  valueKicker: { fontFamily: Fonts.bodyMedium, fontSize: 11, letterSpacing: 1.2, color: "#fff" },
  valueAmt: { fontFamily: Fonts.titleLight, fontSize: 44, color: "#fff" },
  valueMeta: { flexDirection: "row", alignItems: "center", gap: 8 },
  countPill: { backgroundColor: "rgba(255,255,255,0.12)", borderRadius: 999, paddingHorizontal: 8, paddingVertical: 4 },
  countTxt: { fontFamily: Fonts.bodyMedium, fontSize: 10, letterSpacing: 0.8, color: "#fff" },
  imported: { flex: 1, fontFamily: Fonts.bodyLight, fontSize: 13, color: "rgba(255,255,255,0.8)" },
  how: { backgroundColor: Ins.mist, borderRadius: 22, padding: 16, gap: 14 },
  howKicker: { fontFamily: Fonts.bodyMedium, fontSize: 11, letterSpacing: 1.2, color: Ins.muted },
  stepRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  stepNum: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  stepNumTxt: { fontFamily: Fonts.titleLight, fontSize: 16, color: Ins.green },
  stepCopy: { flex: 1, gap: 2 },
  stepTitle: { fontFamily: Fonts.body, fontSize: 14, color: Ins.ink },
  stepDesc: { fontFamily: Fonts.bodyLight, fontSize: 12, color: Ins.muted },
  fine: { textAlign: "center", fontFamily: Fonts.bodyLight, fontSize: 12, color: Ins.muted },
  finer: { textAlign: "center", fontFamily: Fonts.bodyLight, fontSize: 11, color: Ins.muted, marginTop: -8 },
});
