import "./mapboxInit";
import { DefaultTheme, NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useState } from "react";
import { Text, TextInput, View } from "react-native";
import { AppErrorBoundary } from "./components/AppErrorBoundary";
import { LoadingPassImage } from "./components/LoadingPassImage";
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
import { InsuranceFlow } from "./screens/insurance/InsuranceFlow";
import type { RootStackParamList } from "./navigation/types";
import {
  Fonts,
  Oswald_300Light,
  Oswald_400Regular,
  Oswald_500Medium,
  Oswald_600SemiBold,
  Oswald_700Bold,
  Roboto_300Light,
  Roboto_400Regular,
  Roboto_500Medium,
  Roboto_700Bold,
} from "./constants/typography";
import { Colors } from "./constants/colors";

const navigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: Colors.appBackground,
  },
};

// Do not hold the native splash (preventAutoHideAsync): on Android, a splash that stays up
// while JS waits causes "App isn't responding" once the user taps. The JS loading view below
// covers font loading instead.
const FONT_LOAD_TIMEOUT_MS = 4000;

// Global Roboto Regular default — every <Text> / <TextInput> inherits this
// unless the style explicitly sets a different fontFamily.
// @ts-ignore
if (!Text.defaultProps) Text.defaultProps = {};
// @ts-ignore
Text.defaultProps.style = { fontFamily: Fonts.body };
// @ts-ignore
if (!TextInput.defaultProps) TextInput.defaultProps = {};
// @ts-ignore
TextInput.defaultProps.style = { fontFamily: Fonts.body };

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  const [fontsLoaded, fontError] = useFonts({
    Oswald_300Light,
    Oswald_400Regular,
    Oswald_500Medium,
    Oswald_600SemiBold,
    Oswald_700Bold,
    Roboto_300Light,
    Roboto_400Regular,
    Roboto_500Medium,
    Roboto_700Bold,
  });

  const [fontTimedOut, setFontTimedOut] = useState(false);
  const ready = fontsLoaded || fontError != null || fontTimedOut;

  useEffect(() => {
    SplashScreen.hideAsync().catch(() => {});
    const t = setTimeout(() => setFontTimedOut(true), FONT_LOAD_TIMEOUT_MS);
    return () => clearTimeout(t);
  }, []);

  if (!ready) {
    return (
      <View style={{ flex: 1, backgroundColor: "#ffffff", alignItems: "center", justifyContent: "center" }}>
        <LoadingPassImage size="page" />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: Colors.appBackground }}>
      <AppErrorBoundary>
        <SafeAreaProvider>
          <ProtectPopupProvider>
            <NavigationContainer theme={navigationTheme}>
              <StatusBar style="auto" />
              <Stack.Navigator
                initialRouteName="Onboarding"
                screenOptions={{ headerShown: false, animation: "fade" }}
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
                <Stack.Screen name="Insurance" component={InsuranceFlow} />
              </Stack.Navigator>
            </NavigationContainer>
          </ProtectPopupProvider>
        </SafeAreaProvider>
      </AppErrorBoundary>
    </View>
  );
}
