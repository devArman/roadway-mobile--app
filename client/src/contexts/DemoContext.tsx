import { createContext, useContext, useState, ReactNode } from "react";

type Platform = "ios" | "android";
type AuthState = "guest" | "logged-in";

interface DemoState {
  platform: Platform;
  authState: AuthState;
  hasUpcomingMove: boolean;
  hasInvoices: boolean;
}

interface DemoContextType extends DemoState {
  setPlatform: (platform: Platform) => void;
  setAuthState: (state: AuthState) => void;
  setHasUpcomingMove: (has: boolean) => void;
  setHasInvoices: (has: boolean) => void;
  resetToDefaults: () => void;
}

const defaultState: DemoState = {
  platform: "ios",
  authState: "guest",
  hasUpcomingMove: false,
  hasInvoices: false,
};

const DemoContext = createContext<DemoContextType | undefined>(undefined);

export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DemoState>(defaultState);

  const value: DemoContextType = {
    ...state,
    setPlatform: (platform) => setState((s) => ({ ...s, platform })),
    setAuthState: (authState) => setState((s) => ({ ...s, authState })),
    setHasUpcomingMove: (hasUpcomingMove) => setState((s) => ({ ...s, hasUpcomingMove })),
    setHasInvoices: (hasInvoices) => setState((s) => ({ ...s, hasInvoices })),
    resetToDefaults: () => setState(defaultState),
  };

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const context = useContext(DemoContext);
  if (context === undefined) {
    throw new Error("useDemo must be used within a DemoProvider");
  }
  return context;
}
