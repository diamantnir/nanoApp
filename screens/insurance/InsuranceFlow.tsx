import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { View } from "react-native";
import { BottomNavBar } from "../../components/BottomNavBar";
import type { RootStackParamList } from "../../navigation/types";
import { InsuranceProvider } from "./InsuranceContext";
import { InsuranceEstimateScreen } from "./InsuranceEstimateScreen";
import { InsuranceFlightsScreen } from "./InsuranceFlightsScreen";
import { InsuranceLocationScreen } from "./InsuranceLocationScreen";
import { InsuranceOverviewScreen } from "./InsuranceOverviewScreen";
import { InsuranceSecurityScreen } from "./InsuranceSecurityScreen";
import { InsuranceWatchesScreen } from "./InsuranceWatchesScreen";
import type { InsuranceStackParamList } from "./insuranceNavigation";

const Stack = createNativeStackNavigator<InsuranceStackParamList>();

function InsuranceStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: "slide_from_right" }} initialRouteName="InsuranceOverview">
      <Stack.Screen name="InsuranceOverview" component={InsuranceOverviewScreen} />
      <Stack.Screen name="InsuranceWatches" component={InsuranceWatchesScreen} />
      <Stack.Screen name="InsuranceLocation" component={InsuranceLocationScreen} />
      <Stack.Screen name="InsuranceFlights" component={InsuranceFlightsScreen} />
      <Stack.Screen name="InsuranceSecurity" component={InsuranceSecurityScreen} />
      <Stack.Screen name="InsuranceEstimate" component={InsuranceEstimateScreen} />
    </Stack.Navigator>
  );
}

type Props = NativeStackScreenProps<RootStackParamList, "Insurance">;

export function InsuranceFlow({ route }: Props) {
  return (
    <InsuranceProvider initialWatch={route.params?.watch}>
      <View style={{ flex: 1 }}>
        <InsuranceStack />
        <BottomNavBar />
      </View>
    </InsuranceProvider>
  );
}
