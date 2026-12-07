import { StyleSheet, Text, View } from "react-native";
import Svg, { Circle, Path } from "react-native-svg";
import { Fonts } from "../constants/typography";

const IDLE = 118.421;
const SELECTED_OUTER = 72.519;
const WHITE_RING = 55.344;
const INNER = 49.618;
const ICON = 22.824;

export function DealerWatchIcon({ color = "#fff" }: { color?: string }) {
  return (
    <Svg width={ICON} height={ICON} viewBox="0 0 23 23" fill="none">
      <Path
        d="M17.1183 11.4122C17.1183 14.5636 14.5636 17.1183 11.4122 17.1183C8.26077 17.1183 5.70605 14.5636 5.70605 11.4122C5.70605 8.26077 8.26077 5.70605 11.4122 5.70605C14.5636 5.70605 17.1183 8.26077 17.1183 11.4122Z"
        stroke={color}
        strokeWidth={1.4313}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M11.4121 9.51013V11.4122L12.3631 12.3632"
        stroke={color}
        strokeWidth={1.4313}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M15.34 7.28484L14.5697 3.43322C14.4827 2.99538 14.2445 2.60207 13.8968 2.32215C13.5491 2.04223 13.114 1.89353 12.6677 1.90208H10.1189C9.67261 1.89353 9.23751 2.04223 8.88978 2.32215C8.54205 2.60207 8.30386 2.99538 8.21689 3.43322L7.4751 7.28484"
        stroke={color}
        strokeWidth={1.4313}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M7.49414 15.5587L8.25496 19.3627C8.34192 19.8006 8.58012 20.1939 8.92784 20.4738C9.27557 20.7537 9.71068 20.9024 10.157 20.8939H12.7438C13.1901 20.9024 13.6252 20.7537 13.9729 20.4738C14.3206 20.1939 14.5588 19.8006 14.6458 19.3627L15.4161 15.5111"
        stroke={color}
        strokeWidth={1.4313}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function WatchDisc() {
  return (
    <View style={styles.disc}>
      <DealerWatchIcon />
    </View>
  );
}

export function DealerHalo({
  label,
  selected,
}: {
  label?: string;
  selected?: boolean;
}) {
  if (selected) {
    return (
      <View style={styles.selectedWrap} collapsable={false}>
        <View style={styles.namePill} collapsable={false}>
          <Text style={styles.namePillText} numberOfLines={1}>
            {label ?? ""}
          </Text>
        </View>
        <View style={styles.selectedStack} collapsable={false}>
          <Svg width={SELECTED_OUTER} height={SELECTED_OUTER} style={StyleSheet.absoluteFill}>
            <Circle
              cx={SELECTED_OUTER / 2}
              cy={SELECTED_OUTER / 2}
              r={SELECTED_OUTER / 2}
              fill="rgba(0, 72, 66, 0.18)"
            />
          </Svg>
          <View style={styles.whiteRing}>
            <WatchDisc />
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.idleWrap} collapsable={false}>
      <Svg width={IDLE} height={IDLE} style={StyleSheet.absoluteFill}>
        <Circle
          cx={IDLE / 2}
          cy={IDLE / 2}
          r={IDLE / 2 - 0.5}
          fill="rgba(0, 72, 66, 0.10)"
          stroke="rgba(0, 72, 66, 0.35)"
          strokeWidth={0.987}
          strokeDasharray="3.2 3.4"
        />
      </Svg>
      <WatchDisc />
    </View>
  );
}

const styles = StyleSheet.create({
  idleWrap: {
    width: IDLE,
    height: IDLE,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
  },
  selectedWrap: {
    width: 260,
    height: 110,
    alignItems: "center",
    justifyContent: "flex-start",
  },
  namePill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5.725,
    maxWidth: 240,
    marginBottom: 6,
    paddingVertical: 4.771,
    paddingHorizontal: 9.542,
    borderRadius: 999,
    backgroundColor: "#004842",
  },
  namePillText: {
    fontFamily: Fonts.body,
    fontSize: 12,
    lineHeight: 16,
    color: "#FFFFFF",
  },
  selectedStack: {
    width: SELECTED_OUTER,
    height: SELECTED_OUTER,
    alignItems: "center",
    justifyContent: "center",
  },
  whiteRing: {
    width: WHITE_RING,
    height: WHITE_RING,
    borderRadius: WHITE_RING / 2,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  disc: {
    width: INNER,
    height: INNER,
    borderRadius: INNER / 2,
    backgroundColor: "#004842",
    alignItems: "center",
    justifyContent: "center",
  },
});
