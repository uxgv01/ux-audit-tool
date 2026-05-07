import {
  createContext,
  useContext,
  useState,
  type ReactNode,
  type Dispatch,
  type SetStateAction,
} from "react";
import { createReg, DEF_SETS } from "../lib/registry";
import type { Registry } from "../lib/types";

interface RegistryContextValue {
  reg: Registry;
  setReg: Dispatch<SetStateAction<Registry>>;
}

const Ctx = createContext<RegistryContextValue | null>(null);

export function RegistryProvider({ children }: { children: ReactNode }) {
  const [reg, setReg] = useState<Registry>(() => createReg(DEF_SETS));
  return <Ctx.Provider value={{ reg, setReg }}>{children}</Ctx.Provider>;
}

export function useRegistry(): RegistryContextValue {
  const v = useContext(Ctx);
  if (!v) throw new Error("useRegistry must be used inside RegistryProvider");
  return v;
}
