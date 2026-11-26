import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import { useMemo, useState } from "react";
import { Image, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { Fonts } from "../../constants/typography";
import type { InsuranceWatch } from "../../lib/insuranceConfig";
import type { InsuranceStackParamList } from "./insuranceNavigation";
import { useInsurance } from "./InsuranceContext";
import { Eyebrow, Ins, InsuranceScreen, PrimaryButton, ProgressBar, QuestionHeader } from "./ui";

type Props = NativeStackScreenProps<InsuranceStackParamList, "InsuranceWatches">;

export function InsuranceWatchesScreen({ navigation }: Props) {
  const { watches, importedCount, loadError, setWatchValue, setWatchYear, removeWatch, addWatch } = useInsurance();
  const [query, setQuery] = useState("");
  const [manualOpen, setManualOpen] = useState(false);
  const [brand, setBrand] = useState("");
  const [name, setName] = useState("");
  const [year, setYear] = useState("");
  const [value, setValue] = useState("");
  const [formError, setFormError] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return watches;
    return watches.filter((watch) =>
      [watch.brand, watch.name, watch.model].join(" ").toLowerCase().includes(q),
    );
  }, [query, watches]);

  const totalValue = watches.reduce((sum, watch) => sum + (watch.value || 0), 0);
  const canContinue = watches.length > 0 && totalValue > 0;

  const addManual = () => {
    const amount = Number(value.replace(/,/g, ""));
    const yearNum = Number(year);
    if (!name.trim()) {
      setFormError("Add a model name");
      return;
    }
    if (!Number.isFinite(amount) || amount <= 0) {
      setFormError("Add a value greater than 0");
      return;
    }
    if (year && (!Number.isFinite(yearNum) || yearNum < 1900 || yearNum > new Date().getFullYear() + 1)) {
      setFormError("Year should be between 1900 and next year");
      return;
    }
    const watch: InsuranceWatch = {
      key: `manual-${Date.now()}`,
      brand: brand.trim(),
      name: name.trim(),
      model: name.trim(),
      year: year.trim(),
      value: amount,
      manual: true,
    };
    addWatch(watch);
    setBrand("");
    setName("");
    setYear("");
    setValue("");
    setFormError("");
    setManualOpen(false);
  };

  return (
    <InsuranceScreen>
      <QuestionHeader step={1} onBack={() => navigation.goBack()} />
      <ProgressBar step={1} />
      <View style={styles.copy}>
        <Eyebrow>YOUR COLLECTION</Eyebrow>
        <Text style={styles.h1}>Which watches do you own?</Text>
        <Text style={styles.lead}>
          Search by brand or model, then confirm the year it was made and its value. Use your appraisal if you have one.
        </Text>
      </View>

      <View style={styles.search}>
        <Ionicons name="search" size={18} color={Ins.muted} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search brand, model or reference"
          placeholderTextColor={Ins.muted}
          style={styles.searchInput}
          autoCorrect={false}
        />
      </View>

      <View style={styles.banner}>
        <Ionicons name="checkmark-circle" size={16} color={Ins.green} />
        <Text style={styles.bannerTxt}>
          {importedCount} {importedCount === 1 ? "watch" : "watches"} imported from My Watches
        </Text>
      </View>
      {loadError ? <Text style={styles.error}>{loadError}</Text> : null}

      {filtered.map((watch) => (
        <View key={watch.key} style={styles.card}>
          <View style={styles.cardTop}>
            {watch.image ? (
              <Image source={{ uri: watch.image }} style={styles.thumb} resizeMode="contain" />
            ) : (
              <View style={styles.thumbFallback}>
                <Ionicons name="watch-outline" size={22} color={Ins.green} />
              </View>
            )}
            <View style={styles.meta}>
              {watch.brand ? <Text style={styles.brand}>{watch.brand.toUpperCase()}</Text> : null}
              <Text style={styles.name} numberOfLines={1}>{watch.name}</Text>
              {watch.model && watch.model !== watch.name ? (
                <Text style={styles.ref} numberOfLines={1}>{watch.model}</Text>
              ) : null}
            </View>
            <Pressable
              onPress={() => removeWatch(watch.key)}
              accessibilityLabel={`Remove ${watch.name}`}
              hitSlop={8}
            >
              <Ionicons name="close" size={18} color={Ins.muted} />
            </Pressable>
          </View>
          <View style={styles.fields}>
            <View style={styles.field}>
              <Text style={styles.fieldLabel}>YEAR MADE</Text>
              <TextInput
                value={watch.year}
                onChangeText={(text) => setWatchYear(watch.key, text.replace(/[^0-9]/g, "").slice(0, 4))}
                keyboardType="number-pad"
                placeholder="2021"
                placeholderTextColor="#b0b6b4"
                style={styles.fieldInput}
              />
            </View>
            <View style={styles.field}>
              <Text style={styles.fieldLabel}>VALUE</Text>
              <View style={styles.valueRow}>
                <Text style={styles.dollar}>$</Text>
                <TextInput
                  value={watch.value ? String(watch.value) : ""}
                  onChangeText={(text) => {
                    const cleaned = text.replace(/[^0-9.]/g, "");
                    const amount = Number(cleaned);
                    setWatchValue(watch.key, cleaned === "" || Number.isNaN(amount) ? 0 : amount);
                  }}
                  keyboardType="decimal-pad"
                  placeholder="0"
                  placeholderTextColor="#b0b6b4"
                  style={styles.valueInput}
                />
              </View>
            </View>
          </View>
        </View>
      ))}

      {filtered.length === 0 ? <Text style={styles.empty}>No watches match that search.</Text> : null}

      {manualOpen ? (
        <View style={styles.manual}>
          <Text style={styles.fieldLabel}>BRAND</Text>
          <TextInput value={brand} onChangeText={setBrand} placeholder="Rolex" placeholderTextColor="#b0b6b4" style={styles.manualInput} />
          <Text style={styles.fieldLabel}>MODEL</Text>
          <TextInput value={name} onChangeText={setName} placeholder="Submariner" placeholderTextColor="#b0b6b4" style={styles.manualInput} />
          <View style={styles.fields}>
            <View style={styles.field}>
              <Text style={styles.fieldLabel}>YEAR MADE</Text>
              <TextInput
                value={year}
                onChangeText={(text) => setYear(text.replace(/[^0-9]/g, "").slice(0, 4))}
                keyboardType="number-pad"
                placeholder="2021"
                placeholderTextColor="#b0b6b4"
                style={styles.manualInput}
              />
            </View>
            <View style={styles.field}>
              <Text style={styles.fieldLabel}>VALUE</Text>
              <TextInput
                value={value}
                onChangeText={setValue}
                keyboardType="decimal-pad"
                placeholder="10000"
                placeholderTextColor="#b0b6b4"
                style={styles.manualInput}
              />
            </View>
          </View>
          {formError ? <Text style={styles.error}>{formError}</Text> : null}
          <PrimaryButton label="Add this watch" onPress={addManual} />
        </View>
      ) : (
        <Pressable onPress={() => setManualOpen(true)} style={styles.addBtn}>
          <Text style={styles.addTxt}>Can&apos;t find it? Add a watch manually</Text>
        </Pressable>
      )}

      <Text style={styles.note}>
        Values come from your collection. Changes here are only for this estimate and are not saved.
      </Text>
      <PrimaryButton
        label="Continue"
        disabled={!canContinue}
        onPress={() => navigation.navigate("InsuranceLocation")}
      />
    </InsuranceScreen>
  );
}

const styles = StyleSheet.create({
  copy: { gap: 6 },
  h1: { fontFamily: Fonts.titleLight, fontSize: 30, lineHeight: 36, color: Ins.green },
  lead: { fontFamily: Fonts.bodyLight, fontSize: 14, lineHeight: 20, color: Ins.muted },
  search: {
    height: 48,
    borderRadius: 999,
    backgroundColor: Ins.mist,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 16,
  },
  searchInput: { flex: 1, fontFamily: Fonts.bodyLight, fontSize: 14, color: Ins.ink, paddingVertical: 0 },
  banner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "rgba(0,72,66,0.08)",
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  bannerTxt: { flex: 1, fontFamily: Fonts.body, fontSize: 13, color: Ins.green },
  card: { backgroundColor: Ins.mist, borderRadius: 20, padding: 16, gap: 12 },
  cardTop: { flexDirection: "row", alignItems: "center", gap: 12 },
  thumb: { width: 48, height: 48 },
  thumbFallback: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  meta: { flex: 1, gap: 2 },
  brand: { fontFamily: Fonts.bodyMedium, fontSize: 11, letterSpacing: 1.1, color: Ins.muted },
  name: { fontFamily: Fonts.titleLight, fontSize: 18, color: Ins.green },
  ref: { fontFamily: Fonts.bodyLight, fontSize: 11, color: Ins.muted },
  fields: { flexDirection: "row", gap: 8 },
  field: { flex: 1, gap: 4 },
  fieldLabel: { fontFamily: Fonts.bodyMedium, fontSize: 10, letterSpacing: 0.8, color: Ins.muted },
  fieldInput: {
    height: 40,
    borderRadius: 12,
    backgroundColor: "#fff",
    paddingHorizontal: 12,
    fontFamily: Fonts.body,
    fontSize: 14,
    color: Ins.ink,
  },
  valueRow: {
    height: 40,
    borderRadius: 12,
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    gap: 4,
  },
  dollar: { fontFamily: Fonts.bodyMedium, fontSize: 14, color: Ins.green },
  valueInput: { flex: 1, fontFamily: Fonts.body, fontSize: 14, color: Ins.ink, paddingVertical: 0 },
  empty: { fontFamily: Fonts.bodyLight, fontSize: 13, color: Ins.muted },
  addBtn: {
    borderRadius: 20,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: "rgba(20,26,25,0.25)",
    padding: 16,
    alignItems: "center",
  },
  addTxt: { fontFamily: Fonts.body, fontSize: 14, color: Ins.green, textAlign: "center" },
  manual: { backgroundColor: Ins.mist, borderRadius: 20, padding: 16, gap: 8 },
  manualInput: {
    height: 40,
    borderRadius: 12,
    backgroundColor: "#fff",
    paddingHorizontal: 12,
    fontFamily: Fonts.body,
    fontSize: 14,
    color: Ins.ink,
  },
  error: { fontFamily: Fonts.body, fontSize: 12, color: Ins.danger },
  note: { fontFamily: Fonts.bodyLight, fontSize: 12, lineHeight: 17, color: Ins.muted },
});
