import { View, StyleSheet } from "react-native";

type Props = { step: number; total?: number };

/** `step` is 0-based current step; segments `0..step` use active styling. */
export function SignupProgress({ step, total = 4 }: Props) {
  return (
    <View style={styles.row} accessibilityRole="progressbar">
      {Array.from({ length: total }, (_, i) => (
        <View key={i} style={[styles.seg, i <= step ? styles.on : styles.off]} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 8 },
  seg: { height: 4, borderRadius: 2 },
  on: { width: 24, backgroundColor: "#ba9156" },
  off: { width: 7, backgroundColor: "#c9ced6" },
});
