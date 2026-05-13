import type { MapMarker } from "../types/mapMarker";

/** Approximate [lng, lat] in London for labels used in the UI. */
export const LONDON_CENTER: [number, number] = [-0.1276, 51.5074];

export const DEFAULT_ZOOM = 13;

function enrichLondonDemo(m: Omit<MapMarker, "subtitle" | "details" | "kind">): MapMarker {
  const [lng, lat] = m.coordinate;
  return {
    ...m,
    subtitle: "London · offline reference",
    kind: "london-demo",
    details: [
      { label: "Area", value: m.label },
      {
        label: "Coordinates (lat, lng)",
        value: `${lat.toFixed(4)}, ${lng.toFixed(4)}`,
      },
      {
        label: "Note",
        value: "Shown when Travel Mode is off. Enable Travel Mode for live city risk pins.",
      },
    ],
  };
}

const DARK_RAW: Omit<MapMarker, "subtitle" | "details" | "kind">[] = [
  { id: "soho", label: "Soho", coordinate: [-0.1334, 51.5129] },
  { id: "chelsea", label: "Chelsea", coordinate: [-0.1657, 51.4882] },
  { id: "mayfair", label: "Mayfair", coordinate: [-0.1504, 51.5129] },
  { id: "shoreditch", label: "Shoreditch", coordinate: [-0.0752, 51.5256] },
];

const LIGHT_RAW: Omit<MapMarker, "subtitle" | "details" | "kind">[] = [
  { id: "soho", label: "Soho", coordinate: [-0.1334, 51.5129] },
  { id: "shoreditch", label: "Shoreditch", coordinate: [-0.0752, 51.5256] },
  { id: "mayfair", label: "Mayfair", coordinate: [-0.1504, 51.5129] },
  { id: "chelsea", label: "Chelsea", coordinate: [-0.1682, 51.4905] },
];

export const DARK_MAP_MARKERS: MapMarker[] = DARK_RAW.map(enrichLondonDemo);
export const LIGHT_MAP_MARKERS: MapMarker[] = LIGHT_RAW.map(enrichLondonDemo);
