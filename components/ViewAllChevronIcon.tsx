import Svg, { Path } from "react-native-svg";

type Props = {
  size?: number;
  color?: string;
};

/** Chevron used beside “View all” / “Explore Map” links (Figma export). */
export function ViewAllChevronIcon({ size = 14, color = "#023F3C" }: Props) {
  return (
    <Svg width={size} height={size} viewBox="0 0 14 14" fill="none">
      <Path
        d="M5.24707 10.4941L8.7451 6.99607L5.24707 3.49805"
        stroke={color}
        strokeWidth={1.16601}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
