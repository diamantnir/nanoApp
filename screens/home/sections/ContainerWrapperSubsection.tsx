import { StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { RemoteIcon } from "../../../components/RemoteIcon";
import { images } from "../../../constants/images";
import { Fonts } from "../../../constants/typography";

const ACCENT = "#c79a4d";

const alertItem = {
  title: "Risk Zone Nearby",
  time: "15m ago",
  description: "Medium risk zone detected 0.5km from your location",
  iconSrc: images.container2,
};

export function ContainerWrapperSubsection() {
  const { width } = useWindowDimensions();

  return (
    <View style={styles.wrap}>
      <View
        style={[
          styles.card,
          { width: Math.min(320, Math.min(width, 400) - 32), borderLeftColor: ACCENT },
        ]}
      >
        <View style={styles.row}>
          <View style={[styles.iconWrap, { backgroundColor: ACCENT }]}>
            <RemoteIcon uri={alertItem.iconSrc} width={20} height={20} />
          </View>
          <View style={styles.body}>
            <View style={styles.top}>
              <Text style={styles.label}>{alertItem.title}</Text>
              <Text style={styles.time}>{alertItem.time}</Text>
            </View>
            <Text style={styles.desc} numberOfLines={2}>
              {alertItem.description}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { width: "100%", alignItems: "center" },
  card: {
    flexDirection: "column",
    alignItems: "flex-start",
    minHeight: 96,
    paddingTop: 16,
    paddingRight: 16,
    paddingBottom: 0,
    paddingLeft: 20,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 16,
    borderBottomRightRadius: 16,
    borderBottomLeftRadius: 0,
    borderLeftWidth: 4,
    backgroundColor: "transparent",
  },
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    width: "100%",
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  body: { flex: 1, minWidth: 0, flexDirection: "column", alignItems: "flex-start" },
  top: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    width: "100%",
    gap: 8,
  },
  label: { flex: 1, fontSize: 16, lineHeight: 24, fontFamily: Fonts.titleMedium, color: "#27212e" },
  time: { fontSize: 14, color: "#7a7686", flexShrink: 0 },
  desc: {
    marginTop: 4,
    width: "100%",
    fontSize: 14,
    lineHeight: 20,
    color: "#7a7686",
  },
});
