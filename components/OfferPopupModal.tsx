import { useMemo } from "react";
import { Linking, Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { WebView } from "react-native-webview";
import { Ionicons } from "@expo/vector-icons";
import type { OfferPopupPayload } from "../hooks/useOfferPopup";
import { Fonts } from "../constants/typography";

type Props = {
  visible: boolean;
  offer: OfferPopupPayload | null;
  onClose: () => void;
  onShop: () => void;
};

function videoHtml(videoUrl: string) {
  const src = videoUrl.replace(/"/g, "");
  return `<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"/>
<style>html,body{margin:0;height:100%;background:#f5f6f4}video{width:100%;height:100%;object-fit:cover;background:#f5f6f4}</style>
</head><body><video src="${src}" autoplay muted playsinline webkit-playsinline loop></video></body></html>`;
}

export function OfferPopupModal({ visible, offer, onClose, onShop }: Props) {
  const html = useMemo(() => (offer ? videoHtml(offer.videoUrl) : ""), [offer]);
  if (!offer) return null;

  const shop = () => {
    const url = offer.shopUrl || "https://nanoclear.com";
    onShop();
    Linking.openURL(url).catch(() => {});
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.card}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Close"
            onPress={onClose}
            style={styles.close}
          >
            <Ionicons name="close" size={22} color="#023f3c" />
          </Pressable>

          <View style={styles.video}>
            <WebView
              source={{ html }}
              style={styles.web}
              scrollEnabled={false}
              allowsInlineMediaPlayback
              mediaPlaybackRequiresUserAction={false}
              androidLayerType="hardware"
              originWhitelist={["*"]}
              setSupportMultipleWindows={false}
            />
          </View>

          {offer.eyebrow ? <Text style={styles.eyebrow}>{offer.eyebrow}</Text> : null}
          <Text style={styles.title}>{offer.title}</Text>
          {offer.body ? <Text style={styles.body}>{offer.body}</Text> : null}

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Shop the offer"
            onPress={shop}
            style={({ pressed }) => [styles.shop, pressed && { opacity: 0.9 }]}
          >
            <Text style={styles.shopTxt}>Shop the offer</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Not now"
            onPress={onClose}
            style={styles.later}
          >
            <Text style={styles.laterTxt}>Not now</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  card: {
    width: "100%",
    maxWidth: 345,
    backgroundColor: "#fff",
    borderRadius: 28,
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 20,
    alignItems: "center",
    gap: 12,
  },
  close: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2,
  },
  video: {
    width: 300,
    height: 300,
    maxWidth: "100%",
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: "#f5f6f4",
  },
  web: {
    flex: 1,
    backgroundColor: "#f5f6f4",
  },
  eyebrow: {
    alignSelf: "stretch",
    textAlign: "center",
    fontFamily: Fonts.body,
    fontSize: 12,
    letterSpacing: 1.44,
    color: "#023f3c",
  },
  title: {
    alignSelf: "stretch",
    textAlign: "center",
    fontFamily: Fonts.titleLight,
    fontSize: 26,
    lineHeight: 32,
    color: "#023f3c",
  },
  body: {
    alignSelf: "stretch",
    textAlign: "center",
    fontFamily: Fonts.bodyLight,
    fontSize: 14,
    lineHeight: 20,
    color: "#626b68",
  },
  shop: {
    marginTop: 4,
    height: 52,
    width: "100%",
    borderRadius: 999,
    backgroundColor: "#023f3c",
    alignItems: "center",
    justifyContent: "center",
  },
  shopTxt: {
    color: "#fff",
    fontFamily: Fonts.body,
    fontSize: 15,
  },
  later: {
    height: 40,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  laterTxt: {
    color: "#626b68",
    fontFamily: Fonts.body,
    fontSize: 14,
  },
});
