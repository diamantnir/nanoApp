/** Approximate [lng, lat] in London for labels used in the UI. */
export const LONDON_CENTER: [number, number] = [-0.1276, 51.5074];

export const DEFAULT_ZOOM = 12.2;

export const DARK_MAP_MARKERS: {
  id: string;
  label: string;
  coordinate: [number, number];
}[] = [
  { id: "soho", label: "Soho", coordinate: [-0.1334, 51.5129] },
  { id: "chelsea", label: "Chelsea", coordinate: [-0.1657, 51.4882] },
  { id: "mayfair", label: "Mayfair", coordinate: [-0.1504, 51.5129] },
  { id: "shoreditch", label: "Shoreditch", coordinate: [-0.0752, 51.5256] },
];

export const LIGHT_MAP_MARKERS: {
  id: string;
  label: string;
  coordinate: [number, number];
}[] = [
  { id: "soho", label: "Soho", coordinate: [-0.1334, 51.5129] },
  { id: "shoreditch", label: "Shoreditch", coordinate: [-0.0752, 51.5256] },
  { id: "mayfair", label: "Mayfair", coordinate: [-0.1504, 51.5129] },
  { id: "chelsea", label: "Chelsea", coordinate: [-0.1682, 51.4905] },
];
