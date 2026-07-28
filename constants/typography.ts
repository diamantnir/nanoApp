/**
 * Typography constants — Oswald (titles) + Roboto (body text)
 *
 * Usage in StyleSheet:
 *   import { Fonts } from "../../constants/typography";
 *
 *   titleStyle: { fontFamily: Fonts.titleBold,  fontSize: 24 }
 *   bodyStyle:  { fontFamily: Fonts.bodyMedium, fontSize: 14 }
 *
 * Rule:
 *   Titles / headings / prominent labels  →  Oswald variant
 *   Body copy / descriptions / metadata   →  Roboto variant
 */

// ── Font family name strings (used in StyleSheet.create) ────────────────────

export const Fonts = {
  // Oswald — display / title family
  titleBold:      "Oswald_700Bold",
  titleSemiBold:  "Oswald_600SemiBold",
  titleMedium:    "Oswald_500Medium",
  title:          "Oswald_400Regular",
  titleLight:     "Oswald_300Light",

  // Roboto — body / UI text family
  bodyBold:       "Roboto_700Bold",
  bodyMedium:     "Roboto_500Medium",
  body:           "Roboto_400Regular",
  bodyLight:      "Roboto_300Light",
} as const;

// ── Font asset map — passed to useFonts() in App.tsx ────────────────────────
// Keys MUST match the Fonts values above so RN resolves the family names.

export {
  Oswald_300Light,
  Oswald_400Regular,
  Oswald_500Medium,
  Oswald_600SemiBold,
  Oswald_700Bold,
} from "@expo-google-fonts/oswald";

export {
  Roboto_300Light,
  Roboto_400Regular,
  Roboto_500Medium,
  Roboto_700Bold,
} from "@expo-google-fonts/roboto";
