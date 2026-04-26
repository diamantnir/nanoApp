import { StyleSheet, Text, View } from "react-native";
import { RemoteIcon } from "../../../components/RemoteIcon";
import { images } from "../../../constants/images";

const alertItem = {
  title: "System Active",
  time: "2m ago",
  description: "Your security system is now active and monitoring",
  iconSrc: images.container12,
};

export function ContainerSubsection() {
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
    borderLeftColor: "#023f3c",
    backgroundColor: "rgba(2, 63, 60, 0.05)",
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
