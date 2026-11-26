import type { ReactNode } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { Fonts } from "../../constants/typography";

export const INSURANCE_STEPS = 4;

export const Ins = {
  green: "#004842",
  greenDeep: "#003935",
  ink: "#141a19",
  muted: "#626b68",
  mist: "#f5f6f4",
  track: "rgba(20,26,25,0.1)",
  line: "rgba(20,26,25,0.08)",
  white: "#ffffff",
  danger: "#9b3b22",
  selected: "rgba(0,72,66,0.08)",
};

export function InsuranceScreen({ children }: { children: ReactNode }) {
  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

export function QuestionHeader({
  step,
  onBack,
  label,
}: {
  step?: number;
  onBack: () => void;
  label?: string;
}) {
  return (
    <View style={styles.header}>
      <Pressable onPress={onBack} style={styles.back} accessibilityRole="button" accessibilityLabel="Go back">
        <Ionicons name="chevron-back" size={16} color={Ins.muted} />
        <Text style={styles.backTxt}>Back</Text>
      </Pressable>
      <Text style={styles.step}>{label ?? `QUESTION ${step} OF ${INSURANCE_STEPS}`}</Text>
    </View>
  );
}

export function ProgressBar({ step, complete }: { step: number; complete?: boolean }) {
  const width = `${complete ? 100 : Math.max(0, Math.min(100, (step / INSURANCE_STEPS) * 100))}%`;
  return (
    <View
      style={styles.track}
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: INSURANCE_STEPS, now: step }}
    >
      <View style={[styles.fill, { width }]} />
    </View>
  );
}

export function Eyebrow({ children, tone = "green" }: { children: string; tone?: "green" | "muted" | "white" }) {
  return (
    <Text style={[styles.eyebrow, tone === "muted" && styles.eyebrowMuted, tone === "white" && styles.eyebrowWhite]}>
      {children}
    </Text>
  );
}

export function PrimaryButton({
  label,
  onPress,
  disabled,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={[styles.primary, disabled && styles.primaryDisabled]}
      accessibilityRole="button"
    >
      <Text style={styles.primaryTxt}>{label}</Text>
    </Pressable>
  );
}

export function OptionCard({
  title,
  description,
  selected,
  onPress,
}: {
  title: string;
  description: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      style={[styles.option, selected ? styles.optionOn : styles.optionOff]}
    >
      <View style={[styles.dot, selected && styles.dotOn]}>
        {selected ? <View style={styles.dotFill} /> : null}
      </View>
      <View style={styles.optionCopy}>
        <Text style={styles.optionTitle}>{title}</Text>
        {description ? <Text style={styles.optionDesc}>{description}</Text> : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Ins.white },
  scroll: { paddingHorizontal: 20, paddingTop: 18, paddingBottom: 120, gap: 16 },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  back: { flexDirection: "row", alignItems: "center", gap: 2, paddingVertical: 4 },
  backTxt: { fontFamily: Fonts.body, fontSize: 13, color: Ins.muted },
  step: { fontFamily: Fonts.bodyMedium, fontSize: 11, letterSpacing: 1.2, color: Ins.muted },
  track: { height: 4, borderRadius: 2, backgroundColor: Ins.track, overflow: "hidden" },
  fill: { height: 4, borderRadius: 2, backgroundColor: Ins.green },
  eyebrow: { fontFamily: Fonts.bodyMedium, fontSize: 11, letterSpacing: 1.2, color: Ins.green },
  eyebrowMuted: { color: Ins.muted },
  eyebrowWhite: { color: "rgba(255,255,255,0.7)" },
  primary: {
    height: 52,
    borderRadius: 999,
    backgroundColor: Ins.greenDeep,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryDisabled: { opacity: 0.4 },
  primaryTxt: { fontFamily: Fonts.body, fontSize: 15, color: Ins.white },
  option: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1.5,
  },
  optionOn: { borderColor: Ins.green, backgroundColor: Ins.selected },
  optionOff: { borderColor: "transparent", backgroundColor: Ins.mist },
  dot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: "rgba(98,107,104,0.5)",
    backgroundColor: Ins.white,
    alignItems: "center",
    justifyContent: "center",
  },
  dotOn: { borderColor: Ins.green },
  dotFill: { width: 10, height: 10, borderRadius: 5, backgroundColor: Ins.green },
  optionCopy: { flex: 1, gap: 2 },
  optionTitle: { fontFamily: Fonts.body, fontSize: 15, color: Ins.ink },
  optionDesc: { fontFamily: Fonts.bodyLight, fontSize: 13, color: Ins.muted },
});
