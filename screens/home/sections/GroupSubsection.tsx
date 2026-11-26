import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { useState } from "react";
import { ViewAllChevronIcon } from "../../../components/ViewAllChevronIcon";
import { LoadingPassImage } from "../../../components/LoadingPassImage";
import { RemoteIcon } from "../../../components/RemoteIcon";
import { Colors } from "../../../constants/colors";
import { Fonts } from "../../../constants/typography";
import { WatchDetailModal } from "../../../components/WatchDetailModal";
import { API_CONFIG, buildApiUrl } from "../../../lib/userApi";
import * as session from "../../../lib/session";
import type { RootStackParamList } from "../../../navigation/types";

export type HomeWatchCard = {
  _id: string;
  name: string;
  brand: string;
  image: string;
  value: number;
  features?: string[];
  video?: string;
  year?: number;
};

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, keyof RootStackParamList>;
  watches: HomeWatchCard[];
  watchesLoading: boolean;
};

const CARD_GAP = 8;
const SIDE_PADDING = 16;

export function GroupSubsection({ navigation, watches, watchesLoading }: Props) {
  const { width: screenWidth } = useWindowDimensions();
  const containerWidth = Math.min(screenWidth, 393) - SIDE_PADDING * 2;
  const cardWidth = (containerWidth - CARD_GAP * 2) / 3;

  const [selectedWatch, setSelectedWatch] = useState<HomeWatchCard | null>(null);

  const handleSaveYear = async (watchId: string, year: number) => {
    const uid = await session.getUserId();
    if (!uid) return;
    await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.USER_WATCHES.UPDATE_YEAR), {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: uid, watchId, year }),
    });
  };

  const handleWatchTutorial = (watch: { _id?: string; name?: string; brand?: string; image?: string; features?: string[]; video?: string; year?: number }) => {
    setSelectedWatch(null);
    navigation.navigate("Tutorial", {
      selectedWatch: {
        _id: watch._id,
        name: watch.name,
        brandId: { name: watch.brand },
        images: watch.image ? [watch.image] : undefined,
        features: watch.features,
        video: watch.video,
        year: watch.year,
      },
      videoUrl: watch.video,
      watchName: watch.name,
      brandName: watch.brand,
    });
  };

  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <Text style={styles.title}>My Watch Collection</Text>
        <Pressable
          onPress={() => navigation.navigate("Tutorials")}
          style={styles.viewAllBtn}
          hitSlop={8}
        >
          <Text style={styles.viewAllTxt}>View all</Text>
          <ViewAllChevronIcon />
        </Pressable>
      </View>

      {watchesLoading ? (
        <LoadingPassImage size="card" style={styles.loader} />
      ) : (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.watchScroll}
          contentContainerStyle={styles.row}
        >
          {watches.map((watch) => (
            <Pressable
              key={watch._id}
              style={[styles.watchCard, { width: cardWidth }]}
              onPress={() => setSelectedWatch(watch)}
            >
              <RemoteIcon uri={watch.image} width={58} height={84} style={{ marginTop: -25 }} />
              <Text style={styles.watchName} numberOfLines={2}>
                {watch.name}
              </Text>
              <Text style={styles.watchBrand} numberOfLines={1}>
                {watch.brand}
              </Text>
            </Pressable>
          ))}

          <Pressable
            style={[styles.addCard, { width: cardWidth }]}
            onPress={() => navigation.navigate("SelectBrand")}
          >
            <Ionicons name="add" size={44} color="#014d47" />
            <Text style={styles.addLabel}>Add New</Text>
          </Pressable>
        </ScrollView>
      )}

      <WatchDetailModal
        visible={!!selectedWatch}
        watch={
          selectedWatch
            ? {
                _id: selectedWatch._id,
                name: selectedWatch.name,
                brand: selectedWatch.brand,
                image: selectedWatch.image,
                features: selectedWatch.features,
                video: selectedWatch.video,
                year: selectedWatch.year,
                value: selectedWatch.value,
              }
            : null
        }
        onClose={() => setSelectedWatch(null)}
        onSaveYear={handleSaveYear}
        onWatchTutorial={handleWatchTutorial}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: 8,
    backgroundColor: Colors.appBackground,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    fontSize: 22,
    fontFamily: Fonts.title,
    color: "#023F3C",
    lineHeight: 30,
  },
  viewAllBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  viewAllTxt: {
    fontSize: 16,
    fontFamily: Fonts.bodyMedium,
    color: "#014d47",
  },
  loader: {
    marginVertical: 20,
  },
  watchScroll: {
    marginLeft: 25,
  },
  row: {
    flexDirection: "row",
    gap: CARD_GAP,
    paddingTop: 20,
    paddingBottom: 4,
  },
  watchCard: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#d8d5d0",
    backgroundColor: Colors.surface,
    alignItems: "center",
    paddingHorizontal: 8,
    paddingTop: 4,
    paddingBottom: 12,
    aspectRatio: 0.88,
    justifyContent: "flex-start",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },
  watchName: {
    marginTop: 8,
    fontSize: 13,
    fontFamily: Fonts.titleSemiBold,
    color: "#014d47",
    textAlign: "center",
    lineHeight: 17,
  },
  watchBrand: {
    marginTop: 3,
    fontSize: 12,
    color: "#5d5b58",
    textAlign: "center",
  },
  addCard: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#d8d5d0",
    backgroundColor: Colors.surface,
    alignItems: "center",
    justifyContent: "center",
    aspectRatio: 0.88,
    gap: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },
  addLabel: {
    fontSize: 15,
    fontFamily: Fonts.bodyMedium,
    color: "#014d47",
  },
});
