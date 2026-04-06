import { atom } from "jotai";

// Jotai: fine-grained atomic state
// Atoms are NOT global singletons like Zustand — they're scoped to the React tree.
// They reset when the component unmounts (unless you use atomWithStorage etc.)

// ─── Counter demo ────────────────────────────────────────────────────────────
export const counterAtom = atom(0);

// Derived atom: reads from counterAtom, computes a new value
// Derived atoms are READ-ONLY by default
export const doubledCountAtom = atom((get) => get(counterAtom) * 2);

// Write-only atom: an action that resets the counter
// null as initial state, second arg is the "write" function
export const resetCounterAtom = atom(null, (_get, set) => {
  set(counterAtom, 0);
});

// ─── Code tab selection ───────────────────────────────────────────────────────
// Each course page has three panels; this atom tracks which is open
export type CoursePanel = "diagram" | "code" | "demo";
export const activePanelAtom = atom<CoursePanel>("diagram");

// ─── Copy-to-clipboard flash state ───────────────────────────────────────────
export const copiedAtom = atom(false);
