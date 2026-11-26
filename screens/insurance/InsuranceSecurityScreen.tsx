import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { StyleSheet, Text, View } from "react-native";
import { Fonts } from "../../constants/typography";
import type { InsuranceStackParamList } from "./insuranceNavigation";
import { useInsurance } from "./InsuranceContext";
import { Eyebrow, Ins, InsuranceScreen, OptionCard, ProgressBar, QuestionHeader } from "./ui";

type Props = NativeStackScreenProps<InsuranceStackParamList, "InsuranceSecurity">;

export function InsuranceSecurityScreen({ navigation }: Props) {
  const { config, securityId, setSecurityId } = useInsurance();

  return (
    <InsuranceScreen>
      <QuestionHeader step={4} onBack={() => navigation.goBack()} />
      <ProgressBar step={4} />
      <View style={styles.copy}>
        <Eyebrow>YOUR HABITS</Eyebrow>
        <Text style={styles.h1}>Where are they kept when you are not wearing them?</Text>
        <Text style={styles.lead}>
          A safe and an alarm are the simplest ways to bring a premium down.
        </Text>
      </View>
      <View style={styles.list}>
        {config.securityOptions.map((option) => (
          <OptionCard
            key={option.id}
            title={option.label}
            description={option.description}
            selected={securityId === option.id}
            onPress={() => {
              setSecurityId(option.id);
              navigation.navigate("InsuranceEstimate");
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
