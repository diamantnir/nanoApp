import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { StyleSheet, Text, View } from "react-native";
import { Fonts } from "../../constants/typography";
import type { InsuranceStackParamList } from "./insuranceNavigation";
import { useInsurance } from "./InsuranceContext";
import { Eyebrow, Ins, InsuranceScreen, OptionCard, ProgressBar, QuestionHeader } from "./ui";

type Props = NativeStackScreenProps<InsuranceStackParamList, "InsuranceFlights">;

export function InsuranceFlightsScreen({ navigation }: Props) {
  const { config, flightTierId, setFlightTierId } = useInsurance();

  return (
    <InsuranceScreen>
      <QuestionHeader step={3} onBack={() => navigation.goBack()} />
      <ProgressBar step={3} />
      <View style={styles.copy}>
        <Eyebrow>YOUR HABITS</Eyebrow>
        <Text style={styles.h1}>How many times a year do you fly with your watches?</Text>
        <Text style={styles.lead}>
          Trips, hotels, and airports are where most watches go missing, so flights weigh heavily on the price.
        </Text>
      </View>
      <View style={styles.list}>
        {config.flightTiers.map((tier) => (
          <OptionCard
            key={tier.id}
            title={tier.label}
            description={tier.description}
            selected={flightTierId === tier.id}
            onPress={() => {
              setFlightTierId(tier.id);
              navigation.navigate("InsuranceSecurity");
            }}
          />
        ))}
      </View>
      <Text style={styles.hint}>Tap an answer to continue</Text>
    </InsuranceScreen>
  );
}

const styles = StyleSheet.create({
  copy: { gap: 6 },
  h1: { fontFamily: Fonts.titleLight, fontSize: 30, lineHeight: 36, color: Ins.green },
  lead: { fontFamily: Fonts.bodyLight, fontSize: 14, lineHeight: 20, color: Ins.muted },
  list: { gap: 10 },
  hint: { textAlign: "center", fontFamily: Fonts.bodyLight, fontSize: 12, color: Ins.muted },
});
