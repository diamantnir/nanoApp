import Svg, { Path } from "react-native-svg";
import { NAV_ICONS, NAV_MAP_PIN_COLOR, type NavTabKey } from "../constants/navIcons";
import { RemoteIcon } from "./RemoteIcon";

type Props = {
  tab: NavTabKey;
  size?: number;
  /** Tint for SVG tab icons; map pin uses `mapPinColor` when set, otherwise gold. */
  color?: string;
  mapPinColor?: string;
};

export function NavMenuIcon({ tab, size = 22, color, mapPinColor }: Props) {
  if (tab === "map") {
    const stroke = mapPinColor ?? color ?? NAV_MAP_PIN_COLOR;
    return (
      <Svg width={size} height={size} viewBox="0 0 27 27" fill="none">
        <Path
          d="M21.9834 10.9917C21.9834 16.4799 15.895 22.1956 13.8505 23.9609C13.6601 24.1041 13.4282 24.1816 13.1899 24.1816C12.9516 24.1816 12.7198 24.1041 12.5293 23.9609C10.4848 22.1956 4.39648 16.4799 4.39648 10.9917C4.39648 8.65951 5.32293 6.42287 6.97202 4.77378C8.62111 3.12469 10.8578 2.19824 13.1899 2.19824C15.5221 2.19824 17.7587 3.12469 19.4078 4.77378C21.0569 6.42287 21.9834 8.65951 21.9834 10.9917Z"
          stroke={stroke}
          strokeWidth={2.19836}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Path
          d="M13.1901 14.2892C15.0113 14.2892 16.4877 12.8128 16.4877 10.9916C16.4877 9.17045 15.0113 7.69409 13.1901 7.69409C11.3689 7.69409 9.89258 9.17045 9.89258 10.9916C9.89258 12.8128 11.3689 14.2892 13.1901 14.2892Z"
          stroke={stroke}
          strokeWidth={2.19836}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Svg>
    );
  }

  return (
    <RemoteIcon uri={NAV_ICONS[tab]} width={size} height={size} color={color} />
  );
}
