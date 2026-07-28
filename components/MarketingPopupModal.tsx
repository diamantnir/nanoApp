import { Image, Modal, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import type { MarketingPopup } from "../hooks/usePopup";
import { Fonts } from "../constants/typography";

type Props = {
  visible: boolean;
  popup: MarketingPopup | null;
  onClose: () => void;
};

export function MarketingPopupModal({ visible, popup, onClose }: Props) {
  if (!popup) return null;
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable style={styles.sheet} onPress={(e) => e.stopPropagation()}>
          <Pressable style={styles.closeX} onPress={onClose}>
            <Text style={styles.closeXT}>×</Text>
          </Pressable>
          <View style={styles.handle} />
          <ScrollView showsVerticalScrollIndicator={false}>
            <Image source={{ uri: popup.image }} style={styles.hero} resizeMode="cover" />
            <View style={styles.body}>
              <Text style={styles.title}>{popup.name}</Text>
              <Text style={styles.desc}>{popup.text}</Text>
              <Pressable style={styles.cta} onPress={onClose}>
                <Text style={styles.ctaText}>OK</Text>
              </Pressable>
            </View>
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.15)",
    justifyContent: "flex-end",
  },
  sheet: {
    backgroundColor: "#282931",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    maxHeight: "85%",
    overflow: "hidden",
  },
  closeX: {
    position: "absolute",
    top: 12,
    left: 12,
    zIndex: 2,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  closeXT: { color: "#fff", fontSize: 22, lineHeight: 24 },
  handle: {
    alignSelf: "center",
    width: 40,
    height: 5,
    borderRadius: 3,
    backgroundColor: "rgba(228,229,234,0.2)",
    marginTop: 10,
    marginBottom: 6,
  },
  hero: { width: "100%", height: 200, backgroundColor: "#333" },
  body: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    marginTop: -24,
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 32,
  },
  title: {
    fontSize: 20,
    fontFamily: Fonts.titleBold,
    color: "#282931",
    textAlign: "center",
    marginBottom: 8,
  },
  desc: { fontSize: 14, color: "#282931", lineHeight: 20, textAlign: "center", marginBottom: 20 },
  cta: {
    alignSelf: "center",
    backgroundColor: "#282931",
    paddingHorizontal: 40,
    paddingVertical: 14,
    borderRadius: 50,
  },
  ctaText: { color: "#fff", fontFamily: Fonts.bodyMedium, fontSize: 16 },
});
