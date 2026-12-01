import { useSyncExternalStore } from "react";

// loading -> fly (tulisan terbang ke navbar, Hero mulai) -> done
export type IntroPhase = "loading" | "fly" | "done";

let phase: IntroPhase = "loading";
const subs = new Set<() => void>();

export const getIntroPhase = () => phase;
export const setIntroPhase = (p: IntroPhase) => {
  phase = p;
  subs.forEach((f) => f());
};

export function useIntroPhase(): IntroPhase {
  return useSyncExternalStore(
    (cb) => {
      subs.add(cb);
      return () => {
        subs.delete(cb);
      };
    },
    () => phase,
    () => "loading" as IntroPhase
  );
}