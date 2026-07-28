import { StyleSheet, TextInput, View, type StyleProp, type ViewStyle } from "react-native";
import Svg, { Path } from "react-native-svg";
import { Fonts } from "../constants/typography";

type Props = {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  style?: StyleProp<ViewStyle>;
};

function SearchIconMark({ color = "#023F3C" }: { color?: string }) {
  return (
    <View style={iconStyles.wrap}>
      <Svg width={15} height={15} viewBox="0 0 15 15" fill="none" style={iconStyles.circle}>
        <Path
          d="M7.49677 14.1605C11.1771 14.1605 14.1605 11.1771 14.1605 7.49677C14.1605 3.81648 11.1771 0.833008 7.49677 0.833008C3.81648 0.833008 0.833008 3.81648 0.833008 7.49677C0.833008 11.1771 3.81648 14.1605 7.49677 14.1605Z"
          stroke={color}
          strokeWidth={1.66594}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Svg>
      <Svg width={20} height={20} viewBox="0 0 20 20" fill="none">
        <Path
          d="M9.16279 15.8266C12.8431 15.8266 15.8266 12.8431 15.8266 9.16279C15.8266 5.48249 12.8431 2.49902 9.16279 2.49902C5.48249 2.49902 2.49902 5.48249 2.49902 9.16279C2.49902 12.8431 5.48249 15.8266 9.16279 15.8266Z"
          stroke={color}
          strokeWidth={1.66594}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Path
          d="M17.4924 17.4924L13.9106 13.9106"
          stroke={color}
          strokeWidth={1.66594}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Svg>
    </View>
  );
}

/** Design search mark: circle + handle (Figma export as two SVGs). */
export function CollectionSearchIcon({
  color = "#023F3C",
}: {
  color?: string;
}) {
  return <SearchIconMark color={color} />;
}

const iconStyles = StyleSheet.create({
  wrap: {
    width: 20,
    height: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  circle: {
    position: "absolute",
    left: 1.5,
    top: 1.5,
  },
});

export function CollectionSearchField({
  value,
  onChangeText,
  placeholder = "Search for a watch...",
  style,
}: Props) {
  return (
    <View style={[styles.root, style]}>
      <View style={styles.searchIconWrap} pointerEvents="none">
        <SearchIconMark />
      </View>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        style={styles.input}
        placeholderTextColor="#737373"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    position: "relative",
    width: 330,
    maxWidth: "100%",
    height: 57,
    alignSelf: "center",
    borderRadius: 16,
    borderWidth: 1.194,
    borderColor: "#C9C9C9",
    backgroundColor: "#FFF",
    justifyContent: "center",
  },
  searchIconWrap: {
    position: "absolute",
    left: 16,
    height: 57,
    justifyContent: "center",
    zIndex: 1,
  },
  input: {
    flex: 1,
    height: 57,
    paddingLeft: 48,
    paddingRight: 16,
    paddingVertical: 16,
    fontSize: 14,
    fontFamily: Fonts.body,
    color: "#282931",
  },
});
