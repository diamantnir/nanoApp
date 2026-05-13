import { StyleSheet, Text, View } from "react-native";

type Props = {
  visible: boolean;
};

/**
 * Shown under Travel mode when the user's zone intersects a risk-catalog pin.
 */
export function RiskZoneProximityBanner({ visible }: Props) {
  if (!visible) return null;
  return (
    <View style={styles.card} accessibilityRole="alert">
      <View style={styles.statusRow}>
        <Text style={styles.statusLabel}>Status:</Text>
        <Text style={styles.alertEmphasis}>Alert</Text>
      </View>
      <Text style={styles.body}>Risk Zone Detected Nearby</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    alignSelf: "center",
    width: 300,
    maxWidth: "100%",
    minHeight: 67,
    paddingTop: 15,
    paddingRight: 26,
    paddingBottom: 2,
    paddingLeft: 20,
    flexDirection: "column",
    alignItems: "flex-start",
    gap: 16,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: "#E35A4F",
    backgroundColor: "rgba(227, 90, 79, 0.30)",
    marginTop: 12,
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 6,
  },
  statusLabel: {
    color: "#FFF",
    fontFamily: "Roboto",
    fontSize: 12,
    fontWeight: "500",
    lineHeight: 16,
  },
  alertEmphasis: {
    color: "#E35A4F",
    fontFamily: "Oswald",
    fontSize: 18,
    fontWeight: "500",
    lineHeight: 27,
  },
  body: {
    color: "#FFF",
    fontFamily: "Roboto",
    fontSize: 14,
    fontWeight: "400",
    lineHeight: 20,
  },
});
