import { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Image,
  Modal,
  PanResponder,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
  type ImageSourcePropType,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import Svg, { Path, SvgUri } from "react-native-svg";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Fonts } from "../constants/typography";
import type { RootStackParamList } from "../navigation/types";

function DealerIcon() {
  return (
    <Svg width={18} height={18} viewBox="0 0 18 18" fill="none">
      <Path
        d="M15.75 6.75C15.75 7.995 14.745 9 13.5 9C12.255 9 11.25 7.995 11.25 6.75C11.25 7.995 10.245 9 9 9C7.755 9 6.75 7.995 6.75 6.75C6.75 7.995 5.745 9 4.5 9C3.255 9 2.25 7.995 2.25 6.75L3.375 3H14.625L15.75 6.75V15H10.5M2.25 6.75V15H7.5M7.5 15H10.5M7.5 15V11.25H10.5V15"
        stroke="#00483F"
        strokeWidth={1.125}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function InsureIcon() {
  return (
    <Svg width={18} height={18} viewBox="0 0 18 18" fill="none">
      <Path
        d="M6.75 9L8.25 10.5L11.25 7.5M9 2.25L14.25 4.5V9C14.25 12.375 12 15 9 15.75C6 15 3.75 12.375 3.75 9V4.5L9 2.25Z"
        stroke="#00483F"
        strokeWidth={1.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export type WatchDetailData = {
  _id?: string;
  name?: string;
  brand?: string;
  model?: string;
  image?: string;
  features?: string[];
  video?: string;
  year?: number;
  value?: number;
};

type Props = {
  visible: boolean;
  watch: WatchDetailData | null;
  onClose: () => void;
  onSaveYear?: (watchId: string, year: number) => Promise<void>;
  onWatchTutorial?: (watch: WatchDetailData) => void;
};

// ── Feature card data (mirrors DesignSystem.tsx exactly) ──────────────────────
const MATTE_SPONGE_ICON_URI = Image.resolveAssetSource(
  require("../assets/brush-1-1.svg") as number,
).uri;

const SPRAY_PATHS_ICON_URI = Image.resolveAssetSource(
  require("../assets/spray-1-1.svg") as number,
).uri;

const LEATHER_SPRAY_ICON_URI = Image.resolveAssetSource(
  require("../assets/spray-1-1.svg") as number,
).uri;



const GROUP = Image.resolveAssetSource(
  require("../assets/group.png") as number,
).uri;

const WATCH = Image.resolveAssetSource(
  require("../assets/brush-1-1.svg") as number,
).uri;

type FeatureAsset = {
  subtitle: string;
  /** Bundled PNG/JPEG — preferred for local raster assets */
  iconSource?: ImageSourcePropType;
  iconUri?: string;
  isSvg: boolean;
  // position within the 130×85 content area
  iconLeft: number;
  iconTop: number;
  iconW: number;
  iconH: number;
  extraIconUri?: string;
  extraIsSvg?: boolean;
  extraLeft?: number;
  extraTop?: number;
  extraW?: number;
  extraH?: number;
};

// card is 130 wide × 85 tall; calc() values resolved for those dimensions
const FEATURE_LOOKUP: Record<string, FeatureAsset> = {
  "micro polish": {
    subtitle: "Scratch Removal",
    iconSource: require("../assets/Layer_x0020_1.png"),
    isSvg: false,
    // left: calc(50%-55px)=10, top: calc(50%-36px)≈6
    iconLeft: 10, iconTop: 6, iconW: 37, iconH: 37,
  },
  "matte sponge": {
    subtitle: "Matte Sides",
    iconUri: MATTE_SPONGE_ICON_URI,
    isSvg: true,
    iconLeft: 10, iconTop: 6, iconW: 37, iconH: 37,
  },
  "watch spray": {
    subtitle: "Clean The Dirt",
    iconUri: SPRAY_PATHS_ICON_URI,
    isSvg: true,
    // left:11, top-2 (8px), w:41, h:30
    iconLeft: 11, iconTop: 8, iconW: 41, iconH: 30,
  },
  "leather spray": {
    subtitle: "Leather Strips",
    iconUri: LEATHER_SPRAY_ICON_URI,
    isSvg: true,
    iconLeft: 11, iconTop: 9, iconW: 41, iconH: 30,
    extraIconUri: GROUP,
    extraIsSvg: false,
    // left: 35.96%*130≈47, top: calc(50%-37px)≈5, w:29.57%*130≈38, h:39
    extraLeft: 47, extraTop: 5, extraW: 38, extraH: 39,
  },
};

const FALLBACK_IONICONS: Record<string, string> = {
  polish: "color-wand-outline",
  sponge: "brush-outline",
  matte: "brush-outline",
  spray: "water-outline",
  clean: "water-outline",
  leather: "leaf-outline",
  waterproof: "umbrella-outline",
  scratch: "cut-outline",
  antimagnetic: "magnet-outline",
  shock: "shield-outline",
  sapphire: "diamond-outline",
  crystal: "diamond-outline",
};

function lookupFeature(name: string): FeatureAsset | null {
  const lower = name.toLowerCase();
  for (const [key, asset] of Object.entries(FEATURE_LOOKUP)) {
    if (lower.includes(key)) return asset;
  }
  return null;
}

function fallbackIcon(name: string): string {
  const lower = name.toLowerCase();
  for (const [key, icon] of Object.entries(FALLBACK_IONICONS)) {
    if (lower.includes(key)) return icon;
  }
  return "star-outline";
}

/** "micro polish" → "Micro Polish" (capitalize first letter of each word). */
function formatFeatureLabel(text: string): string {
  return text
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

// ── FeatureCard: mirrors DesignSystem.tsx FeatureCard exactly ─────────────────
function FeatureCard({ name }: { name: string }) {
  const asset = lookupFeature(name);
  const displayName = formatFeatureLabel(name);
  const displaySubtitle = asset?.subtitle ? formatFeatureLabel(asset.subtitle) : "";

  return (
    <View style={fc.card} pointerEvents="none">
      <View style={fc.content}>
        {asset ? (
          <>
            {asset.iconSource ? (
              <Image
                source={asset.iconSource}
                style={[fc.iconAbs, { left: asset.iconLeft, top: asset.iconTop, width: asset.iconW, height: asset.iconH }]}
                resizeMode="contain"
              />
            ) : asset.isSvg && asset.iconUri ? (
              <SvgUri
                uri={asset.iconUri}
                width={asset.iconW}
                height={asset.iconH}
                style={{ position: "absolute", left: asset.iconLeft, top: asset.iconTop }}
              />
            ) : asset.iconUri ? (
              <Image
                source={{ uri: asset.iconUri }}
                style={[fc.iconAbs, { left: asset.iconLeft, top: asset.iconTop, width: asset.iconW, height: asset.iconH }]}
                resizeMode="contain"
              />
            ) : null}
            {asset.extraIconUri && (
              asset.extraIsSvg ? (
                <SvgUri
                  uri={asset.extraIconUri}
                  width={asset.extraW}
                  height={asset.extraH}
                  style={{ position: "absolute", left: asset.extraLeft, top: asset.extraTop }}
                />
              ) : (
                <Image
                  source={{ uri: asset.extraIconUri }}
                  style={[fc.iconAbs, { left: asset.extraLeft, top: asset.extraTop, width: asset.extraW, height: asset.extraH }]}
                  resizeMode="contain"
                />
              )
            )}
          </>
        ) : (
          // Fallback: Ionicons when no asset mapping
          <View style={fc.fallbackIcon}>
            <Ionicons
              name={fallbackIcon(name) as keyof typeof Ionicons.glyphMap}
              size={26}
              color="#023f3c"
            />
          </View>
        )}
        {/* Text: absolute at left:10 top:42 — exact match to DesignSystem */}
        <View style={fc.textWrap}>
          <Text style={fc.title} numberOfLines={1}>{displayName}</Text>
          <Text style={fc.subtitle} numberOfLines={1}>
            {displaySubtitle}
          </Text>
        </View>
      </View>
    </View>
  );
}

const fc = StyleSheet.create({
  card: {
    width: 130,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e7e7e7",
    backgroundColor: "#fff",
  },
  content: {
    position: "relative",
    height: 85,
  },
  iconAbs: {
    position: "absolute",
  },
  fallbackIcon: {
    position: "absolute",
    left: 10,
    top: 6,
    width: 37,
    height: 37,
    alignItems: "center",
    justifyContent: "center",
  },
  textWrap: {
    position: "absolute",
    left: 10,
    top: 42,
    width: 110,
  },
  title: {
    fontSize: 12,
    fontFamily: Fonts.bodyMedium,
    color: "#000",
    lineHeight: 16,
  },
  subtitle: {
    fontSize: 12,
    fontFamily: Fonts.bodyLight,
    color: "#000",
    lineHeight: 16,
  },
});

const SHEET_WIDTH = 375;
const SHEET_HEIGHT_MAX = 640;
const COLLAPSED_PEEK = 60;

export function WatchDetailModal({
  visible,
  watch,
  onClose,
  onSaveYear,
  onWatchTutorial,
}: Props) {
  const { width: screenWidth, height: screenHeight } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const sheetWidth = Math.min(SHEET_WIDTH, screenWidth);
  const sheetH = Math.min(SHEET_HEIGHT_MAX, Math.round(screenHeight * 0.88));
  const SNAP_EXPANDED = 0;
  const SNAP_MID = sheetH * 0.4;
  const SNAP_COLLAPSED = sheetH - COLLAPSED_PEEK;
  const [year, setYear] = useState(String(watch?.year ?? ""));
  const [saving, setSaving] = useState(false);

  const sheetAnim = useRef(new Animated.Value(SNAP_MID)).current;
  const dragStartY = useRef(SNAP_MID);
  const currentSheetY = useRef(SNAP_MID);
  const currentSnapRef = useRef<"collapsed" | "mid" | "expanded">("expanded");
  const snapExpandedRef = useRef(SNAP_EXPANDED);
  const snapMidRef = useRef(SNAP_MID);
  const snapCollapsedRef = useRef(SNAP_COLLAPSED);
  const sheetHRef = useRef(sheetH);
  const dismissSheetRef = useRef<() => void>(() => {});

  sheetHRef.current = sheetH;
  snapExpandedRef.current = SNAP_EXPANDED;
  snapMidRef.current = SNAP_MID;
  snapCollapsedRef.current = SNAP_COLLAPSED;

  useEffect(() => {
    snapExpandedRef.current = SNAP_EXPANDED;
    snapMidRef.current = SNAP_MID;
    snapCollapsedRef.current = SNAP_COLLAPSED;
    sheetHRef.current = sheetH;
  }, [SNAP_EXPANDED, SNAP_MID, SNAP_COLLAPSED, sheetH]);

  useEffect(() => {
    setYear(String(watch?.year ?? ""));
  }, [watch?._id, watch?.year]);

  useEffect(() => {
    const id = sheetAnim.addListener(({ value }) => {
      currentSheetY.current = value;
    });
    return () => sheetAnim.removeListener(id);
  }, [sheetAnim]);

  const dismissSheet = useCallback(() => {
    Animated.timing(sheetAnim, {
      toValue: sheetHRef.current,
      duration: 220,
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (finished) onClose();
    });
  }, [onClose, sheetAnim]);

  dismissSheetRef.current = dismissSheet;

  const animateSheet = useCallback(
    (snap: "collapsed" | "mid" | "expanded") => {
      const toValue =
        snap === "collapsed"
          ? snapCollapsedRef.current
          : snap === "mid"
            ? snapMidRef.current
            : snapExpandedRef.current;
      currentSheetY.current = toValue;
      currentSnapRef.current = snap;
      Animated.spring(sheetAnim, {
        toValue,
        useNativeDriver: true,
        stiffness: 220,
        damping: 26,
      }).start();
    },
    [sheetAnim],
  );

  const animateSheetRef = useRef(animateSheet);
  animateSheetRef.current = animateSheet;

  const resolveSheetSnap = useCallback((dy: number, vy: number) => {
    const clampedY = Math.max(
      snapExpandedRef.current,
      Math.min(sheetHRef.current, dragStartY.current + dy),
    );

    if (clampedY > sheetHRef.current * 0.42 || (vy > 0.55 && clampedY > snapCollapsedRef.current)) {
      dismissSheetRef.current();
      return;
    }

    let snap: "collapsed" | "mid" | "expanded";
    if (vy > 0.5) {
      snap = clampedY < snapMidRef.current ? "mid" : "collapsed";
    } else if (vy < -0.5) {
      snap = clampedY > snapMidRef.current ? "mid" : "expanded";
    } else {
      const dists: { snap: "collapsed" | "mid" | "expanded"; d: number }[] = [
        { snap: "collapsed", d: Math.abs(clampedY - snapCollapsedRef.current) },
        { snap: "mid", d: Math.abs(clampedY - snapMidRef.current) },
        { snap: "expanded", d: Math.abs(clampedY - snapExpandedRef.current) },
      ];
      snap = dists.sort((a, b) => a.d - b.d)[0].snap;
    }

    animateSheetRef.current(snap);
  }, []);

  const resolveSheetSnapRef = useRef(resolveSheetSnap);
  resolveSheetSnapRef.current = resolveSheetSnap;

  const finishHandleRelease = useCallback((dy: number, vy: number) => {
    sheetAnim.flattenOffset();
    const clampedY = Math.max(
      snapExpandedRef.current,
      Math.min(sheetHRef.current, dragStartY.current + dy),
    );

    if (clampedY > sheetHRef.current * 0.42 || (vy > 0.55 && clampedY > snapCollapsedRef.current)) {
      dismissSheetRef.current();
      return;
    }

    if (Math.abs(dy) < 8 && Math.abs(vy) < 0.3) {
      const cur = currentSnapRef.current;
      const next: "mid" | "expanded" = cur === "mid" ? "expanded" : "mid";
      const toValue = next === "expanded" ? snapExpandedRef.current : snapMidRef.current;
      currentSheetY.current = toValue;
      currentSnapRef.current = next;
      Animated.spring(sheetAnim, {
        toValue,
        useNativeDriver: true,
        stiffness: 220,
        damping: 26,
      }).start();
      return;
    }

    resolveSheetSnapRef.current(dy, vy);
  }, [sheetAnim]);

  const finishHandleReleaseRef = useRef(finishHandleRelease);
  finishHandleReleaseRef.current = finishHandleRelease;

  useEffect(() => {
    if (visible) {
      const h = sheetHRef.current;
      sheetAnim.setValue(h);
      currentSheetY.current = h;
      currentSnapRef.current = "expanded";
      Animated.spring(sheetAnim, {
        toValue: snapExpandedRef.current,
        useNativeDriver: true,
        stiffness: 220,
        damping: 26,
      }).start(() => {
        currentSheetY.current = snapExpandedRef.current;
      });
    }
  }, [visible, sheetAnim, sheetH]);

  const panGrant = useCallback(() => {
    const startY = currentSheetY.current;
    dragStartY.current = startY;
    sheetAnim.stopAnimation();
    sheetAnim.setOffset(startY);
    sheetAnim.setValue(0);
  }, [sheetAnim]);

  const panMove = useCallback((dy: number) => {
    const clamped = Math.max(
      snapExpandedRef.current,
      Math.min(sheetHRef.current, dragStartY.current + dy),
    );
    sheetAnim.setValue(clamped - dragStartY.current);
  }, [sheetAnim]);

  const panGrantRef = useRef(panGrant);
  const panMoveRef = useRef(panMove);
  panGrantRef.current = panGrant;
  panMoveRef.current = panMove;

  const finishSheetRelease = useCallback((dy: number, vy: number) => {
    sheetAnim.flattenOffset();
    resolveSheetSnapRef.current(dy, vy);
  }, [sheetAnim]);

  const finishSheetReleaseRef = useRef(finishSheetRelease);
  finishSheetReleaseRef.current = finishSheetRelease;

  const sheetPanResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: () => panGrantRef.current(),
      onPanResponderMove: (_, { dy }) => panMoveRef.current(dy),
      onPanResponderRelease: (_, { dy, vy }) => {
        finishHandleReleaseRef.current(dy, vy);
      },
      onPanResponderTerminate: () => {
        sheetAnim.flattenOffset();
      },
    }),
  ).current;

  const headerDragPanResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onStartShouldSetPanResponderCapture: () => true,
      onMoveShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponderCapture: () => true,
      onPanResponderTerminationRequest: () => false,
      onShouldBlockNativeResponder: () => true,
      onPanResponderGrant: () => panGrantRef.current(),
      onPanResponderMove: (_, { dy }) => panMoveRef.current(dy),
      onPanResponderRelease: (_, { dy, vy }) => {
        if (Math.abs(dy) < 8 && Math.abs(vy) < 0.3) {
          sheetAnim.flattenOffset();
          return;
        }
        finishSheetReleaseRef.current(dy, vy);
      },
      onPanResponderTerminate: () => {
        sheetAnim.flattenOffset();
      },
    }),
  ).current;

  const contentPanResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => false,
      onMoveShouldSetPanResponder: (_, { dy }) => Math.abs(dy) > 8,
      onMoveShouldSetPanResponderCapture: (_, { dy }) => Math.abs(dy) > 8,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: () => panGrantRef.current(),
      onPanResponderMove: (_, { dy }) => panMoveRef.current(dy),
      onPanResponderRelease: (_, { dy, vy }) => {
        finishSheetReleaseRef.current(dy, vy);
      },
      onPanResponderTerminate: () => {
        sheetAnim.flattenOffset();
      },
    }),
  ).current;

  const handleInsurePress = useCallback(() => {
    if (!watch) return;
    onClose();
    navigation.navigate("Insurance", {
      watch: {
        id: watch._id,
        name: watch.name,
        brand: watch.brand,
        model: watch.model,
        year: watch.year,
        value: watch.value,
        image: watch.image,
      },
    });
  }, [watch, onClose, navigation]);

  const handleWatchTutorialPress = useCallback(() => {
    if (!watch) return;
    onClose();
    if (onWatchTutorial) {
      onWatchTutorial(watch);
      return;
    }
    navigation.navigate("Tutorial", {
      selectedWatch: {
        _id: watch._id,
        name: watch.name,
        brandId: { name: watch.brand },
        video: watch.video,
        images: watch.image ? [watch.image] : undefined,
        features: watch.features,
        year: watch.year,
      },
      videoUrl: watch.video,
      watchName: watch.name,
      brandName: watch.brand,
    });
  }, [watch, onClose, onWatchTutorial, navigation]);

  const handleSaveYear = async () => {
    if (!watch?._id || !onSaveYear) return;
    const y = parseInt(year, 10);
    if (Number.isNaN(y)) return;
    setSaving(true);
    try {
      await onSaveYear(watch._id, y);
    } finally {
      setSaving(false);
    }
  };

  if (!watch) return null;

  const features = watch.features ?? [];
  const imageSrc = watch.image
    ? { uri: watch.image }
    : { uri: WATCH };

  return (
    <Modal visible={visible} animationType="fade" transparent statusBarTranslucent onRequestClose={dismissSheet}>
      <View style={styles.modalRoot}>
        <View style={styles.backdrop} />

        <View style={styles.sheetHost} pointerEvents="box-none">
          <Animated.View
            style={[
              styles.sheet,
              {
                width: sheetWidth,
                height: sheetH,
                transform: [{ translateY: sheetAnim }],
              },
            ]}
          >
            <View style={styles.sheetBody}>
              <View {...sheetPanResponder.panHandlers} style={styles.handleArea}>
                <View style={styles.handle} />
              </View>

              <View style={styles.contentArea}>
                <View style={styles.headerAndPanel} collapsable={false}>
                  <View style={styles.darkHeader} pointerEvents="none">
                    <Text style={styles.watchTitle} numberOfLines={2}>
                      {watch.name ?? "Watch"}
                    </Text>
                    <Text style={styles.watchBrand} numberOfLines={1}>
                      {watch.brand ?? ""}
                    </Text>
                  </View>

                  <View style={[styles.whitePanel, { paddingBottom: insets.bottom + 16 }]}>
                    <View {...contentPanResponder.panHandlers} style={styles.featuresDragArea}>
                      <View pointerEvents="none">
                        <Text style={styles.featuresTitle}>Features</Text>
                        {features.length > 0 ? (
                          <View style={styles.featuresGrid}>
                            {features.map((feat, idx) => (
                              <FeatureCard key={`${feat}-${idx}`} name={feat} />
                            ))}
                          </View>
                        ) : (
                          <Text style={styles.noFeaturesText}>No features listed for this watch.</Text>
                        )}
                      </View>
                    </View>

                    <View style={styles.ctaRow}>
                      <Pressable
                        style={styles.ctaBtn}
                        onPress={handleWatchTutorialPress}
                      >
                        <Ionicons name="play-circle" size={20} color="#fff" />
                        <Text style={styles.ctaBtnText}>Watch Tutorial</Text>
                      </Pressable>
                      <Pressable style={styles.secondaryBtn} accessibilityRole="button">
                        <DealerIcon />
                        <Text style={styles.secondaryBtnText} numberOfLines={1}>
                          Service at an Authorized Dealer
                        </Text>
                      </Pressable>
                      <Pressable
                        style={styles.secondaryBtn}
                        onPress={handleInsurePress}
                        accessibilityRole="button"
                      >
                        <InsureIcon />
                        <Text style={styles.secondaryBtnText} numberOfLines={1}>
                          Insure this watch
                        </Text>
                      </Pressable>
                    </View>
                  </View>

                  <View style={styles.watchImageWrap} pointerEvents="none">
                    <Image
                      source={imageSrc}
                      style={styles.watchImage}
                      resizeMode="contain"
                    />
                  </View>

                  <View
                    {...headerDragPanResponder.panHandlers}
                    style={styles.headerDragZone}
                  />
                </View>
              </View>

                {false && onSaveYear && (
                  <View style={styles.yearSection}>
                    <Text style={styles.yearLabel}>Purchase Year</Text>
                    <View style={styles.yearRow}>
                      <TextInput
                        value={year}
                        onChangeText={setYear}
                        keyboardType="number-pad"
                        style={styles.yearInput}
                        placeholder="e.g. 2021"
                        placeholderTextColor="#999"
                        maxLength={4}
                      />
                      <Pressable
                        style={styles.saveYearBtn}
                        onPress={handleSaveYear}
                        disabled={saving}
                      >
                        {saving ? (
                          <ActivityIndicator size="small" color="#023f3c" />
                        ) : (
                          <Text style={styles.saveYearTxt}>Save</Text>
                        )}
                      </Pressable>
                    </View>
                  </View>
                )}

            </View>
          </Animated.View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalRoot: {
    flex: 1,
  },

  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.55)",
    zIndex: 1,
  },

  sheetHost: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
    zIndex: 2,
  },

  sheet: {
    backgroundColor: "#023f3c",
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    overflow: "hidden",
  },

  sheetBody: {
    flex: 1,
  },

  contentArea: {
    flex: 1,
  },

  handleArea: {
    alignItems: "center",
    paddingTop: 10,
    paddingBottom: 8,
  },

  handle: {
    width: 44,
    height: 5,
    borderRadius: 3,
    backgroundColor: "rgba(255,255,255,0.35)",
  },

  // ── Wrapper that lets the image span dark → white ──
  headerAndPanel: {
    position: "relative",
    flex: 1,
  },

  headerDragZone: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 250,
    zIndex: 100,
    elevation: 100,
  },

  featuresDragArea: {
    flexGrow: 1,
  },

  // ── Dark header — text only, right side clear for floating image ──
  darkHeader: {
    backgroundColor: "#023f3c",
    paddingLeft: 28,
    // right side: leave 155px clear (image 140px + 15px gap from edge)
    paddingRight: 155,
    paddingTop: 20,
    paddingBottom: 32,
    minHeight: 130,
  },
  watchTitle: {
    fontSize: 26,
    fontFamily: Fonts.titleLight,
    color: "#e6e6e6",
    lineHeight: 32,
    marginBottom: 6,
    letterSpacing: 0.2,
  },
  watchBrand: {
    fontSize: 16,
    fontFamily: Fonts.bodyLight,
    color: "rgba(230,230,230,0.85)",
  },

  // Floats over the dark/white boundary — rendered last so it sits above the white panel
  watchImageWrap: {
    position: "absolute",
    right: 16,
    top: 10,
    width: 140,
    height: 230,
    zIndex: 99,
    elevation: 99,
  },
  watchImage: {
    width: "100%",
    height: "100%",
  },

  // ── White panel ──
  whitePanel: {
    flex: 1,
    backgroundColor: "#fff",
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: 28,
    paddingTop: 28,
    zIndex: 1,
  },

  featuresTitle: {
    fontSize: 22,
    fontFamily: Fonts.title,
    color: "#292d32",
    letterSpacing: 0,
    marginBottom: 12,
    // Image hangs ~130px into white panel from the right — keep text clear
    paddingRight: 155,
  },
  featuresGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 12,
  },
  noFeaturesText: {
    fontSize: 14,
    fontFamily: Fonts.bodyLight,
    color: "#777",
    fontStyle: "italic",
    marginBottom: 20,
    paddingRight: 110,
  },

  // ── Year ──
  yearSection: {
    marginBottom: 20,
  },
  yearLabel: {
    fontSize: 11,
    color: "#888",
    fontFamily: Fonts.titleSemiBold,
    letterSpacing: 0.6,
    textTransform: "uppercase",
    marginBottom: 6,
  },
  yearRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  yearInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 15,
    color: "#282931",
    backgroundColor: "#fafafa",
  },
  saveYearBtn: {
    backgroundColor: "#f0f0f0",
    paddingHorizontal: 20,
    paddingVertical: 11,
    borderRadius: 10,
    minWidth: 70,
    alignItems: "center",
  },
  saveYearTxt: {
    fontFamily: Fonts.bodyMedium,
    color: "#282931",
    fontSize: 14,
  },

  // ── CTA ──
  ctaRow: {
    alignSelf: "stretch",
    marginTop: 8,
    gap: 8,
  },
  ctaBtn: {
    alignSelf: "stretch",
    height: 54,
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: "#023F3C",
    borderRadius: 50,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 15,
  },
  ctaBtnText: {
    color: "#FFF",
    fontSize: 16,
    fontFamily: Fonts.bodyBold,
    lineHeight: 24,
    letterSpacing: 1,
    textAlign: "center",
  },
  secondaryBtn: {
    alignSelf: "stretch",
    height: 48,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#00483F",
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  secondaryBtnText: {
    flexShrink: 1,
    color: "#00483F",
    fontSize: 14,
    fontFamily: Fonts.bodyMedium,
    textAlign: "center",
  },

  // ── Close ──
  closeRow: {
    alignItems: "center",
    paddingVertical: 4,
  },
  closeTxt: {
    color: "#023f3c",
    fontSize: 15,
    textDecorationLine: "underline",
  },
});
