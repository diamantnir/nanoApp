import { Image, type ImageStyle, type StyleProp, type ViewStyle } from "react-native";
import { SvgUri } from "react-native-svg";

type Props = {
  uri: string;
  style?: StyleProp<ImageStyle & ViewStyle>;
  width: number;
  height: number;
  accessibilityLabel?: string;
};

export function RemoteIcon({ uri, style, width, height, accessibilityLabel }: Props) {
  if (uri.toLowerCase().endsWith(".svg")) {
    return (
      <SvgUri
        uri={uri}
        width={width}
        height={height}
        style={style as ViewStyle}
        pointerEvents="auto"
        accessibilityLabel={accessibilityLabel}
      />
    );
  }
  return (
    <Image
      source={{ uri }}
      style={[{ width, height }, style]}
      resizeMode="contain"
      accessibilityLabel={accessibilityLabel}
    />
  );
}
