import { StyleSheet, Text, View } from "react-native";
import { RemoteIcon } from "../../../components/RemoteIcon";
import { images } from "../../../constants/images";

const alertItem = {
  title: "Travel Mode",
  time: "1h ago",
  description: "Travel mode activated for your trip to Downtown",
  iconSrc: images.container1,
};

export function DivWrapperSubsection() {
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
    backgroundColor: "#f5efea",
    padding: 16,
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  body: { flex: 1, minWidth: 0 },
  top: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  label: { fontSize: 14, lineHeight: 20, fontWeight: "500", color: "#1c1c1c" },
  time: { fontSize: 12, color: "#717182" },
  desc: { marginTop: 4, maxWidth: 200, fontSize: 14, lineHeight: 20, color: "#717182" },
});
