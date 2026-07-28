import { Pressable, StyleSheet, Text, View } from "react-native";
import Svg, { Path } from "react-native-svg";
import { Fonts } from "../constants/typography";

type Props = {
  visible: boolean;
  riskLabel?: string;
  onPress?: () => void;
};

function WarningIcon() {
  return (
    <Svg width={17} height={17} viewBox="0 0 17 17" fill="none">
      <Path
        d="M15.392 12.7501L9.72531 2.83341C9.60175 2.61539 9.42257 2.43404 9.20604 2.30788C8.98952 2.18171 8.74341 2.11523 8.49281 2.11523C8.24221 2.11523 7.99609 2.18171 7.77957 2.30788C7.56304 2.43404 7.38386 2.61539 7.26031 2.83341L1.59364 12.7501C1.46875 12.9664 1.40326 13.2118 1.40381 13.4616C1.40437 13.7114 1.47094 13.9565 1.59679 14.1723C1.72264 14.388 1.90329 14.5667 2.12042 14.6901C2.33756 14.8135 2.58347 14.8773 2.83322 14.8751H14.1666C14.4151 14.8748 14.6592 14.8092 14.8744 14.6847C15.0895 14.5603 15.2682 14.3814 15.3923 14.1661C15.5165 13.9508 15.5818 13.7066 15.5818 13.458C15.5817 13.2095 15.5162 12.9653 15.392 12.7501Z"
        stroke="#EF4444"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M8.5 6.375V9.20833"
        stroke="#EF4444"
        strokeWidth={1.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M8.5 12.0417H8.50917"
        stroke="#EF4444"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function ChevronIcon() {
  return (
    <Svg width={18} height={18} viewBox="0 0 18 18" fill="none">
      <Path
        d="M6.74805 13.4957L11.2466 8.99711L6.74805 4.49854"
        stroke="#A1A1A1"
        strokeWidth={1.49952}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function TheftZoneEnteredBanner({
  visible,
  riskLabel = "HIGH RISK",
  onPress,
}: Props) {
  if (!visible) return null;

  return (
    <View style={styles.wrap} pointerEvents="box-none">
      <Pressable
        style={({ pressed }) => [styles.card, pressed && onPress && { opacity: 0.88 }]}
        onPress={onPress}
        disabled={!onPress}
        accessibilityRole="alert"
        accessibilityLabel={`Theft zone entered. ${riskLabel}.`}
      >
        <WarningIcon />
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{riskLabel}</Text>
        </View>
        <Text style={styles.message} numberOfLines={1}>
          Theft Zone Entered
        </Text>
        <View style={styles.spacer} />
        <ChevronIcon />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    paddingTop: 14,
    alignItems: "center",
    zIndex: 2,
  },
  card: {
    width: 303,
    height: 42,
    borderRadius: 14,
    borderWidth: 0.672,
    borderColor: "#EF4444",
    backgroundColor: "#141517",
    paddingTop: 12.669,
    paddingRight: 12.669,
    paddingBottom: 0.672,
    paddingLeft: 12.669,
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 3.992,
  },
  badge: {
    height: 20.337,
    paddingTop: 3.013,
    paddingRight: 9.712,
    paddingBottom: 2.324,
    paddingLeft: 8.666,
    justifyContent: "center",
    alignItems: "center",
  },
  badgeText: {
    color: "#EF4444",
    fontFamily: Fonts.bodyBold,
    fontSize: 10,
    lineHeight: 15,
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  message: {
    flexShrink: 1,
    color: "#FFF",
    fontFamily: Fonts.body,
    fontSize: 14,
    lineHeight: 16.5,
    letterSpacing: 0.064,
    marginTop: 1,
  },
  spacer: { flex: 1 },
});
