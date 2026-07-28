import { Image, Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { Fonts } from "../constants/typography";

export type RemoveWatchPopupTarget = {
  id: string;
  name: string;
  image: string;
};

type Props = {
  visible: boolean;
  watch: RemoveWatchPopupTarget | null;
  onKeep: () => void;
  onRemove: () => void;
};

export function RemoveWatchPopupModal({ visible, watch, onKeep, onRemove }: Props) {
  if (!watch) return null;

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onKeep}>
      <Pressable style={styles.overlay} onPress={onKeep}>
        <Pressable style={styles.card} onPress={() => {}}>
          <View style={styles.pill} />

          <View style={styles.watchPreview}>
            <Image source={{ uri: watch.image }} style={styles.watchImg} resizeMode="contain" />
            <Text style={styles.watchName} numberOfLines={2}>
              {watch.name}
            </Text>
          </View>

          <Text style={styles.title}>Remove this watch?</Text>

          <Text style={styles.description}>
            <Text style={styles.descriptionBold}>{watch.name}</Text>
            {" will be removed from your collection and will no longer appear in your watch tracking."}
          </Text>

          <Text style={styles.note}>You can add it again at any time.</Text>

          <Pressable
            style={({ pressed }) => [styles.keepBtn, pressed && { opacity: 0.9 }]}
            onPress={onKeep}
          >
            <Text style={styles.keepBtnTxt}>Keep Watch</Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [styles.removeBtn, pressed && { opacity: 0.85 }]}
            onPress={onRemove}
          >
            <Text style={styles.removeBtnTxt}>Remove Watch</Text>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.35)",
    justifyContent: "center",
    alignItems: "center",
    padding: 28,
  },
  card: {
    width: "100%",
    maxWidth: 420,
    borderRadius: 30,
    backgroundColor: "#f7f7f7",
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 40,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 30,
    elevation: 12,
  },
  pill: {
    width: 36,
    height: 5,
    borderRadius: 3,
    backgroundColor: "#e5e5e5",
  },
  watchPreview: {
    marginTop: 32,
    width: 96,
    alignItems: "center",
    borderRadius: 16,
    backgroundColor: "#f9f8f6",
    paddingHorizontal: 8,
    paddingBottom: 8,
    paddingTop: 0,
  },
  watchImg: {
    width: 52,
    height: 90,
    marginTop: -10,
  },
  watchName: {
    marginTop: 6,
    fontSize: 12,
    fontFamily: Fonts.bodyMedium,
    color: "#111",
    textAlign: "center",
    lineHeight: 18,
  },
  title: {
    marginTop: 28,
    fontSize: 22,
    fontFamily: Fonts.bodyMedium,
    color: "#111",
    textAlign: "center",
    letterSpacing: -0.66,
    lineHeight: 33,
  },
  description: {
    marginTop: 12,
    maxWidth: 300,
    fontSize: 15,
    fontFamily: Fonts.body,
    color: "#737373",
    textAlign: "center",
    lineHeight: 21,
  },
  descriptionBold: {
    fontFamily: Fonts.bodyMedium,
    color: "#444444",
  },
  note: {
    marginTop: 12,
    fontSize: 13,
    fontFamily: Fonts.body,
    color: "#a3a3a3",
    textAlign: "center",
    lineHeight: 19.5,
    letterSpacing: -0.08,
  },
  keepBtn: {
    marginTop: 32,
    width: "100%",
    minHeight: 52,
    borderRadius: 16,
    backgroundColor: "#024b47",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 14,
  },
  keepBtnTxt: {
    fontSize: 16,
    fontFamily: Fonts.bodyMedium,
    color: "#fff",
    letterSpacing: -0.31,
    lineHeight: 24,
  },
  removeBtn: {
    marginTop: 12,
    width: "100%",
    minHeight: 52,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 14,
  },
  removeBtnTxt: {
    fontSize: 16,
    fontFamily: Fonts.bodyMedium,
    color: "#c74444",
    letterSpacing: -0.31,
    lineHeight: 24,
  },
});
