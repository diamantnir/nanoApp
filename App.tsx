import "./mapboxInit";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { ProtectPopupProvider } from "./context/ProtectPopupContext";
import { OnboardingScreen } from "./screens/onboarding/OnboardingScreen";
import { SelectBrandScreen } from "./screens/selectBrand/SelectBrandScreen";
import { SelectWatchScreen } from "./screens/selectWatch/SelectWatchScreen";
import { PurchaseScreen } from "./screens/purchase/PurchaseScreen";
import { LoginEmailScreen } from "./screens/login/LoginEmailScreen";
import { LoginOtpScreen } from "./screens/login/LoginOtpScreen";
import { SignupFlow } from "./screens/signup/SignupFlowNavigator";
import { HomeScreen } from "./screens/home/HomeScreen";
import { ProfileScreen } from "./screens/profile/ProfileScreen";
import { EditProfileScreen } from "./screens/profile/EditProfileScreen";
import { ValueScreen } from "./screens/value/ValueScreen";
import { TutorialsScreen } from "./screens/tutorials/TutorialsScreen";
import { TutorialDetailScreen } from "./screens/tutorial/TutorialDetailScreen";
import { ProtectScreen } from "./screens/protect/ProtectScreen";
import { TermsScreen } from "./screens/legal/TermsScreen";
import { PrivacyScreen } from "./screens/legal/PrivacyScreen";
import { MapDarkScreen } from "./screens/map/MapDarkScreen";
import { MapLightScreen } from "./screens/map/MapLightScreen";
import type { RootStackParamList } from "./navigation/types";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <SafeAreaProvider>
      <ProtectPopupProvider>
        <NavigationContainer>
          <StatusBar style="auto" />
          <Stack.Navigator
            initialRouteName="Onboarding"
            screenOptions={{ headerShown: false, animation: "slide_from_right" }}
          >
            <Stack.Screen name="Onboarding" component={OnboardingScreen} />
            <Stack.Screen name="SelectBrand" component={SelectBrandScreen} />
            <Stack.Screen name="SelectWatch" component={SelectWatchScreen} />
            <Stack.Screen name="Purchase" component={PurchaseScreen} />
            <Stack.Screen name="LoginEmail" component={LoginEmailScreen} />
            <Stack.Screen name="LoginOtp" component={LoginOtpScreen} />
            <Stack.Screen name="SignupFlow" component={SignupFlow} />
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="Profile" component={ProfileScreen} />
            <Stack.Screen name="EditProfile" component={EditProfileScreen} />
            <Stack.Screen name="Value" component={ValueScreen} />
            <Stack.Screen name="Tutorials" component={TutorialsScreen} />
            <Stack.Screen name="Tutorial" component={TutorialDetailScreen} />
            <Stack.Screen name="Protect" component={ProtectScreen} />
            <Stack.Screen name="Terms" component={TermsScreen} />
            <Stack.Screen name="Privacy" component={PrivacyScreen} />
            <Stack.Screen name="MapDark" component={MapDarkScreen} />
            <Stack.Screen name="MapLight" component={MapLightScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </ProtectPopupProvider>
    </SafeAreaProvider>
  );
}
