/** Session-only: survives navigation, resets to off on app restart/reload. */
let travelModeOn = false;

/** Default: travel mode off until the user turns it on this session. */
export async function getTravelMode(): Promise<boolean> {
  return travelModeOn;
}

export async function setTravelMode(on: boolean): Promise<void> {
  travelModeOn = on;
}

/** Dark map while travel mode is on. Light map while it is off. */
export function mapScreenForTravelMode(on = travelModeOn): "MapDark" | "MapLight" {
  return on ? "MapDark" : "MapLight";
}
