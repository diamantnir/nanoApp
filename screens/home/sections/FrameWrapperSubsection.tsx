import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { images } from "../../../constants/images";
import { RemoteIcon } from "../../../components/RemoteIcon";

const watchCards = [
  {
    title: "Land-Dweller",
    subtitleLeft: "Home",
    subtitleRight: "Now",
    imageSrc: images.heroWatch,
  },
  {
    title: "Land-Dweller",
    subtitleLeft: "Home",
    subtitleRight: "Now",
    imageSrc: images.heroWatch,
  },
];

export function FrameWrapperSubsection() {
  return (
    <View style={styles.wrap}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.hScroll}
      >
        {watchCards.map((watch, index) => (
          <View key={`${watch.title}-${index}`} style={styles.card}>
            <Image source={{ uri: watch.imageSrc }} style={styles.thumb} resizeMode="cover" />
            <Text style={styles.title} numberOfLines={1}>
              {watch.title}
            </Text>
            <View style={styles.subRow}>
              <Text style={styles.sub}>{watch.subtitleLeft}</Text>
              <View style={styles.dot} />
              <Text style={styles.sub}>{watch.subtitleRight}</Text>
            </View>
          </View>
        ))}
        <View style={[styles.card, styles.addCard]}>
          <RemoteIcon uri={images.plusOutline} width={36} height={36} />
          <Text style={styles.addText}>Add Ne</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { width: "100%" },
  hScroll: { paddingHorizontal: 24, paddingBottom: 8, gap: 16, flexDirection: "row" },
  card: {
    width: 120,
    minWidth: 120,
    backgroundColor: "#fff",
    borderRadius: 15,
    paddingHorizontal: 12,
    paddingTop: 0,
    paddingBottom: 12,
    alignItems: "center",
    shadowColor: "#111",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 25,
    elevation: 2,
  },
  addCard: { justifyContent: "center", minHeight: 123, backgroundColor: "#f5efea" },
  thumb: { width: 58, height: 100, marginTop: 0, marginBottom: 4 },
  title: {
    width: "100%",
    textAlign: "center",
    fontSize: 15,
    lineHeight: 30,
    fontWeight: "500",
    color: "#023f3c",
  },
  subRow: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 9 },
  sub: { fontSize: 12, lineHeight: 20, color: "#717182" },
  dot: { width: 3, height: 3, borderRadius: 2, backgroundColor: "#d9d9d9" },
  addText: { marginTop: 8, fontSize: 13, lineHeight: 20, color: "#ba9156" },
});
