import { Image, StyleSheet, Text, View } from "react-native";
import { Camera, MapView, PointAnnotation } from "@rnmapbox/maps";
import { images } from "../constants/images";
import { LONDON_CENTER } from "../constants/londonMapMarkers";
import { MAPBOX_STYLE } from "../constants/mapboxStyles";
import type { MapMarker } from "../types/mapMarker";

type Props = {
  variant: "dark" | "light";
  markers: MapMarker[];
  center?: [number, number];
  zoomLevel?: number;
  height?: number;
  showUserMarker?: boolean;
};

/**
 * Real Mapbox GL map — only loaded when not in Expo Go (see LondonMapboxMap.tsx).
 */
export default function LondonMapboxMapImpl({
  variant,
  markers,
  center = LONDON_CENTER,
  zoomLevel = 12.2,
  height,
  showUserMarker = true,
}: Props) {
  const styleURL = variant === "dark" ? MAPBOX_STYLE.dark : MAPBOX_STYLE.light;
  const pinTextStyle =
    variant === "dark" ? styles.pinTextDark : styles.pinTextLight;

  return (
    <View
      style={[
        styles.container,
        height != null ? { height, flexGrow: 0 } : { flex: 1, minHeight: 200 },
      ]}
    >
      <MapView
        style={StyleSheet.absoluteFill}
        styleURL={styleURL}
        scaleBarEnabled={false}
        logoEnabled
        logoPosition={{ top: 10, right: 10 }}
        attributionEnabled
        attributionPosition={{ bottom: 4, left: 4 }}
        rotateEnabled
        pitchEnabled
        scrollEnabled
        zoomEnabled
      >
        <Camera
          defaultSettings={{
            centerCoordinate: center,
            zoomLevel,
          }}
        />
        {markers.map((m) => (
          <PointAnnotation
            key={m.id}
            id={`pin-${m.id}`}
            coordinate={m.coordinate}
            anchor={{ x: 0.5, y: 0 }}
          >
            <View style={styles.annotation}>
              <View
                style={[
                  styles.pinHead,
                  variant === "dark" ? styles.pinHeadDark : styles.pinHeadLight,
                ]}
              />
              <Text style={pinTextStyle}>{m.label}</Text>
            </View>
          </PointAnnotation>
        ))}
        {showUserMarker ? (
          <PointAnnotation
            id="user-center"
            coordinate={center}
            anchor={{ x: 0.5, y: 0.65 }}
          >
            <View
              style={variant === "dark" ? styles.userDark : styles.userLight}
            >
              <View style={styles.userRing2}>
                <View style={styles.userRing1}>
                  <View style={styles.userCore}>
                    <Image
                      source={{ uri: images.heroWatch }}
                      style={styles.userImg}
                      resizeMode="cover"
                    />
                  </View>
                </View>
              </View>
            </View>
          </PointAnnotation>
        ) : null}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: "100%", overflow: "hidden" },
  annotation: { alignItems: "center" },
  pinHead: {
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: "#fff",
  },
  pinHeadDark: { backgroundColor: "#ba9156" },
  pinHeadLight: { backgroundColor: "#ba9156" },
  pinTextDark: {
    marginTop: 4,
    fontSize: 11,
    color: "rgba(255,255,255,0.75)",
    textAlign: "center",
    maxWidth: 80,
  },
  pinTextLight: {
    marginTop: 4,
    fontSize: 11,
    color: "#023b39",
    textAlign: "center",
    maxWidth: 80,
  },
  userDark: { alignItems: "center", justifyContent: "center" },
  userLight: { alignItems: "center", justifyContent: "center" },
  userRing2: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "rgba(186, 145, 86, 0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  userRing1: {
    width: 66,
    height: 66,
    borderRadius: 33,
    backgroundColor: "rgba(186, 145, 86, 0.45)",
    alignItems: "center",
    justifyContent: "center",
  },
  userCore: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 3,
    borderColor: "#fff",
    backgroundColor: "#fff",
    overflow: "hidden",
  },
  userImg: { width: 44, height: 66, marginTop: -8, marginLeft: 0 },
});
