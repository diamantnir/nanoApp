import { useRef } from "react";
import {
  Keyboard,
  NativeSyntheticEvent,
  Platform,
  Pressable,
  StyleSheet,
  TextInput,
  TextInputKeyPressEventData,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { Fonts } from "../constants/typography";

export const OTP_LENGTH = 6;

export function parseOtpDigits(text: string, length = OTP_LENGTH): string[] {
  const cleaned = text.replace(/\D/g, "").slice(0, length);
  return [...cleaned.split(""), ...Array(length).fill("")].slice(0, length);
}

type Props = {
  digits: string[];
  onChange: (digits: string[]) => void;
  onFilled?: (code: string) => void;
  disabled?: boolean;
  length?: number;
  rowStyle?: StyleProp<ViewStyle>;
  cellStyle?: StyleProp<ViewStyle>;
};

export function OtpCodeInput({
  digits,
  onChange,
  onFilled,
  disabled = false,
  length = OTP_LENGTH,
  rowStyle,
  cellStyle,
}: Props) {
  const inputs = useRef<(TextInput | null)[]>([]);
  const hiddenRef = useRef<TextInput>(null);

  const applyDigits = (next: string[], focusFrom?: number) => {
    onChange(next);
    const code = next.join("");
    if (code.length === length && !next.includes("")) {
      Keyboard.dismiss();
      onFilled?.(code);
      return;
    }
    if (focusFrom !== undefined) {
      const idx = Math.min(focusFrom + 1, length - 1);
      inputs.current[idx]?.focus();
    }
  };

  const handleChange = (index: number, text: string) => {
    const digitsOnly = text.replace(/\D/g, "");
    if (digitsOnly.length > 1) {
      applyDigits(parseOtpDigits(digitsOnly, length));
      return;
    }
    const next = [...digits];
    next[index] = digitsOnly.slice(-1);
    applyDigits(next, digitsOnly ? index : undefined);
  };

  const onKeyPress = (
    index: number,
    e: NativeSyntheticEvent<TextInputKeyPressEventData>,
  ) => {
    if (e.nativeEvent.key !== "Backspace") return;
    if (digits[index]) {
      const next = [...digits];
      next[index] = "";
      onChange(next);
      return;
    }
    if (index > 0) {
      inputs.current[index - 1]?.focus();
      const next = [...digits];
      next[index - 1] = "";
      onChange(next);
    }
  };

  const code = digits.join("");

  return (
    <View>
      <TextInput
        ref={hiddenRef}
        value={code}
        onChangeText={(t) => applyDigits(parseOtpDigits(t, length))}
        textContentType="oneTimeCode"
        autoComplete={Platform.OS === "android" ? "sms-otp" : "one-time-code"}
        keyboardType="number-pad"
        maxLength={length}
        caretHidden
        editable={!disabled}
        importantForAutofill="yes"
        style={styles.hiddenOtp}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      />
      <Pressable
        style={[styles.row, rowStyle]}
        onPress={() => {
          if (disabled) return;
          hiddenRef.current?.focus();
          inputs.current[0]?.focus();
        }}
      >
        {digits.map((d, i) => (
          <TextInput
            key={`otp-${i}`}
            ref={(r) => {
              inputs.current[i] = r;
            }}
            value={d}
            onChangeText={(t) => handleChange(i, t)}
            onKeyPress={(e) => onKeyPress(i, e)}
            keyboardType="number-pad"
            maxLength={i === 0 ? length : 1}
            textContentType={i === 0 ? "oneTimeCode" : "none"}
            autoComplete={i === 0 && Platform.OS === "android" ? "sms-otp" : "off"}
            textAlign="center"
            style={[styles.cell, cellStyle]}
            editable={!disabled}
            accessibilityLabel={`Digit ${i + 1}`}
          />
        ))}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  hiddenOtp: {
    position: "absolute",
    width: 1,
    height: 1,
    opacity: 0,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
  },
  cell: {
    flex: 1,
    height: 55,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#d8d8d8",
    backgroundColor: "#fff",
    fontSize: 18,
    fontFamily: Fonts.bodyMedium,
    color: "#201e1e",
  },
});
