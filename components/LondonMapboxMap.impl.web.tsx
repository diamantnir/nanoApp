import { forwardRef } from "react";

export type LondonMapboxMapHandle = {
  flyToCenter: (coordinate: [number, number], zoomLevel?: number) => void;
};

/** Web never mounts Mapbox. The parent screen shows its own fallback. */
const LondonMapboxMapWeb = forwardRef<LondonMapboxMapHandle>(
  function LondonMapboxMapWeb() {
    return null;
  },
);

export default LondonMapboxMapWeb;
