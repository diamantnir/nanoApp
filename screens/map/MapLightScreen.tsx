import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { MapDarkScreen } from "./MapDarkScreen";
import type { RootStackParamList } from "../../navigation/types";

type Props = NativeStackScreenProps<RootStackParamList, "MapLight">;

/**
 * Travel Mode off. Same map behavior as the dark screen, with a white
 * bottom sheet and #004842 accents.
 */
export function MapLightScreen(props: Props) {
  return <MapDarkScreen {...props} appearance="light" />;
}
