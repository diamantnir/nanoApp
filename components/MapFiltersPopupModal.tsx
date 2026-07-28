import { Ionicons } from "@expo/vector-icons";
import { useCallback, useRef, useState } from "react";
import {
  Modal,
  PanResponder,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Fonts } from "../constants/typography";
import {
  ACTIVITY_TIMES,
  ENVIRONMENT_TAGS,
  MapFiltersState,
  THEFT_METHODS,
} from "../lib/mapFilters";

const GOLD = "#BA9156";
const MUTED = "#929292";
const CHIP = "#272727";
const CHIP_BORDER = "#363636";
const INPUT_BG = "#222222";
const INPUT_BORDER = "#2a2a2a";
const TEXT = "#c5c5c5";
const TITLE = "#f5efea";

type Props = {
  visible: boolean;
  filters: MapFiltersState;
  locationOptions: string[];
  matchCount: number;
  onChange: (patch: Partial<MapFiltersState>) => void;
  onReset: () => void;
  onClose: () => void;
};

function toggleItem(list: string[], item: string): string[] {
  return list.includes(item) ? list.filter((x) => x !== item) : [...list, item];
}

function SimpleSlider({
  value,
  min,
  max,
  onChange,
}: {
  value: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
}) {
  const trackRef = useRef<View>(null);
  const trackX = useRef(0);
  const trackW = useRef(0);
  const onChangeRef = useRef(onChange);
  const minRef = useRef(min);
  const maxRef = useRef(max);
  onChangeRef.current = onChange;
  minRef.current = min;
  maxRef.current = max;

  const measureTrack = useCallback(() => {
    trackRef.current?.measureInWindow((x, _y, w) => {
      trackX.current = x;
      trackW.current = w;
    });
  }, []);

  const setFromPageX = useCallback((pageX: number) => {
    if (trackW.current <= 0) return;
    const x = pageX - trackX.current;
    const ratio = Math.max(0, Math.min(1, x / trackW.current));
    const lo = minRef.current;
    const hi = maxRef.current;
    onChangeRef.current(Math.round(lo + ratio * (hi - lo)));
  }, []);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: (evt) => {
        trackRef.current?.measureInWindow((x, _y, w) => {
          trackX.current = x;
          trackW.current = w;
          setFromPageX(evt.nativeEvent.pageX);
        });
      },
      onPanResponderMove: (evt) => {
        setFromPageX(evt.nativeEvent.pageX);
      },
    }),
  ).current;

  const pct = max === min ? 0 : ((value - min) / (max - min)) * 100;

  return (
    <View
      ref={trackRef}
      onLayout={measureTrack}
      collapsable={false}
      {...panResponder.panHandlers}
      style={s.sliderTrackWrap}
    >
      <View style={s.sliderTrack} />
      <View style={[s.sliderFill, { width: `${pct}%` }]} />
      <View style={[s.sliderThumb, { left: `${pct}%`, marginLeft: -10 }]} pointerEvents="none" />
    </View>
  );
}

export function MapFiltersPopupModal({
  visible,
  filters,
  locationOptions,
  matchCount,
  onChange,
  onReset,
  onClose,
}: Props) {
  const [locationOpen, setLocationOpen] = useState(false);

  const patch = (partial: Partial<MapFiltersState>) => onChange(partial);

  const resetAll = () => {
    onReset();
    setLocationOpen(false);
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={s.root}>
        <Pressable style={s.dim} onPress={onClose} />
        <View style={s.card}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={s.scrollContent}
            bounces={false}
          >
            {/* Header */}
            <View style={s.header}>
              <Text style={s.headerTitle}>Filter Watch Risk</Text>
              <View style={s.headerActions}>
                <Pressable onPress={resetAll} hitSlop={8}>
                  <Text style={s.resetText}>Reset all</Text>
                </Pressable>
                <Pressable style={s.closeBtn} onPress={onClose} hitSlop={8}>
                  <Ionicons name="close" size={22} color={TITLE} />
                </Pressable>
              </View>
            </View>

            {/* Location */}
            <View style={s.section}>
              <Text style={s.sectionLabel}>LOCATION</Text>
              <Pressable
                style={s.selectTrigger}
                onPress={() => setLocationOpen((v) => !v)}
              >
                <Text style={s.selectValue}>{filters.location}</Text>
                <Ionicons
                  name={locationOpen ? "chevron-up" : "chevron-down"}
                  size={18}
                  color="#8f8f8f"
                />
              </Pressable>
              {locationOpen && (
                <View style={s.selectMenu}>
                  {locationOptions.map((opt) => (
                    <Pressable
                      key={opt}
                      style={[s.selectItem, filters.location === opt && s.selectItemActive]}
                      onPress={() => {
                        patch({ location: opt });
                        setLocationOpen(false);
                      }}
                    >
                      <Text style={s.selectItemText}>{opt}</Text>
                    </Pressable>
                  ))}
                </View>
              )}
            </View>

            {/* Environment */}
            <View style={s.section}>
              <Text style={s.sectionLabel}>ENVIRONMENT</Text>
              <View style={s.chipRow}>
                {ENVIRONMENT_TAGS.map((tag) => {
                  const active = filters.environments.includes(tag);
                  return (
                    <Pressable
                      key={tag}
                      style={[s.chip, active && s.chipActive]}
                      onPress={() => patch({ environments: toggleItem(filters.environments, tag) })}
                    >
                      <Text style={[s.chipText, active && s.chipTextActive]}>{tag}</Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            {/* Risk level */}
            <View style={s.section}>
              <Text style={s.sectionLabel}>RISK LEVEL (MAX SCORE)</Text>
              <View style={s.sliderLabels}>
                <Text style={s.sliderLabelText}>0</Text>
                <Text style={s.sliderLabelText}>{filters.riskLevelMax}</Text>
                <Text style={s.sliderLabelText}>100</Text>
              </View>
              <SimpleSlider
                value={filters.riskLevelMax}
                min={0}
                max={100}
                onChange={(riskLevelMax) => patch({ riskLevelMax })}
              />
              <Text style={s.hintText}>Lower to hide higher-risk areas</Text>
            </View>

            {/* Time of activity */}
            <View style={s.section}>
              <Text style={s.sectionLabel}>TIME OF ACTIVITY</Text>
              <View style={s.toggleGroup}>
                {ACTIVITY_TIMES.map((item) => {
                  const active = filters.activityTime === item.value;
                  return (
                    <Pressable
                      key={item.value}
                      style={[s.toggleItem, active && s.toggleItemActive]}
                      onPress={() =>
                        patch({ activityTime: active ? null : item.value })
                      }
                    >
                      <Text style={[s.toggleText, active && s.toggleTextActive]}>
                        {item.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            {/* Incident volume */}
            <View style={s.section}>
              <Text style={s.sectionLabel}>INCIDENT VOLUME</Text>
              <View style={s.minMaxRow}>
                <View style={s.minMaxBox}>
                  <Text style={s.minMaxLabel}>Min</Text>
                  <Text style={s.minMaxValue}>{filters.incidentVolumeMin}</Text>
                </View>
                <View style={s.minMaxBox}>
                  <Text style={s.minMaxLabel}>Max</Text>
                  <Text style={s.minMaxValue}>{filters.incidentVolumeMax}</Text>
                </View>
              </View>
              <Text style={s.subSliderLabel}>Minimum</Text>
              <SimpleSlider
                value={filters.incidentVolumeMin}
                min={0}
                max={100}
                onChange={(incidentVolumeMin) =>
                  patch({
                    incidentVolumeMin: Math.min(incidentVolumeMin, filters.incidentVolumeMax),
                  })
                }
              />
              <Text style={[s.subSliderLabel, { marginTop: 12 }]}>Maximum</Text>
              <SimpleSlider
                value={filters.incidentVolumeMax}
                min={0}
                max={100}
                onChange={(incidentVolumeMax) =>
                  patch({
                    incidentVolumeMax: Math.max(incidentVolumeMax, filters.incidentVolumeMin),
                  })
                }
              />
            </View>

            {/* Theft method */}
            <View style={s.section}>
              <Text style={s.sectionLabel}>THEFT METHOD</Text>
              <View style={s.chipRow}>
                {THEFT_METHODS.map((method) => {
                  const active = filters.theftMethods.includes(method);
                  return (
                    <Pressable
                      key={method}
                      style={[s.chip, s.theftChip, active && s.chipActive]}
                      onPress={() =>
                        patch({ theftMethods: toggleItem(filters.theftMethods, method) })
                      }
                    >
                      <Text style={[s.chipText, active && s.chipTextActive]}>{method}</Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          </ScrollView>
          <View style={s.footer}>
            <Text style={[s.matchText, matchCount === 0 && s.matchTextEmpty]}>
              {matchCount === 0
                ? "No high-risk locations found"
                : `${matchCount} location${matchCount === 1 ? "" : "s"} on map`}
            </Text>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const s = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  dim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.55)",
  },
  card: {
    width: "100%",
    maxWidth: 336,
    maxHeight: "88%",
    borderRadius: 32,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
    backgroundColor: "#1a1a1a",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.35,
    shadowRadius: 30,
    shadowOffset: { width: 0, height: 20 },
    elevation: 12,
  },
  scrollContent: {
    paddingBottom: 8,
  },
  footer: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "rgba(255,255,255,0.08)",
    paddingHorizontal: 24,
    paddingVertical: 14,
  },
  matchText: {
    color: GOLD,
    fontFamily: Fonts.bodyMedium,
    fontSize: 14,
    textAlign: "center",
  },
  matchTextEmpty: {
    color: "#e35a4f",
  },
  hintText: {
    marginTop: 4,
    color: MUTED,
    fontFamily: Fonts.body,
    fontSize: 11,
    lineHeight: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 8,
  },
  headerTitle: {
    flex: 1,
    color: TITLE,
    fontFamily: Fonts.titleMedium,
    fontSize: 22,
    lineHeight: 24,
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  resetText: {
    color: GOLD,
    fontFamily: Fonts.bodyMedium,
    fontSize: 14,
    lineHeight: 21,
  },
  closeBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.06)",
  },
  section: {
    paddingHorizontal: 24,
    marginTop: 22,
  },
  sectionLabel: {
    color: MUTED,
    fontFamily: Fonts.bodyMedium,
    fontSize: 13,
    lineHeight: 16.5,
    letterSpacing: 0.55,
    marginBottom: 12,
  },
  selectTrigger: {
    height: 48,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: INPUT_BORDER,
    backgroundColor: INPUT_BG,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  selectValue: {
    color: TEXT,
    fontFamily: Fonts.bodyMedium,
    fontSize: 14,
    lineHeight: 18,
  },
  selectMenu: {
    marginTop: 6,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: INPUT_BORDER,
    backgroundColor: INPUT_BG,
    overflow: "hidden",
  },
  selectItem: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  selectItemActive: {
    backgroundColor: "rgba(186,145,86,0.12)",
  },
  selectItemText: {
    color: TEXT,
    fontFamily: Fonts.bodyMedium,
    fontSize: 14,
  },
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  chip: {
    height: 42,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: CHIP_BORDER,
    backgroundColor: CHIP,
    paddingHorizontal: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  theftChip: {
    minWidth: "47%",
  },
  chipActive: {
    borderColor: GOLD,
    backgroundColor: "rgba(186,145,86,0.15)",
  },
  chipText: {
    color: TEXT,
    fontFamily: Fonts.bodyMedium,
    fontSize: 14,
    lineHeight: 18,
  },
  chipTextActive: {
    color: GOLD,
  },
  sliderLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  sliderLabelText: {
    color: "#fff",
    fontFamily: Fonts.bodyMedium,
    fontSize: 13,
    lineHeight: 19.5,
  },
  subSliderLabel: {
    color: MUTED,
    fontFamily: Fonts.body,
    fontSize: 12,
    marginBottom: 6,
  },
  sliderTrackWrap: {
    height: 36,
    justifyContent: "center",
    paddingVertical: 14,
  },
  sliderTrack: {
    height: 8,
    borderRadius: 999,
    backgroundColor: "#272727",
  },
  sliderFill: {
    position: "absolute",
    left: 0,
    height: 8,
    borderRadius: 999,
    backgroundColor: "#c6a477",
    shadowColor: "#c6a477",
    shadowOpacity: 0.4,
    shadowRadius: 6,
  },
  sliderThumb: {
    position: "absolute",
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 3,
    borderColor: "#c6a477",
    backgroundColor: "#fff",
  },
  toggleGroup: {
    flexDirection: "row",
    borderRadius: 999,
    borderWidth: 1,
    borderColor: INPUT_BORDER,
    backgroundColor: INPUT_BG,
    padding: 7,
    gap: 4,
  },
  toggleItem: {
    flex: 1,
    height: 41,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
  },
  toggleItemActive: {
    backgroundColor: "#3f3f3f",
    shadowColor: "#313131",
    shadowOpacity: 0.4,
    shadowRadius: 8,
  },
  toggleText: {
    color: TEXT,
    fontFamily: Fonts.bodyMedium,
    fontSize: 14,
    lineHeight: 21,
  },
  toggleTextActive: {
    color: "#fff",
    fontFamily: Fonts.bodyMedium,
  },
  minMaxRow: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 16,
  },
  minMaxBox: {
    flex: 1,
    height: 54,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: INPUT_BORDER,
    backgroundColor: INPUT_BG,
    paddingHorizontal: 17,
    justifyContent: "center",
  },
  minMaxLabel: {
    color: TEXT,
    fontFamily: Fonts.bodyMedium,
    fontSize: 14,
    lineHeight: 18,
  },
  minMaxValue: {
    color: GOLD,
    fontFamily: Fonts.bodyMedium,
    fontSize: 16,
    marginTop: 2,
  },
});
