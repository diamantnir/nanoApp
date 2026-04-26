import { StyleSheet, Text, View } from "react-native";
import { RemoteIcon } from "../../../components/RemoteIcon";
import { images } from "../../../constants/images";

const alertItem = {
  title: "Risk Zone Nearby",
  time: "15m ago",
  description: "Medium risk zone detected 0.5km from your location",
  iconSrc: images.container2,
};

export function ContainerWrapperSubsection() {
  return (
    <View style={styles.wrap}>
      <View style={styles.card}>
        <RemoteIcon uri={alertItem.iconSrc} width={40} height={40} />
        <View style={styles.body}>
          <View style={styles.top}>
            <Text style={styles.label}>{alertItem.title}</Text>
            <Text style={styles.time}>{alertItem.time}</Text>
          </View>
          <Text style={styles.desc}>{alertItem.description}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { width: "100%" },
  card: {
    borderRadius: 16,
    borderTopRightRadius: 16,
    borderBottomRightRadius: 16,
    borderLeftWidth: 4,
    borderLeftColor: "#ba9156",
    backgroundColor: "rgba(186, 145, 86, 0.05)",
    padding: 16,
    paddingLeft: 20,
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  body: { flex: 1, minWidth: 0 },
  top: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  label: { fontSize: 16, lineHeight: 20, fontWeight: "500", color: "#1c1c1c" },
  time: { fontSize: 12, color: "#717182" },
  desc: { marginTop: 4, maxWidth: 200, fontSize: 14, lineHeight: 20, color: "#717182" },
});
