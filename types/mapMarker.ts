export type MapMarkerDetailRow = {
  label: string;
  value: string;
};

export type MapMarker = {
  id: string;
  label: string;
  coordinate: [number, number];
  /** Shown under the title (e.g. country, layer name). */
  subtitle?: string;
  /** Key / value rows — "intel card" style like geospatial viewers. */
  details?: MapMarkerDetailRow[];
  /** Indicates data source for styling copy. */
  kind?: "risk-city" | "london-demo" | "user" | "mapbox-geocode";
  /** 0–100 watch-theft risk score (average of neighborhood filter_data.watch_theft_risk). */
  riskScore?: number;
};
