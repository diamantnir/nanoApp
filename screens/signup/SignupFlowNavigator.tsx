import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SignupFlowProvider } from "./SignupFlowContext";
import { SignupNanoProductScreen } from "./SignupNanoProductScreen";
import { SignupOtpScreen } from "./SignupOtpScreen";
import { SignupProfileScreen } from "./SignupProfileScreen";
import { SignupPurchaseScreen } from "./SignupPurchaseScreen";
import { SignupWatchScreen } from "./SignupWatchScreen";
import type { SignupStackParamList } from "./signupNavigation";

const Stack = createNativeStackNavigator<SignupStackParamList>();

function SignupStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="SignupWatch">
      <Stack.Screen name="SignupWatch" component={SignupWatchScreen} />
      <Stack.Screen name="SignupNano" component={SignupNanoProductScreen} />
      <Stack.Screen name="SignupPurchase" component={SignupPurchaseScreen} />
      <Stack.Screen name="SignupProfile" component={SignupProfileScreen} />
      <Stack.Screen name="SignupOtp" component={SignupOtpScreen} />
    </Stack.Navigator>
  );
}

export function SignupFlow() {
  return (
    <SignupFlowProvider>
      <SignupStack />
    </SignupFlowProvider>
  );
}
