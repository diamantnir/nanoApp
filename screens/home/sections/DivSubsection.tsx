import { StyleSheet, Text, View } from "react-native";
import { RemoteIcon } from "../../../components/RemoteIcon";
import { images } from "../../../constants/images";

const notification = {
  title: "Weekly Report",
  time: "3h ago",
  description: "Your security report for this week is ready",
  iconSrc: images.container7,
};

export function DivSubsection() {
  return (
    <View style={styles.wrap}>
      <View style={styles.card}>
        <RemoteIcon uri={notification.iconSrc} width={40} height={40} />
        <View style={styles.body}>
          <View style={styles.top}>
            <Text style={styles.label}>{notification.title}</Text>
            <Text style={styles.time}>{notification.time}</Text>
          </View>
          <Text style={styles.desc}>{notification.description}</Text>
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
