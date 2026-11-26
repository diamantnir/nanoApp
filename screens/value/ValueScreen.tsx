import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
  Alert,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { LoadingPassImage } from "../../components/LoadingPassImage";
import Svg, { ClipPath, Defs, G, Path, Rect } from "react-native-svg";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppHeader } from "../../components/AppHeader";
import { BottomNavBar } from "../../components/BottomNavBar";
import { Colors } from "../../constants/colors";
import { webAsset } from "../../constants/webOrigin";
import { fetchInsuranceConfig } from "../../lib/insuranceConfig";
import { API_CONFIG, buildApiUrl } from "../../lib/userApi";
import * as session from "../../lib/session";
import type { RootStackParamList } from "../../navigation/types";
import { Fonts } from "../../constants/typography";

const DISCLAIMER_TEXT =
  "The value shown is an estimate based on available market data, model details, condition, and recent comparable sales. Actual resale or insurance value may vary.";

type Watch = {
  _id: string;
  name: string;
  value: number;
  year: number;
  brandId: { name: string; imageUrl?: string };
  images?: string[];
  imageLinks?: string[];
};

type Props = NativeStackScreenProps<RootStackParamList, "Value">;

function InsureShieldIcon() {
  return (
    <Svg width={20} height={20} viewBox="0 0 20 20" fill="none">
      <Path
        d="M7.50008 10L9.16675 11.6667L12.5001 8.33333M10.0001 2.5L15.8334 5V10C15.8334 13.75 13.3334 16.6667 10.0001 17.5C6.66675 16.6667 4.16675 13.75 4.16675 10V5L10.0001 2.5Z"
        stroke="#00483F"
        strokeWidth={1.33333}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function AppraisalIcon() {
  return (
    <Svg width={20} height={20} viewBox="0 0 20 20" fill="none">
      <Path
        d="M17.5 7.49992C17.5 8.88325 16.3833 9.99992 15 9.99992C13.6167 9.99992 12.5 8.88325 12.5 7.49992C12.5 8.88325 11.3833 9.99992 10 9.99992C8.61667 9.99992 7.5 8.88325 7.5 7.49992C7.5 8.88325 6.38333 9.99992 5 9.99992C3.61667 9.99992 2.5 8.88325 2.5 7.49992L3.75 3.33325H16.25L17.5 7.49992V16.6666H11.6667M2.5 7.49992V16.6666H8.33333M8.33333 16.6666H11.6667M8.33333 16.6666V12.4999H11.6667V16.6666"
        stroke="#00483F"
        strokeWidth={1.33333}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function ValueHelpIcon() {
  return (
    <Svg width={20} height={20} viewBox="0 0 20 20" fill="none">
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M10 17.5V17.5C5.8575 17.5 2.5 14.1425 2.5 10V10C2.5 5.8575 5.8575 2.5 10 2.5V2.5C14.1425 2.5 17.5 5.8575 17.5 10V10C17.5 14.1425 14.1425 17.5 10 17.5Z"
        stroke="#A1A1A1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M9.99992 11.0418V10.8334C9.99992 10.1526 10.4208 9.78342 10.8424 9.50009C11.2541 9.22259 11.6666 8.86092 11.6666 8.19425C11.6666 7.27342 10.9208 6.52759 9.99992 6.52759C9.07909 6.52759 8.33325 7.27342 8.33325 8.19425"
        stroke="#A1A1A1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M9.99909 13.3333C9.88409 13.3333 9.79075 13.4267 9.79159 13.5417C9.79159 13.6567 9.88492 13.75 9.99992 13.75C10.1149 13.75 10.2083 13.6567 10.2083 13.5417C10.2083 13.4267 10.1149 13.3333 9.99909 13.3333"
        stroke="#A1A1A1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function UsaFlagIcon() {
  return (
    <Svg width={16} height={16} viewBox="0 0 16 16" fill="none">
      <Defs>
        <ClipPath id="clip0_usa_flag">
          <Rect width={15.053} height={15.053} rx={7.52652} fill="white" />
        </ClipPath>
      </Defs>
      <G clipPath="url(#clip0_usa_flag)">
        <Path
          d="M7.18003 15.0266C11.3219 15.0266 14.6799 11.6683 14.6799 7.52671C14.6799 3.38509 11.3222 0.0268555 7.18003 0.0268555C3.03782 0.0268555 -0.319824 3.38538 -0.319824 7.52671C-0.319824 11.668 3.03812 15.0266 7.18003 15.0266Z"
          fill="#F0F0F0"
        />
        <Path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M13.5715 3.6108H6.84274V1.65234H11.8424C12.529 2.19893 13.1142 2.86181 13.5715 3.6108ZM14.6798 7.52684H6.84684V5.56897H14.4217C14.5936 6.20738 14.6803 6.8657 14.6798 7.52684ZM7.17994 15.0267C8.87551 15.0306 10.5217 14.456 11.8465 13.3978H2.51362C3.83827 14.4562 5.48442 15.0308 7.17994 15.0267ZM13.5797 11.4438H0.780159C0.406838 10.8349 0.123354 10.1754 -0.0615234 9.48559H14.4214C14.2366 10.1754 13.9531 10.835 13.5797 11.4438Z"
          fill="#D80027"
        />
        <Path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M3.16204 1.19403H3.1553V1.19871L3.16204 1.19403ZM3.16204 1.19403H3.84025L3.2013 1.65251L3.44299 2.4025L2.80551 1.94401L2.17212 2.4025L2.38042 1.75534C1.82059 2.2239 1.33215 2.77165 0.930542 3.38129H1.15144L0.747147 3.67425L0.563753 3.99651L0.75535 4.5924L0.392955 4.32873L0.143058 4.91056L0.351354 5.56386H1.14235L0.513656 6.02704L0.75535 6.77702L0.117863 6.31854L-0.25713 6.59334C-0.298976 6.9027 -0.319921 7.21453 -0.319824 7.52672H7.18003V0.0268618C5.75683 0.0250108 4.36275 0.42997 3.16204 1.19403ZM3.44153 6.77322L3.44709 6.77761H3.44299L3.44153 6.77322ZM3.20101 6.02733L3.44153 6.77322L2.80521 6.31912L2.16773 6.77761L2.40942 6.02762L1.77193 5.56914H2.56293L2.80463 4.81915L3.04632 5.56914H3.83732L3.20101 6.02733ZM3.2054 3.84417L3.44709 4.59416L2.80961 4.13567L2.17212 4.59416L2.41381 3.84417L1.77633 3.38568H2.56733L2.80902 2.6357L3.05072 3.38568H3.84172L3.2054 3.84417ZM5.50106 6.31912L6.13855 6.77761L5.89685 6.02762L6.53551 5.56914H5.74451L5.50282 4.81915L5.26112 5.56914H4.47012L5.10761 6.02762L4.86591 6.77761L5.50106 6.31912ZM5.89685 3.84417L6.13855 4.59416L5.50106 4.13567L4.86357 4.59416L5.10527 3.84417L4.46778 3.38568H5.25878L5.50047 2.6357L5.74217 3.38568H6.53317L5.89685 3.84417ZM6.13855 2.4107L5.89685 1.66072L6.53551 1.20223H5.74451L5.50282 0.452244L5.26112 1.20223H4.47012L5.10761 1.66072L4.86591 2.4107L5.5034 1.95222L6.13855 2.4107Z"
          fill="#0052B4"
        />
      </G>
    </Svg>
  );
}

function fmt(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

function thumb(w: Watch): string {
  if (w.images?.[0]) return w.images[0];
  if (w.imageLinks?.[0]) return w.imageLinks[0];
  return webAsset("/brand-logos/screenshot-2025-05-29-at-13-32-08-2-30.png");
}

export function ValueScreen({ navigation }: Props) {
  const [uid, setUid] = useState<string | null>(null);
  const [watches, setWatches] = useState<Watch[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);
  const [editing, setEditing] = useState<string | null>(null);
  const [yearInput, setYearInput] = useState("");
  const [updating, setUpdating] = useState(false);
  const [disclaimerOpen, setDisclaimerOpen] = useState(false);
  const [baseAnnualPercent, setBaseAnnualPercent] = useState(1.1);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const id = await session.getUserId();
      if (!id) { navigation.replace("Onboarding"); return; }
      setUid(id);
      try {
        const res = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.USER_WATCHES.BY_USER(id)));
        const data = await res.json();
        if (!cancelled && data.success) setWatches([...data.data].reverse());
        else if (!cancelled) setErr("Failed to load watches");
      } catch {
        if (!cancelled) setErr("Network error");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [navigation]);

  useEffect(() => {
    let cancelled = false;
    fetchInsuranceConfig().then((config) => {
      if (!cancelled) setBaseAnnualPercent(config.baseAnnualPercent);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const total = watches.reduce((s, w) => s + (w.value || 0), 0);
  const monthlyFrom = Math.round((total * baseAnnualPercent) / 100 / 12);
  const watchLabel = watches.length === 1 ? "1 watch" : `${watches.length} watches`;
  const updatedDate = new Date().toLocaleDateString("en-US", { day: "numeric", month: "numeric", year: "numeric" });

  const saveYear = async (watchId: string) => {
    const y = parseInt(yearInput, 10);
    if (!uid || Number.isNaN(y) || y < 1900 || y > new Date().getFullYear() + 1) {
      Alert.alert("Invalid year");
      return;
    }
    setUpdating(true);
    try {
      const res = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.USER_WATCHES.UPDATE_YEAR), {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: uid, watchId, year: y }),
      });
      const data = await res.json();
      if (data.success) {
        setWatches((prev) => prev.map((w) => (w._id === watchId ? { ...w, year: y } : w)));
        setEditing(null);
      } else Alert.alert("Error", "Could not update year");
    } catch {
      Alert.alert("Error", "Network error");
    } finally {
      setUpdating(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <AppHeader />
      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>

        {/* Page title */}
        <Text style={styles.pageTitle}>Total Value Of Watch Collection</Text>

        {/* Total value card */}
        <View style={styles.totalCard}>
          <View style={styles.totalCardInner}>

          <View style={styles.currencyRow}>
              <UsaFlagIcon />
              <Text style={styles.currencyTxt}>US Dollar</Text>

            </View>

            <View style={styles.totalAmtRow}>
              <Text style={styles.totalAmt}>{fmt(total)}</Text>
              <Pressable
                onPress={() => setDisclaimerOpen(true)}
                hitSlop={8}
                style={styles.helpBtn}
                accessibilityRole="button"
                accessibilityLabel="Collection value disclaimer"
              >
                <ValueHelpIcon />
              </Pressable>
            </View>
            <View style={styles.currencyRow}>
              
              <Text style={styles.currencyTxt}>Updated Value as of {updatedDate}</Text>
            </View>
          </View>
        </View>

        <View style={styles.actionRow}>
          <Pressable
            style={styles.actionCard}
            onPress={() => navigation.navigate("Insurance")}
            accessibilityRole="button"
            accessibilityLabel={`Insure ${watchLabel}`}
          >
            <InsureShieldIcon />
            <Text style={styles.actionTitle}>Insure {watchLabel}</Text>
            <Text style={styles.actionSub}>From about {fmt(monthlyFrom)} a month</Text>
          </Pressable>
          <View style={styles.actionCard}>
            <AppraisalIcon />
            <Text style={styles.actionTitle}>Certified appraisal</Text>
            <Text style={styles.actionSub}>At an Authorized Dealer</Text>
          </View>
        </View>

        {/* Collection header */}
        <View style={styles.collectionHeader}>
          <Text style={styles.collectionTitle}>Watch Collection Value</Text>
        
        </View>

        {/* Watch list */}
        {loading ? (
          <LoadingPassImage size="card" style={{ marginTop: 24 }} />
        ) : err ? (
          <Text style={styles.err}>{err}</Text>
        ) : watches.length === 0 ? (
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyTxt}>No watches in your collection yet.</Text>
            <Pressable onPress={() => navigation.navigate("SelectBrand")} style={styles.addBtn}>
              <Text style={styles.addBtnTxt}>Add a watch</Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.listCard}>
            {watches.map((w, idx) => (
              <View key={w._id}>
                <View style={styles.watchRow}>
                  <Image
                    source={{ uri: thumb(w) }}
                    style={styles.watchThumb}
                    resizeMode="contain"
                  />
                  <View style={styles.watchMeta}>
                    <Text style={styles.watchYear}>{w.year || "—"}</Text>
                    <Text style={styles.watchName} numberOfLines={1}>{w.name}</Text>
                    <Text style={styles.watchBrand}>{w.brandId?.name}</Text>
                  </View>
                  <View style={styles.watchRight}>
                    <Text style={styles.watchValue}>{fmt(w.value || 0)}</Text>
                    {editing === w._id ? (
                      <View style={styles.yearEditRow}>
                        <TextInput
                          value={yearInput}
                          onChangeText={setYearInput}
                          keyboardType="number-pad"
                          style={styles.yearIn}
                          placeholder="Year"
                          placeholderTextColor="#aaa"
                        />
                        <Pressable onPress={() => saveYear(w._id)} disabled={updating}>
                          <Text style={styles.saveLink}>{updating ? "…" : "Save"}</Text>
                        </Pressable>
                        <Pressable onPress={() => setEditing(null)}>
                          <Text style={styles.cancelLink}>✕</Text>
                        </Pressable>
                      </View>
                    ) : (
                      <Pressable
                        style={styles.editYearBtn}
                        onPress={() => { setEditing(w._id); setYearInput(String(w.year || "")); }}
                      >
                        <Ionicons name="create-outline" size={14} color="#023F3C" />
                        <Text style={styles.editYearTxt}>Edit year</Text>
                      </Pressable>
                    )}
                  </View>
                </View>
                {idx < watches.length - 1 && <View style={styles.divider} />}
              </View>
            ))}
          </View>
        )}
      </ScrollView>
      <BottomNavBar active="value" />

      <Modal
        visible={disclaimerOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setDisclaimerOpen(false)}
      >
        <Pressable style={styles.disclaimerOverlay} onPress={() => setDisclaimerOpen(false)}>
          <Pressable style={styles.disclaimerCard} onPress={() => {}}>
            <Text style={styles.disclaimerText}>{DISCLAIMER_TEXT}</Text>
          </Pressable>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.appBackground },
  body: { padding: 24, paddingBottom: 120 },

  pageTitle: {
    fontFamily: Fonts.title,
    fontSize: 22,
    color: "#023F3C",
    marginBottom: 20,
    lineHeight: 30,
  },

  totalCard: {
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#dadada",
    backgroundColor: "#fff",
    marginBottom: 24,
    overflow: "hidden",
  },
  totalCardInner: {
    padding: 24,
    alignItems: "center",
    gap: 8,
  },
  updatedTxt: {
    fontFamily: Fonts.bodyMedium,
    fontSize: 13,
    color: "#383838",
  },
  totalAmtRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  totalAmt: {
    fontFamily: Fonts.title,
    fontSize: 40,
    color: "#383838",
  },
  helpBtn: {
    marginTop: 4,
  },
  currencyRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 4,
  },
  currencyTxt: {
    fontFamily: Fonts.bodyMedium,
    fontSize: 14,
    color: "#383838",
  },

  actionRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 24,
  },
  actionCard: {
    flex: 1,
    padding: 14,
    gap: 10,
    alignItems: "flex-start",
    backgroundColor: "#fff",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E4E4E4",
  },
  actionTitle: {
    fontFamily: Fonts.body,
    fontSize: 14,
    color: "#141A19",
  },
  actionSub: {
    fontFamily: Fonts.bodyLight,
    fontSize: 12,
    color: "#626B68",
  },

  collectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  collectionTitle: {
    fontFamily: Fonts.title,
    fontSize: 22,
    color: "#023F3C",
  },
  editAllBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  editAllTxt: {
    fontFamily: Fonts.bodyMedium,
    fontSize: 15,
    color: "#023F3C",
  },

  listCard: {
    backgroundColor: "#fff",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#dadada",
    overflow: "hidden",
  },
  watchRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 12,
  },
  watchThumb: { width: 56, height: 74 },
  watchMeta: { flex: 1, gap: 2 },
  watchYear: { fontFamily: Fonts.bodyMedium, fontSize: 12, color: "#828282" },
  watchName: { fontFamily: Fonts.bodyMedium, fontSize: 16, color: "#383838" },
  watchBrand: { fontFamily: Fonts.body, fontSize: 12, color: "#828282" },
  watchRight: { alignItems: "flex-end", gap: 6 },
  watchValue: { fontFamily: Fonts.bodyMedium, fontSize: 14, color: "#383838" },
  editYearBtn: { flexDirection: "row", alignItems: "center", gap: 3 },
  editYearTxt: { fontFamily: Fonts.bodyMedium, fontSize: 12, color: "#023F3C" },

  yearEditRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  yearIn: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    width: 64,
    fontSize: 13,
    fontFamily: Fonts.body,
    backgroundColor: "#f8f8f8",
  },
  saveLink: { fontFamily: Fonts.bodyMedium, fontSize: 13, color: "#023F3C" },
  cancelLink: { fontFamily: Fonts.body, fontSize: 13, color: "#999" },

  divider: { height: StyleSheet.hairlineWidth, backgroundColor: "#dadada", marginHorizontal: 14 },

  emptyWrap: { alignItems: "center", marginTop: 32, gap: 16 },
  emptyTxt: { fontFamily: Fonts.body, color: "#828282", fontSize: 15 },
  addBtn: {
    backgroundColor: "#023F3C",
    borderRadius: 50,
    paddingHorizontal: 28,
    paddingVertical: 12,
  },
  addBtnTxt: { fontFamily: Fonts.bodyMedium, color: "#fff", fontSize: 15 },

  err: { fontFamily: Fonts.body, color: "#c62828", textAlign: "center", marginTop: 16 },

  disclaimerOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.25)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  disclaimerCard: {
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#ECE9E3",
    backgroundColor: "#FFF",
    paddingHorizontal: 16,
    paddingVertical: 14,
    maxWidth: 320,
    shadowColor: "#111111",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 25,
    elevation: 4,
  },
  disclaimerText: {
    color: "#494949",
    textAlign: "justify",
    fontFamily: Fonts.body,
    fontSize: 12,
    lineHeight: 16,
  },
});
