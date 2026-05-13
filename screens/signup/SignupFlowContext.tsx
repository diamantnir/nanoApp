import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

export type OwnsNanoClear = "yes" | "not-yet" | null;

export type SignupFlowState = {
  watchIds: string[];
  ownsNanoClear: OwnsNanoClear;
  purchaseOption: string | null;
  fullName: string;
  email: string;
};

type Ctx = SignupFlowState & {
  setWatchIds: (ids: string[]) => void;
  setOwnsNanoClear: (v: OwnsNanoClear) => void;
  setPurchaseOption: (id: string | null) => void;
  setFullName: (v: string) => void;
  setEmail: (v: string) => void;
  reset: () => void;
};

const SignupFlowContext = createContext<Ctx | null>(null);

export function SignupFlowProvider({ children }: { children: ReactNode }) {
  const [watchIds, setWatchIds] = useState<string[]>([]);
  const [ownsNanoClear, setOwnsNanoClear] = useState<OwnsNanoClear>(null);
  const [purchaseOption, setPurchaseOption] = useState<string | null>(null);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");

  const reset = useCallback(() => {
    setWatchIds([]);
    setOwnsNanoClear(null);
    setPurchaseOption(null);
    setFullName("");
    setEmail("");
  }, []);

  const value = useMemo(
    (): Ctx => ({
      watchIds,
      ownsNanoClear,
      purchaseOption,
      fullName,
      email,
      setWatchIds,
      setOwnsNanoClear,
      setPurchaseOption,
      setFullName,
      setEmail,
      reset,
    }),
    [watchIds, ownsNanoClear, purchaseOption, fullName, email, reset],
  );

  return <SignupFlowContext.Provider value={value}>{children}</SignupFlowContext.Provider>;
}

export function useSignupFlow(): Ctx {
  const c = useContext(SignupFlowContext);
  if (!c) throw new Error("useSignupFlow must be used within SignupFlowProvider");
  return c;
}
