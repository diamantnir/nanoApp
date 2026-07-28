import React, { createContext, useCallback, useContext, useState } from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { Fonts } from "../constants/typography";

type Ctx = { showProtectPopup: () => void };

const ProtectPopupContext = createContext<Ctx | undefined>(undefined);

export function ProtectPopupProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const showProtectPopup = useCallback(() => setOpen(true), []);

  return (
    <ProtectPopupContext.Provider value={{ showProtectPopup }}>
      {children}
      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable style={styles.overlay} onPress={() => setOpen(false)}>
          <View style={styles.card}>
            <Text style={styles.title}>Coming soon</Text>
            <Text style={styles.body}>This feature will be available in a future update.</Text>
            <Pressable style={styles.btn} onPress={() => setOpen(false)}>
              <Text style={styles.btnText}>OK</Text>
            </Pressable>
          </View>
        </Pressable>
      </Modal>
    </ProtectPopupContext.Provider>
  );
}

export function useProtectPopup(): Ctx {
  const v = useContext(ProtectPopupContext);
  if (!v) return { showProtectPopup: () => {} };
  return v;
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    width: "100%",
    maxWidth: 320,
  },
  title: { fontSize: 18, fontFamily: Fonts.titleBold, color: "#282931", marginBottom: 8 },
  body: { fontSize: 14, color: "#3e3e3e", marginBottom: 16 },
  btn: {
    alignSelf: "flex-end",
    backgroundColor: "#282931",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 24,
  },
  btnText: { color: "#fff", fontFamily: Fonts.bodyMedium },
});
