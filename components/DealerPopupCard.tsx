import { Image, Linking, Pressable, StyleSheet, Text, View } from "react-native";
import { Fonts } from "../constants/typography";
import type { MapMarker } from "../types/mapMarker";
import { RemoteIcon } from "./RemoteIcon";

const ANIMA = "https://c.animaapp.com/5ntE4B6Hsdt82aiA8wUM3g/img";
const PHOTO = `${ANIMA}/photo.svg`;
const CALL_ICON = `${ANIMA}/icon.svg`;
const CLOSE_ICON = `${ANIMA}/close-card.svg`;

function formatDistance(meters?: number | null): string | null {
  if (meters == null || !Number.isFinite(meters)) return null;
  if (meters >= 1000) return `${(meters / 1000).toFixed(1)} km`;
  return `${Math.round(meters)} m`;
}

type Props = {
  marker: MapMarker;
  distanceMeters?: number | null;
  onClose: () => void;
  onDetails?: (marker: MapMarker) => void;
};

export function DealerPopupCard({ marker, distanceMeters, onClose, onDetails }: Props) {
  const address = marker.dealerAddress?.trim();
  const dist = formatDistance(distanceMeters);
  const meta = [address, dist].filter(Boolean).join(" · ");
  const hours = marker.dealerHours?.trim() || "Open until 20:00";
  const phone = marker.dealerPhone?.trim();
  const photo = marker.dealerPhoto?.trim() || PHOTO;

  const call = () => {
    if (!phone) return;
    void Linking.openURL(`tel:${phone}`);
  };

  const details = () => {
    if (onDetails) {
      onDetails(marker);
      return;
    }
    const [lng, lat] = marker.coordinate;
    void Linking.openURL(
      `https://maps.apple.com/?ll=${lat},${lng}&q=${encodeURIComponent(marker.label)}`,
    );
  };

  return (
    <View style={styles.card}>
      <View style={styles.body}>
        <View style={styles.header}>
          {photo.toLowerCase().endsWith(".svg") ? (
            <RemoteIcon uri={photo} width={61} height={61} />
          ) : (
            <Image source={{ uri: photo }} style={styles.photo} resizeMode="cover" />
          )}
          <View style={styles.copy}>
            <Text style={styles.eyebrow}>AUTHORIZED DEALER</Text>
            <Text style={styles.title}>{marker.label}</Text>
            {meta ? <Text style={styles.meta}>{meta}</Text> : null}
            <Text style={styles.hours}>{hours}</Text>
          </View>
        </View>
        <View style={styles.actions}>
          <Pressable
            style={[styles.btn, styles.btnCall, !phone && styles.btnOff]}
            onPress={call}
            disabled={!phone}
          >
            <RemoteIcon uri={CALL_ICON} width={17} height={17} />
            <Text style={styles.btnCallTxt}>Call</Text>
          </Pressable>
          <Pressable style={[styles.btn, styles.btnDetails]} onPress={details}>
            <Text style={styles.btnDetailsTxt}>Details</Text>
          </Pressable>
        </View>
      </View>
      <Pressable
        onPress={onClose}
        style={styles.closeBtn}
        accessibilityRole="button"
        accessibilityLabel="Close card"
      >
        <RemoteIcon uri={CLOSE_ICON} width={31} height={31} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    position: "relative",
    width: 344,
    maxWidth: "92%",
    overflow: "hidden",
    borderRadius: 19,
    borderWidth: 0.95,
    borderColor: "rgba(20, 26, 25, 0.10)",
    backgroundColor: "#fff",
  },
  body: {
    padding: 15.27,
    gap: 13.36,
  },
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 13.36,
    paddingRight: 31,
    overflow: "hidden",
  },
  photo: {
    width: 61.07,
    height: 61.07,
    borderRadius: 13.36,
    backgroundColor: "#F5F6F4",
  },
  copy: {
    flex: 1,
    minWidth: 0,
    gap: 2.86,
  },
  eyebrow: {
    marginTop: -0.95,
    color: "#004842",
    fontFamily: Fonts.bodyMedium,
    fontSize: 9.5,
    letterSpacing: 0.48,
  },
  title: {
    color: "#004842",
    fontFamily: Fonts.titleLight,
    fontSize: 19.1,
  },
  meta: {
    color: "#626B68",
    fontFamily: Fonts.bodyLight,
    fontSize: 12.4,
  },
  hours: {
    color: "#004842",
    fontFamily: Fonts.body,
    fontSize: 11.5,
  },
  actions: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 9.54,
  },
  btn: {
    flex: 1,
    minWidth: 0,
    height: 45.8,
    paddingHorizontal: 17.18,
    borderRadius: 999,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7.63,
  },
  btnCall: {
    borderWidth: 0.95,
    borderColor: "#004842",
    backgroundColor: "#fff",
  },
  btnOff: { opacity: 0.45 },
  btnDetails: { backgroundColor: "#004842" },
  btnCallTxt: {
    color: "#141A19",
    fontFamily: Fonts.body,
    fontSize: 14.3,
  },
  btnDetailsTxt: {
    color: "#fff",
    fontFamily: Fonts.body,
    fontSize: 14.3,
  },
  closeBtn: {
    position: "absolute",
    top: 15,
    right: 15,
    width: 31,
    height: 31,
  },
});
