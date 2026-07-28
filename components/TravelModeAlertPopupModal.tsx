import { Ionicons } from "@expo/vector-icons";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import Svg, { Path } from "react-native-svg";
import { Fonts } from "../constants/typography";

const GOLD = "#BA9156";

const CONTENT = {
  on: {
    title: "Travel Mode is On",
    description:
      "Active monitoring enabled. Risk zone alerts will appear as you move.",
  },
  off: {
    title: "Travel Mode is Off",
    description:
      "Activate travel mode to monitor your environment and receive risk zone alerts.",
  },
} as const;

function TravelPinIconOff() {
  return (
    <Svg width={32} height={32} viewBox="0 0 32 32" fill="none">
      <Path
        d="M26.6668 13.3334C26.6668 19.9907 19.2815 26.9241 16.8015 29.0654C16.5705 29.2391 16.2892 29.3331 16.0002 29.3331C15.7111 29.3331 15.4299 29.2391 15.1988 29.0654C12.7188 26.9241 5.3335 19.9907 5.3335 13.3334C5.3335 10.5044 6.4573 7.79133 8.45769 5.79094C10.4581 3.79055 13.1712 2.66675 16.0002 2.66675C18.8291 2.66675 21.5422 3.79055 23.5426 5.79094C25.543 7.79133 26.6668 10.5044 26.6668 13.3334Z"
        stroke={GOLD}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M16 17.3333C18.2091 17.3333 20 15.5424 20 13.3333C20 11.1241 18.2091 9.33325 16 9.33325C13.7909 9.33325 12 11.1241 12 13.3333C12 15.5424 13.7909 17.3333 16 17.3333Z"
        stroke={GOLD}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function TravelPinIconOn() {
  return (
    <Svg width={32} height={32} viewBox="0 0 32 32" fill="none">
      <Path
        d="M26.6668 13.3334C26.6668 19.9907 19.2815 26.9241 16.8015 29.0654C16.5705 29.2391 16.2892 29.3331 16.0002 29.3331C15.7111 29.3331 15.4299 29.2391 15.1988 29.0654C12.7188 26.9241 5.3335 19.9907 5.3335 13.3334C5.3335 10.5044 6.4573 7.79133 8.45769 5.79094C10.4581 3.79055 13.1712 2.66675 16.0002 2.66675C18.8291 2.66675 21.5422 3.79055 23.5426 5.79094C25.543 7.79133 26.6668 10.5044 26.6668 13.3334Z"
        stroke="#FFF"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M16 17.3333C18.2091 17.3333 20 15.5424 20 13.3333C20 11.1241 18.2091 9.33325 16 9.33325C13.7909 9.33325 12 11.1241 12 13.3333C12 15.5424 13.7909 17.3333 16 17.3333Z"
        stroke="#FFF"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

type Props = {
  mode: "on" | "off";
  onClose: () => void;
};

/** Travel-mode alert card content. */
export function TravelModeAlertPopup({ mode, onClose }: Props) {
  const content = CONTENT[mode];
  const isOn = mode === "on";

  return (
    <View
      style={[styles.wrap, isOn ? styles.wrapOn : styles.wrapOff]}
      accessibilityRole="alert"
      accessibilityLabel={content.title}
    >
      <Pressable
        style={[styles.closeBtn, isOn ? styles.closeBtnOn : styles.closeBtnOff]}
        onPress={onClose}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel="Close"
      >
        {isOn ? (
          <View style={styles.closeInnerOn}>
            <Ionicons name="close" size={20} color="#fff" />
          </View>
        ) : (
          <View style={styles.closeInnerOff}>
            <Ionicons name="close" size={20} color="#000" />
          </View>
        )}
      </Pressable>

      <View style={[styles.body, isOn ? styles.bodyOn : styles.bodyOff]}>
        <View style={[styles.iconCircle, isOn ? styles.iconCircleOn : styles.iconCircleOff]}>
          {isOn ? <TravelPinIconOn /> : <TravelPinIconOff />}
        </View>
        <Text style={[styles.title, isOn ? styles.titleOn : styles.titleOff]}>
          {content.title}
        </Text>
        <Text style={[styles.description, isOn ? styles.descriptionOn : styles.descriptionOff]}>
          {content.description}
        </Text>
      </View>
    </View>
  );
}

type ModalProps = {
  visible: boolean;
  mode: "on" | "off";
  onClose: () => void;
};

/** Fixed center-screen overlay for travel mode alerts. */
export function TravelModeAlertPopupModal({ visible, mode, onClose }: ModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <View style={overlayStyles.root}>
        <TravelModeAlertPopup mode={mode} onClose={onClose} />
      </View>
    </Modal>
  );
}

const overlayStyles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    backgroundColor: "rgba(0,0,0,0.35)",
  },
});

const styles = StyleSheet.create({
  wrap: {
    width: "100%",
    maxWidth: 336,
    minHeight: 250,
    borderRadius: 20,
    overflow: "hidden",
  },
  wrapOn: {
    backgroundColor: "#000000",
  },
  wrapOff: {
    backgroundColor: "#FFFFFF",
  },
  closeBtn: {
    position: "absolute",
    top: 8,
    right: 8,
    zIndex: 2,
    width: 56,
    height: 56,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 28,
  },
  closeBtnOff: {
    backgroundColor: "#FFFFFF",
  },
  closeBtnOn: {
    backgroundColor: "#000000",
  },
  closeInnerOff: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "#000",
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  closeInnerOn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "#FFFFFF",
    backgroundColor: "#000000",
    alignItems: "center",
    justifyContent: "center",
  },
  body: {
    minHeight: 250,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 28,
  },
  bodyOff: {
    backgroundColor: "#FFFFFF",
  },
  bodyOn: {
    backgroundColor: "#000000",
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 9999,
    alignItems: "center",
    justifyContent: "center",
  },
  iconCircleOff: {
    backgroundColor: "#FFFFFF",
  },
  iconCircleOn: {
    backgroundColor: GOLD,
  },
  title: {
    marginTop: 14,
    fontSize: 22,
    lineHeight: 28,
    fontFamily: Fonts.titleMedium,
    textAlign: "center",
  },
  titleOn: {
    color: "#fff",
  },
  titleOff: {
    color: GOLD,
  },
  description: {
    marginTop: 12,
    maxWidth: 272,
    fontSize: 14,
    fontFamily: Fonts.body,
    textAlign: "center",
  },
  descriptionOn: {
    color: "#fff",
    lineHeight: 20,
  },
  descriptionOff: {
    color: "#717182",
    lineHeight: 22,
  },
});
