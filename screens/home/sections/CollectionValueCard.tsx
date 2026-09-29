import { useCallback, useState } from "react";
import {
  Image,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import Svg, { Path } from "react-native-svg";
import { LoadingPassImage } from "../../../components/LoadingPassImage";
import { Fonts } from "../../../constants/typography";
import { getTravelMode } from "../../../lib/travelMode";

const DISCLAIMER_TEXT =
  "The value shown is an estimate based on available market data, model details, condition, and recent comparable sales. Actual resale or insurance value may vary.";

function CollectionValueHelpIcon() {
  return (
    <Svg width={20} height={20} viewBox="0 0 20 20" fill="none">
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M10 17.5V17.5C5.8575 17.5 2.5 14.1425 2.5 10V10C2.5 5.8575 5.8575 2.5 10 2.5V2.5C14.1425 2.5 17.5 5.8575 17.5 10V10C17.5 14.1425 14.1425 17.5 10 17.5Z"
        stroke="#A1A1A1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M9.99992 11.0418V10.8334C9.99992 10.1526 10.4208 9.78342 10.8424 9.50009C11.2541 9.22259 11.6666 8.86092 11.6666 8.19425C11.6666 7.27342 10.9208 6.52759 9.99992 6.52759C9.07909 6.52759 8.33325 7.27342 8.33325 8.19425"
        stroke="#A1A1A1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M9.99909 13.3333C9.88409 13.3333 9.79075 13.4267 9.79159 13.5417C9.79159 13.6567 9.88492 13.75 9.99992 13.75C10.1149 13.75 10.2083 13.6567 10.2083 13.5417C10.2083 13.4267 10.1149 13.3333 9.99909 13.3333"
        stroke="#A1A1A1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

// eslint-disable-next-line @typescript-eslint/no-require-imports
const heroWatchPhoto = require("../../../assets/hero-watch-home.png");

function formatCurrency(n: number): string {
  if (n === 0) return "$0";
  return "$" + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

type Props = {
  totalValue: number;
  topWatchImage: string | null;
  loading: boolean;
  onPressValue?: () => void;
};

export function CollectionValueCard({
  totalValue,
  topWatchImage,
  loading,
  onPressValue,
}: Props) {
  const [disclaimerOpen, setDisclaimerOpen] = useState(false);
  const [travelOn, setTravelOn] = useState(false);
  const watchImageSource = topWatchImage ? { uri: topWatchImage } : heroWatchPhoto;

  useFocusEffect(
    useCallback(() => {
      void getTravelMode().then(setTravelOn);
    }, []),
  );

  return (
    <View style={styles.shell}>
      <View style={styles.card}>
        <View style={styles.left}>
          <View style={styles.labelRow}>
            <Text style={styles.labelLine} numberOfLines={1}>
              Your Collection Value:
            </Text>
            <View
              style={[
                styles.badge,
                travelOn ? styles.badgeProtected : styles.badgeUnprotected,
              ]}
            >
              <Text style={styles.badgeTxt}>
                {travelOn ? "PROTECTED" : "UNPROTECTED"}
              </Text>
            </View>
          </View>

          <View style={styles.valueRow}>
            {loading ? (
              <LoadingPassImage size="inline" style={styles.loader} />
            ) : (
              <View style={styles.valueInner}>
                <Pressable
                  onPress={onPressValue}
                  disabled={!onPressValue}
                  accessibilityRole="button"
                  accessibilityLabel="Open collection value"
                >
                  <Text style={styles.value}>{formatCurrency(totalValue)}</Text>
                </Pressable>
                <Pressable
                  onPress={() => setDisclaimerOpen(true)}
                  hitSlop={8}
                  style={styles.helpBtn}
                  accessibilityRole="button"
                  accessibilityLabel="Collection value disclaimer"
                >
                  <CollectionValueHelpIcon />
                </Pressable>
              </View>
            )}
          </View>
          <View style={styles.sep} />

          <View style={styles.statusRow}>
            <View style={[styles.dot, !travelOn && styles.dotOff]} />
            <Text style={styles.statusTxt}>
              {travelOn ? "Live Protection Active" : "Live Protection Off"}
            </Text>
          </View>
        </View>
      </View>

      <Image
        source={watchImageSource}
        style={styles.watchImg}
        resizeMode="contain"
      />

      <Modal
        visible={disclaimerOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setDisclaimerOpen(false)}
      >
        <Pressable style={styles.disclaimerOverlay} onPress={() => setDisclaimerOpen(false)}>
          <Pressable style={styles.disclaimerCard} onPress={() => {}}>
            <Text style={styles.disclaimerText}>{DISCLAIMER_TEXT}</Text>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

const WATCH_W = 118;
const WATCH_H = 208;
const WATCH_PEEK = 14;

const styles = StyleSheet.create({
  shell: {
    position: "relative",
    paddingTop: WATCH_PEEK,
    overflow: "visible",
  },
  card: {
    borderRadius: 28,
    borderWidth: 1,
    borderColor: "#d8d5d0",
    backgroundColor: "#f8f7f5",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 18,
    elevation: 3,
  },
  left: {
    paddingLeft: 20,
    paddingRight: WATCH_W + 20,
    paddingTop: 14,
    paddingBottom: 18,
  },
  labelRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 6,
  },
  labelLine: {
    fontSize: 12,
    fontFamily: Fonts.titleSemiBold,
    color: "#014d47",
    lineHeight: 18,
  },
  badge: {
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 6,
  },
  badgeProtected: {
    paddingTop: 3.604,
    paddingRight: 11.095,
    paddingBottom: 3.87,
    paddingLeft: 9.982,
    backgroundColor: "#1F8B57",
  },
  badgeUnprotected: {
    paddingTop: 4.604,
    paddingRight: 6.018,
    paddingBottom: 3.396,
    paddingLeft: 7.982,
    backgroundColor: "#EF4444",
  },
  badgeTxt: {
    fontFamily: Fonts.bodyBold,
    fontSize: 9.5,
    lineHeight: 9.5,
    letterSpacing: 0.619,
    textTransform: "uppercase",
    color: "#FFF",
  },
  valueRow: {
    marginTop: 8,
    overflow: "visible",
  },
  valueInner: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 8,
  },
  helpBtn: {
    marginBottom: 8,
  },
  loader: {
    alignSelf: "flex-start",
  },
  disclaimerOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.25)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  disclaimerCard: {
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#ECE9E3",
    backgroundColor: "#FFF",
    paddingHorizontal: 16,
    paddingVertical: 14,
    maxWidth: 320,
    shadowColor: "#111111",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 25,
    elevation: 4,
  },
  disclaimerText: {
    color: "#494949",
    textAlign: "justify",
    fontFamily: Fonts.body,
    fontSize: 12,
    lineHeight: 16,
  },
  value: {
    fontSize: 44,
    fontFamily: Fonts.title,
    color: "#4e4c4c",
    letterSpacing: -1.5,
    lineHeight: 52,
    paddingTop: 2,
  },
  sep: {
    marginTop: 16,
    height: 1,
    backgroundColor: "#d8d5d0",
  },
  statusRow: {
    marginTop: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#23a55a",
  },
  dotOff: {
    backgroundColor: "#EF4444",
  },
  statusTxt: {
    fontSize: 15,
    fontFamily: Fonts.bodyMedium,
    color: "#4e4c4c",
  },
  watchImg: {
    position: "absolute",
    top: -20,
    right: 8,
    width: WATCH_W,
    height: WATCH_H,
  },
});
