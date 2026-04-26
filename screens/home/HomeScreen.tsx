import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RemoteIcon } from "../../components/RemoteIcon";
import { images } from "../../constants/images";
import type { RootStackParamList } from "../../navigation/types";
import { GroupSubsection } from "./sections/GroupSubsection";
import { ContainerSubsection } from "./sections/ContainerSubsection";
import { ContainerWrapperSubsection } from "./sections/ContainerWrapperSubsection";
import { DivWrapperSubsection } from "./sections/DivWrapperSubsection";
import { DivSubsection } from "./sections/DivSubsection";
import { FrameWrapperSubsection } from "./sections/FrameWrapperSubsection";

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

export function HomeScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.root} edges={["top", "left", "right"]}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        bounces
      >
        <View style={styles.center}>
          <View style={styles.cardShell}>
            <View style={styles.stickyHeader}>
              <View style={styles.headerRow}>
                <Pressable
                  style={({ pressed }) => [styles.headerIconBtn, pressed && { opacity: 0.6 }]}
                  onPress={() => navigation.navigate("MapDark")}
                  accessibilityLabel="Open menu, go to map"
                >
                  <RemoteIcon uri={images.menu} width={24} height={24} />
                </Pressable>
                <RemoteIcon uri={images.logo} width={186} height={30} />
                <Image
                  source={{ uri: images.avatar }}
                  style={styles.avatar}
                  resizeMode="cover"
                  accessibilityLabel="Profile"
                />
              </View>
              <View style={styles.headerDivider} />
            </View>
            <View style={styles.body}>
              <Text style={styles.welcome}>
                <Text style={styles.welcomeLo}>Welcome </Text>
                <Text style={styles.welcomeHi}>Name</Text>
              </Text>
              <View style={styles.heroBlock}>
                <GroupSubsection />
                <View style={styles.heroWatch} pointerEvents="none">
                  <Image
                    source={{ uri: images.heroWatch }}
                    style={styles.heroWatchImg}
                    resizeMode="cover"
                  />
                </View>
              </View>
              <FrameWrapperSubsection />
              <View style={styles.gap5}>
                <ContainerSubsection />
                <ContainerWrapperSubsection />
                <DivWrapperSubsection />
                <DivSubsection />
              </View>
              <View style={styles.navLinks}>
                <Pressable onPress={() => navigation.navigate("MapDark")} style={styles.linkRow}>
                  <Text style={styles.linkText}>Open travel map (dark)</Text>
                </Pressable>
                <Pressable onPress={() => navigation.navigate("MapLight")} style={styles.linkRow}>
                  <Text style={styles.linkText}>Open travel map (light)</Text>
                </Pressable>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#fcfcfc" },
  scroll: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 32 },
  center: { width: "100%", maxWidth: 393, alignSelf: "center" },
  cardShell: {
    width: "100%",
    overflow: "hidden",
    borderRadius: 28,
    backgroundColor: "#fcfcfc",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.06,
    shadowRadius: 30,
    elevation: 4,
  },
  stickyHeader: { backgroundColor: "#fcfcfc" },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingBottom: 18,
    paddingTop: 8,
  },
  headerIconBtn: { width: 40, height: 40, alignItems: "center", justifyContent: "center" },
  headerDivider: { height: StyleSheet.hairlineWidth, backgroundColor: "#e8e8e8", width: "100%" },
  avatar: { width: 40, height: 40, borderRadius: 20 },
  body: { paddingHorizontal: 0, paddingTop: 12, paddingBottom: 24, gap: 20 },
  welcome: { fontSize: 18, lineHeight: 24, color: "#3e3e3e" },
  welcomeLo: { fontWeight: "400" },
  welcomeHi: { fontWeight: "600" },
  heroBlock: { position: "relative" },
  heroWatch: { position: "absolute", right: 0, top: 0, bottom: 0, justifyContent: "center" },
  heroWatchImg: { width: 130, height: 222 },
  gap5: { gap: 20, paddingHorizontal: 24, width: "100%" },
  navLinks: { paddingHorizontal: 24, paddingTop: 8, gap: 8 },
  linkRow: { paddingVertical: 8 },
  linkText: { fontSize: 14, color: "#023f3c", textDecorationLine: "underline" },
});
