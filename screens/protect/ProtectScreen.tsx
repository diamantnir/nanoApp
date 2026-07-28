import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useEffect } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppHeader } from "../../components/AppHeader";
import { BottomNavBar } from "../../components/BottomNavBar";
import { useProtectPopup } from "../../context/ProtectPopupContext";
import { webAsset } from "../../constants/webOrigin";
import * as session from "../../lib/session";
import type { RootStackParamList } from "../../navigation/types";
import { Fonts } from "../../constants/typography";

type Props = NativeStackScreenProps<RootStackParamList, "Protect">;

export function ProtectScreen({ navigation }: Props) {
  const { showProtectPopup } = useProtectPopup();

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const id = await session.getUserId();
      if (!cancelled && !id) navigation.replace("Onboarding");
    })();
    return () => {
      cancelled = true;
    };
  }, [navigation]);

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <AppHeader />
      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.tag}>Smart Protection. Timeless Elegance.</Text>
        <View style={styles.cardDark}>
          <Image source={{ uri: webAsset("/brand-logos/protectimg1.png") }} style={styles.sideImg} />
          <View style={styles.cardInner}>
            <Text style={styles.cardTitle}>Nano secure{"\n"}Anti-theft lock</Text>
            <Text style={styles.cardTxt}>
              Comes in a premium case with 10 single-use locks and a dedicated cutter, instant protection,
              instant removal.
            </Text>
            <Pressable style={styles.pill} onPress={showProtectPopup}>
              <Text style={styles.pillTxt}>Buy Now</Text>
            </Pressable>
          </View>
        </View>
        <View style={[styles.cardLight, { marginTop: 24 }]}>
          <Text style={styles.cardTitleDark}>Luxury Shield.{"\n"}Timeless Protection.</Text>
          <Text style={styles.cardTxtDark}>
            A premium cover crafted to defend your watch from scratches, shocks, and daily wear without
            sacrificing its elegance.
          </Text>
          <Pressable style={styles.pillDark} onPress={showProtectPopup}>
            <Text style={styles.pillTxtDark}>Buy Now</Text>
          </Pressable>
        </View>
      </ScrollView>
      <BottomNavBar active="home" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fcfcfc" },
  body: { padding: 16, paddingBottom: 120 },
  tag: { fontSize: 16, color: "#3e3e3e", marginBottom: 16, fontFamily: Fonts.bodyLight },
  cardDark: {
    backgroundColor: "#282931",
    borderRadius: 20,
    overflow: "hidden",
    minHeight: 220,
  },
  sideImg: { width: "100%", height: 160, resizeMode: "cover" },
  cardInner: { padding: 16 },
  cardTitle: { color: "#fff", fontFamily: Fonts.titleBold, fontSize: 18, marginBottom: 8 },
  cardTxt: { color: "rgba(255,255,255,0.9)", fontSize: 13, marginBottom: 12 },
  pill: {
    alignSelf: "flex-start",
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 30,
  },
  pillTxt: { color: "#282931", fontFamily: Fonts.bodyMedium, fontSize: 12 },
  cardLight: {
    backgroundColor: "#f6f6f6",
    borderRadius: 20,
    padding: 16,
  },
  cardTitleDark: { color: "#3e3e3e", fontFamily: Fonts.titleBold, fontSize: 18, marginBottom: 8 },
  cardTxtDark: { color: "#282931", fontSize: 13, marginBottom: 12 },
  pillDark: {
    alignSelf: "flex-start",
    backgroundColor: "#3e3e3e",
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 30,
  },
  pillTxtDark: { color: "#f6f6f6", fontFamily: Fonts.bodyMedium, fontSize: 12 },
});
