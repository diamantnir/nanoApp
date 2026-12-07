import { useEffect, useState } from "react";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import { Linking, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Fonts } from "../../constants/typography";
import { buildQuote, formatPercent, formatUsd } from "../../lib/insuranceConfig";
import type { InsuranceStackParamList } from "./insuranceNavigation";
import { useInsurance } from "./InsuranceContext";
import { Eyebrow, Ins, InsuranceScreen, ProgressBar, QuestionHeader } from "./ui";

type Props = NativeStackScreenProps<InsuranceStackParamList, "InsuranceEstimate">;

const coverage = [
  "No deductible on any policy",
  "Worldwide coverage, at home and while traveling",
  "Covers loss, theft, damage and disappearance",
  "Licensed in all 50 states and Washington, DC",
];

const CUBE_COUNT = 7;
const LOAD_MS = 7000;

export function InsuranceEstimateScreen({ navigation }: Props) {
  const { config, watches, area, flightTierId, securityId, resetAnswers } = useInsurance();
  const flight = config.flightTiers.find((tier) => tier.id === flightTierId);
  const security = config.securityOptions.find((option) => option.id === securityId);
  const quote = area && flightTierId && securityId
    ? buildQuote(config, { area, flightTierId, securityId, watches })
    : null;
  const totalValue = watches.reduce((sum, watch) => sum + (watch.value || 0), 0);
  const partner = config.partnerName.trim() || "the insurance partner";
  const quoteUrl = /^https?:\/\/.+/i.test(config.partnerUrl)
    ? config.partnerUrl
    : "https://brite.co/jewelry-insurance/watch-insurance/";
  const factors = [
    area ? config.areaLabels[area] : "",
    flight ? `Flights: ${flight.label}` : "",
    security ? security.label : "",
  ].filter(Boolean);
  const [filledCubes, setFilledCubes] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const step = LOAD_MS / CUBE_COUNT;
    const timers: ReturnType<typeof setTimeout>[] = [];
    for (let i = 1; i <= CUBE_COUNT; i++) {
      timers.push(setTimeout(() => setFilledCubes(i), i * step));
    }
    timers.push(setTimeout(() => setReady(true), LOAD_MS));
    return () => timers.forEach(clearTimeout);
  }, []);

  if (!ready) {
    return (
      <SafeAreaView style={styles.loaderSafe} edges={["top", "left", "right"]}>
        <View style={styles.loader}>
          <Eyebrow>CALCULATING</Eyebrow>
          <Text style={styles.loaderTitle}>Building your estimate</Text>
          <Text style={styles.loaderSub}>Matching your collection and answers to coverage.</Text>
          <View style={styles.cubes} accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: CUBE_COUNT, now: filledCubes }}>
            {Array.from({ length: CUBE_COUNT }, (_, index) => (
              <View key={index} style={[styles.cube, index < filledCubes && styles.cubeOn]} />
            ))}
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <InsuranceScreen>
      <QuestionHeader onBack={() => navigation.goBack()} label="YOUR ESTIMATE" />
      <ProgressBar step={4} complete />
      <View style={styles.copy}>
        <Eyebrow>YOUR ESTIMATE</Eyebrow>
        <Text style={styles.h1}>Estimated yearly insurance for your collection</Text>
      </View>

      {quote ? (
        <View style={styles.priceCard}>
          <Text style={styles.priceKicker}>ESTIMATED ANNUAL PREMIUM</Text>
          <View style={styles.priceRow}>
            <Text style={styles.price}>{formatUsd(quote.annual)}</Text>
            <Text style={styles.per}>/ year</Text>
          </View>
          <Text style={styles.priceSub}>
            About {formatUsd(quote.monthly, 2)} a month for {watches.length}{" "}
            {watches.length === 1 ? "watch" : "watches"} valued at {formatUsd(totalValue)}, an estimated{" "}
            {formatPercent(quote.annualPercent)} of value per year.
          </Text>
        </View>
      ) : (
        <Text style={styles.missing}>Answer the previous questions to see a price.</Text>
      )}

      <Text style={styles.disclaimer}>{config.disclaimer}</Text>

      <View style={styles.list}>
        {watches.map((watch, index) => {
          const line = quote?.lines.find((item) => item.key === watch.key);
          return (
            <View key={watch.key}>
              <View style={styles.row}>
                <View style={styles.rowCopy}>
                  <Text style={styles.rowName} numberOfLines={1}>
                    {[watch.brand, watch.name].filter(Boolean).join(" ")}
                  </Text>
                  <Text style={styles.rowMeta}>
                    {[watch.year, formatUsd(watch.value)].filter(Boolean).join(" · ")}
                  </Text>
                </View>
                <Text style={styles.rowPrice}>{line ? formatUsd(line.annual) : "—"}</Text>
              </View>
              {index < watches.length - 1 ? <View style={styles.rule} /> : null}
            </View>
          );
        })}
      </View>

      <View style={styles.factors}>
        <Text style={styles.factorKicker}>WHAT SHAPED YOUR PRICE</Text>
        <View style={styles.pills}>
          {factors.map((factor) => (
            <View key={factor} style={styles.pill}>
              <Text style={styles.pillTxt}>{factor.toUpperCase()}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.partner}>
        <Text style={styles.partnerKicker}>OUR RECOMMENDATION</Text>
        <Text style={styles.partnerTitle}>Get a real quote from {partner}</Text>
        <Text style={styles.partnerBody}>
          {partner} specializes in jewelry and watch insurance. Your actual premium is set by {partner} after you
          answer their underwriting questions.
        </Text>
        {coverage.map((item) => (
          <View key={item} style={styles.benefit}>
            <Ionicons name="checkmark" size={16} color={Ins.green} />
            <Text style={styles.benefitTxt}>{item}</Text>
          </View>
        ))}
        <Pressable
          onPress={() => {
            Linking.openURL(quoteUrl).catch(() => {});
          }}
          style={styles.quoteBtn}
        >
          <Text style={styles.quoteBtnTxt}>Get my quote from {partner}</Text>
          <Ionicons name="open-outline" size={16} color="#fff" />
        </Pressable>
        <Text style={styles.partnerFine}>
          Nano Clear may receive a referral fee from {partner} when you complete an application through this link, at
          no extra cost to you. Nano Clear is not an insurance agency or broker and does not sell, solicit, or
          negotiate insurance. All coverage decisions and prices come from {partner}.
        </Text>
      </View>

      <Pressable
        onPress={() => {
          resetAnswers();
          navigation.popToTop();
        }}
      >
        <Text style={styles.restart}>Start over</Text>
      </Pressable>
      <Text style={styles.legal}>
        Market values are indicative and may be out of date. Watch brand and model names are trademarks of their
        owners; Nano Clear is not affiliated with them.
      </Text>
    </InsuranceScreen>
  );
}

const styles = StyleSheet.create({
  loaderSafe: { flex: 1, backgroundColor: Ins.white },
  loader: { flex: 1, justifyContent: "center", paddingHorizontal: 28, gap: 10 },
  loaderTitle: { fontFamily: Fonts.titleLight, fontSize: 28, lineHeight: 34, color: Ins.green },
  loaderSub: { fontFamily: Fonts.bodyLight, fontSize: 14, lineHeight: 20, color: Ins.muted, marginBottom: 10 },
  cubes: { flexDirection: "row", alignItems: "center", gap: 8 },
  cube: { width: 28, height: 28, borderRadius: 6, backgroundColor: Ins.mist },
  cubeOn: { backgroundColor: Ins.green },
  copy: { gap: 6 },
  h1: { fontFamily: Fonts.titleLight, fontSize: 28, lineHeight: 34, color: Ins.green },
  priceCard: { backgroundColor: Ins.greenDeep, borderRadius: 22, paddingHorizontal: 20, paddingVertical: 22, gap: 6 },
  priceKicker: { textAlign: "center", fontFamily: Fonts.bodyMedium, fontSize: 11, letterSpacing: 1.2, color: "rgba(255,255,255,0.7)" },
  priceRow: { flexDirection: "row", alignItems: "flex-end", justifyContent: "center", gap: 6 },
  price: { fontFamily: Fonts.titleLight, fontSize: 42, color: "#fff" },
  per: { fontFamily: Fonts.bodyLight, fontSize: 14, color: "rgba(255,255,255,0.7)", marginBottom: 8 },
  priceSub: { textAlign: "center", fontFamily: Fonts.bodyLight, fontSize: 13, lineHeight: 18, color: "rgba(255,255,255,0.85)" },
  missing: { fontFamily: Fonts.body, fontSize: 14, color: Ins.muted },
  disclaimer: { textAlign: "center", fontFamily: Fonts.body, fontSize: 13, lineHeight: 18, color: Ins.ink },
  list: { backgroundColor: Ins.mist, borderRadius: 20, paddingHorizontal: 16 },
  row: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 12 },
  rowCopy: { flex: 1, gap: 2 },
  rowName: { fontFamily: Fonts.body, fontSize: 14, color: Ins.ink },
  rowMeta: { fontFamily: Fonts.bodyLight, fontSize: 12, color: Ins.muted },
  rowPrice: { fontFamily: Fonts.body, fontSize: 14, color: Ins.green },
  rule: { height: StyleSheet.hairlineWidth, backgroundColor: "rgba(20,26,25,0.08)" },
  factors: { gap: 8 },
  factorKicker: { fontFamily: Fonts.bodyMedium, fontSize: 11, letterSpacing: 1.2, color: Ins.muted },
  pills: { flexDirection: "row", flexWrap: "wrap", gap: 6 },
  pill: { backgroundColor: "rgba(0,72,66,0.08)", borderRadius: 999, paddingHorizontal: 8, paddingVertical: 4 },
  pillTxt: { fontFamily: Fonts.bodyMedium, fontSize: 10, letterSpacing: 0.6, color: Ins.green },
  partner: { borderWidth: 1.5, borderColor: Ins.green, borderRadius: 20, padding: 18, gap: 8 },
  partnerKicker: { fontFamily: Fonts.bodyMedium, fontSize: 11, letterSpacing: 1.2, color: Ins.green },
  partnerTitle: { fontFamily: Fonts.titleLight, fontSize: 22, color: Ins.green },
  partnerBody: { fontFamily: Fonts.bodyLight, fontSize: 13, lineHeight: 18, color: Ins.muted },
  benefit: { flexDirection: "row", alignItems: "center", gap: 8 },
  benefitTxt: { flex: 1, fontFamily: Fonts.body, fontSize: 13, color: Ins.ink },
  quoteBtn: {
    marginTop: 6,
    height: 52,
    borderRadius: 999,
    backgroundColor: Ins.greenDeep,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  quoteBtnTxt: { fontFamily: Fonts.body, fontSize: 15, color: "#fff" },
  partnerFine: { fontFamily: Fonts.bodyLight, fontSize: 11, lineHeight: 16, color: Ins.muted },
  restart: { textAlign: "center", fontFamily: Fonts.body, fontSize: 13, color: Ins.green, textDecorationLine: "underline" },
  legal: { fontFamily: Fonts.bodyLight, fontSize: 11, lineHeight: 16, color: Ins.muted },
});
