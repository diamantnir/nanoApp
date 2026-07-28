import type { RootStackParamList } from "../navigation/types";

export type NavTabKey = "home" | "value" | "map" | "watches" | "profile";

/** Same SVG assets as `BottomNavBar` footer tabs (map uses inline pin SVG). */
export const NAV_ICONS: Record<Exclude<NavTabKey, "map">, string> = {
  home: "https://c.animaapp.com/mq8bqxij1aKtdk/img/icon-3.svg",
  value: "https://c.animaapp.com/mq8bqxij1aKtdk/img/icon.svg",
  watches: "https://c.animaapp.com/mq8bqxij1aKtdk/img/icon-2.svg",
  profile: "https://c.animaapp.com/mq8bqxij1aKtdk/img/icon-1.svg",
};

export const NAV_MAP_PIN_COLOR = "#BA9156";

export const MAIN_NAV_MENU = [
  { label: "Home", tab: "home" as const, screen: "Home" as keyof RootStackParamList },
  { label: "Map", tab: "map" as const, screen: "MapDark" as keyof RootStackParamList },
  { label: "Value", tab: "value" as const, screen: "Value" as keyof RootStackParamList },
  { label: "Watches", tab: "watches" as const, screen: "Tutorials" as keyof RootStackParamList },
  { label: "Profile", tab: "profile" as const, screen: "Profile" as keyof RootStackParamList },
] as const;
