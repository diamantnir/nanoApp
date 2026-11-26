import { Image, Linking, Modal, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Fonts } from "../constants/typography";
import type { MapMarker } from "../types/mapMarker";
import { RemoteIcon } from "./RemoteIcon";

const ASSET = "https://c.animaapp.com/EdCnNkcmRdoVgf9GBtlZFA/img";

const DEFAULT_SERVICES = [
  "Nano Clear application",
  "Shield refill",
  "Mini Tag pairing",
  "Product pickup",
];

const DEFAULT_SCHEDULE = "Mon–Sat 10:00–20:00 · Sun closed";

function formatDistance(meters?: number | null): string | null {
  if (meters == null || !Number.isFinite(meters)) return null;
  if (meters >= 1000) return `${(meters / 1000).toFixed(1)} km away`;
  return `${Math.round(meters)} m away`;
}

function isOpenNow(hours?: string): boolean {
  if (!hours) return true;
  if (/closed/i.test(hours)) return false;
  const m = hours.match(/until\s+(\d{1,2}):(\d{2})/i);
  if (!m) return /open/i.test(hours);
  const until = Number(m[1]) * 60 + Number(m[2]);
  const now = new Date();
  return now.getHours() * 60 + now.getMinutes() < until;
}

type Props = {
  visible: boolean;
  marker: MapMarker | null;
  distanceMeters?: number | null;
  onClose: () => void;
};

export function DealerDetailsModal({ visible, marker, distanceMeters, onClose }: Props) {
  const insets = useSafeAreaInsets();
  if (!marker) return null;

  const address = marker.dealerAddress?.trim() || marker.subtitle || "—";
  const phone = marker.dealerPhone?.trim();
  const website = marker.dealerWebsite?.trim();
  const schedule = marker.dealerSchedule?.trim() || DEFAULT_SCHEDULE;
  const open = isOpenNow(marker.dealerHours);
  const services = marker.dealerServices?.length ? marker.dealerServices : DEFAULT_SERVICES;
  const dist = formatDistance(distanceMeters);
  const sub = ["Official Nano Clear service point", dist].filter(Boolean).join(" · ");
  const photo = marker.dealerPhoto?.trim();
  const [lng, lat] = marker.coordinate;

  const call = () => {
    if (phone) void Linking.openURL(`tel:${phone}`);
  };
  const openSite = () => {
    if (!website) return;
    const url = /^https?:\/\//i.test(website) ? website : `https://${website}`;
    void Linking.openURL(url);
  };
  const directions = () => {
    void Linking.openURL(
      `https://maps.apple.com/?daddr=${lat},${lng}&q=${encodeURIComponent(marker.label)}`,
    );
  };

  const rows: { label: string; value: string; extra?: string; icon: string; onPress?: () => void }[] = [
    { label: "ADDRESS", value: address, icon: `${ASSET}/frame-3.svg` },
    {
      label: "HOURS",
      value: schedule,
      extra: open ? "Open now" : "Closed",
      icon: `${ASSET}/frame-2.svg`,
    },
    ...(phone
      ? [{ label: "PHONE", value: phone, icon: `${ASSET}/frame-4.svg`, onPress: call }]
      : []),
    ...(website
      ? [{ label: "WEBSITE", value: website.replace(/^https?:\/\//i, ""), icon: `${ASSET}/frame.svg`, onPress: openSite }]
      : []),
  ];

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="fullScreen" onRequestClose={onClose}>
      <View style={styles.root}>
        <ScrollView
          bounces={false}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: Math.max(insets.bottom, 24) + 16 }}
        >
          <View style={[styles.hero, { paddingTop: insets.top + 53 }]}>
            <Pressable
              onPress={onClose}
              style={[styles.backBtn, { top: insets.top + 12 }]}
              accessibilityLabel="Go back"
            >
              <RemoteIcon uri={`${ASSET}/back.svg`} width={38} height={38} />
            </Pressable>
            {photo && !photo.endsWith(".svg") ? (
              <Image source={{ uri: photo }} style={styles.heroPhoto} />
            ) : (
              <RemoteIcon uri={`${ASSET}/icon-2.svg`} width={53} height={53} />
            )}
            <Text style={styles.heroCaption}>Dealer photo</Text>
          </View>

          <View style={styles.sheet}>
            <View style={styles.badge}>
              <RemoteIcon uri={`${ASSET}/icon.svg`} width={13} height={13} />
              <Text style={styles.badgeTxt}>AUTHORIZED DEALER</Text>
            </View>
            <View style={styles.heading}>
              <Text style={styles.name}>{marker.label}</Text>
              <Text style={styles.sub}>{sub}</Text>
            </View>

            <View style={styles.infoCard}>
              {rows.map((row, i) => (
                <Pressable
                  key={row.label}
                  onPress={row.onPress}
                  disabled={!row.onPress}
                  style={[styles.infoRow, i < rows.length - 1 && styles.infoRowBorder]}
                >
                  <RemoteIcon uri={row.icon} width={34} height={34} />
                  <View style={styles.infoCopy}>
                    <Text style={styles.infoLabel}>{row.label}</Text>
                    <Text style={styles.infoValue}>{row.value}</Text>
                    {row.extra ? <Text style={styles.infoExtra}>{row.extra}</Text> : null}
                  </View>
                </Pressable>
              ))}
            </View>

            <Text style={styles.servicesTitle}>Services</Text>
            <View style={styles.tags}>
              {services.map((s) => (
                <View key={s} style={styles.tag}>
                  <View style={styles.tagDot} />
                  <Text style={styles.tagTxt}>{s}</Text>
                </View>
              ))}
            </View>

            <View style={styles.mapCard}>
              <Image
                source={{ uri: `${ASSET}/frame-1.svg` }}
                style={StyleSheet.absoluteFill}
                resizeMode="cover"
              />
              <RemoteIcon uri={`${ASSET}/map-pin---dealer---selected.svg`} width={52} height={52} />
            </View>

            <Pressable style={[styles.cta, styles.ctaFill, !phone && styles.ctaOff]} onPress={call} disabled={!phone}>
              <RemoteIcon uri={`${ASSET}/icon-1.svg`} width={17} height={17} />
              <Text style={styles.ctaFillTxt}>Call Dealer</Text>
            </Pressable>
            <Pressable style={[styles.cta, styles.ctaGhost]} onPress={directions}>
              <RemoteIcon uri={`${ASSET}/icon-3.svg`} width={17} height={17} />
              <Text style={styles.ctaGhostTxt}>Get Directions</Text>
            </Pressable>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#fff" },
  hero: {
    height: 277,
    backgroundColor: "#EEF0ED",
    alignItems: "center",
    gap: 9.5,
  },
  backBtn: {
    position: "absolute",
    left: 15,
    width: 38,
    height: 38,
  },
  heroPhoto: {
    width: 53,
    height: 53,
    borderRadius: 27,
  },
  heroCaption: {
    fontFamily: Fonts.bodyLight,
    fontSize: 11.5,
    color: "#626B68",
  },
  sheet: {
    marginTop: -27,
    backgroundColor: "#fff",
    borderTopLeftRadius: 27,
    borderTopRightRadius: 27,
    paddingHorizontal: 19,
    paddingTop: 27,
    paddingBottom: 31,
    gap: 15,
  },
  badge: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#F5F6F4",
    borderRadius: 999,
    paddingHorizontal: 11.45,
    paddingVertical: 5.73,
  },
  badgeTxt: {
    fontFamily: Fonts.bodyMedium,
    fontSize: 9.5,
    letterSpacing: 0.48,
    color: "#004842",
  },
  heading: { gap: 6 },
  name: {
    fontFamily: Fonts.titleLight,
    fontSize: 24.8,
    color: "#004842",
  },
  sub: {
    fontFamily: Fonts.bodyLight,
    fontSize: 13.4,
    color: "#626B68",
  },
  infoCard: {
    borderRadius: 19,
    borderWidth: 1.15,
    borderColor: "#EEF0ED",
    paddingHorizontal: 17,
    paddingVertical: 4,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
    paddingVertical: 13,
  },
  infoRowBorder: {
    borderBottomWidth: 0.95,
    borderBottomColor: "#EEF0ED",
  },
  infoCopy: { flex: 1, minWidth: 0, gap: 2 },
  infoLabel: {
    fontFamily: Fonts.bodyMedium,
    fontSize: 9.5,
    letterSpacing: 0.48,
    color: "#626B68",
  },
  infoValue: {
    fontFamily: Fonts.body,
    fontSize: 13.4,
    color: "#141A19",
  },
  infoExtra: {
    fontFamily: Fonts.body,
    fontSize: 11.5,
    color: "#004842",
  },
  servicesTitle: {
    fontFamily: Fonts.titleLight,
    fontSize: 17.2,
    color: "#004842",
  },
  tags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: -6,
  },
  tag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderRadius: 999,
    borderWidth: 0.95,
    borderColor: "#EEF0ED",
    backgroundColor: "#fff",
    paddingHorizontal: 13,
    paddingVertical: 8,
  },
  tagDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#004842",
  },
  tagTxt: {
    fontFamily: Fonts.body,
    fontSize: 12.4,
    color: "#141A19",
  },
  mapCard: {
    height: 124,
    borderRadius: 19,
    borderWidth: 1.15,
    borderColor: "#EEF0ED",
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#EEF0ED",
  },
  cta: {
    height: 50,
    borderRadius: 999,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingHorizontal: 17,
  },
  ctaFill: { backgroundColor: "#004842" },
  ctaOff: { opacity: 0.45 },
  ctaGhost: {
    borderWidth: 0.95,
    borderColor: "#004842",
    backgroundColor: "#fff",
  },
  ctaFillTxt: {
    color: "#fff",
    fontFamily: Fonts.body,
    fontSize: 14.3,
  },
  ctaGhostTxt: {
    color: "#141A19",
    fontFamily: Fonts.body,
    fontSize: 14.3,
  },
});
