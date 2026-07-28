import { Image, StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";

// eslint-disable-next-line @typescript-eslint/no-require-imports
const passImage = require("../assets/pass.jpg");

type Props = {
  style?: StyleProp<ViewStyle>;
  /** inline = inside cards/rows, card = section loader, page = full-screen */
  size?: "inline" | "card" | "page";
};

const WIDTH = {
  inline: 72,
  card: 120,
  page: 200,
} as const;

/** Branded loading image (pass.jpg) instead of ActivityIndicator spinners. */
export function LoadingPassImage({ style, size = "card" }: Props) {
  const width = WIDTH[size];
  return (
    <View style={[styles.wrap, style]}>
      <Image
        source={passImage}
        style={{ width, height: width * 1.45 }}
        resizeMode="contain"
        accessibilityLabel="Loading"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: "center",
    justifyContent: "center",
  },
});
