import { create } from "zustand";

// Accent color stored as oklch hue (0–360) and chroma (0–0.37)
// oklch(lightness chroma hue) — perceptually uniform color space
// We keep lightness fixed per-theme and let the user pick hue + chroma
export interface AccentColor {
  h: number;   // hue: 0–360
  c: number;   // chroma: 0–0.37
}

interface ThemeStore {
  mode: "dark" | "light";
  accent: AccentColor;
  setMode: (mode: "dark" | "light") => void;
  toggleMode: () => void;
  setAccent: (accent: AccentColor) => void;
}

const DEFAULT_ACCENT: AccentColor = { h: 280, c: 0.22 }; // purple-ish

export const useThemeStore = create<ThemeStore>((set, get) => ({
  mode: "dark",
  accent: DEFAULT_ACCENT,

  setMode: (mode) => {
    set({ mode });
    applyTheme(mode, get().accent);
  },

  toggleMode: () => {
    const next = get().mode === "dark" ? "light" : "dark";
    set({ mode: next });
    applyTheme(next, get().accent);
  },

  setAccent: (accent) => {
    set({ accent });
    applyTheme(get().mode, accent);
  },
}));

// Apply theme by writing CSS custom properties to :root
// This is what makes everything update in real-time without re-rendering
export function applyTheme(mode: "dark" | "light", accent: AccentColor) {
  const root = document.documentElement;

  // Toggle dark class for Tailwind dark: variants
  root.classList.toggle("dark", mode === "dark");

  // oklch accent at different lightness levels for dark/light mode
  const l = mode === "dark" ? 0.72 : 0.52;
  const lBg = mode === "dark" ? 0.18 : 0.95;
  const lMuted = mode === "dark" ? 0.45 : 0.70;

  const { h, c } = accent;

  root.style.setProperty("--accent",        `oklch(${l} ${c} ${h})`);
  root.style.setProperty("--accent-muted",  `oklch(${lMuted} ${c * 0.8} ${h})`);
  root.style.setProperty("--accent-bg",     `oklch(${lBg} ${c * 0.3} ${h})`);
  root.style.setProperty("--accent-border", `oklch(${lBg - 0.1} ${c * 0.5} ${h})`);

  // Surface colors
  if (mode === "dark") {
    root.style.setProperty("--bg",           "#000000");
    root.style.setProperty("--bg-surface",   "#0a0a0a");
    root.style.setProperty("--bg-elevated",  "#111111");
    root.style.setProperty("--bg-hover",     "#1a1a1a");
    root.style.setProperty("--border",       "#1f1f1f");
    root.style.setProperty("--border-muted", "#141414");
    root.style.setProperty("--text",         "#a1a1aa");
    root.style.setProperty("--text-strong",  "#fafafa");
    root.style.setProperty("--text-muted",   "#52525b");
  } else {
    // #F5F5F5 in okhsl ≈ oklch(0.965 0 0) — neutral warm white
    root.style.setProperty("--bg",           "oklch(0.965 0 0)");
    root.style.setProperty("--bg-surface",   "oklch(0.985 0 0)");
    root.style.setProperty("--bg-elevated",  "oklch(1 0 0)");
    root.style.setProperty("--bg-hover",     "oklch(0.945 0 0)");
    root.style.setProperty("--border",       "oklch(0.91 0 0)");
    root.style.setProperty("--border-muted", "oklch(0.93 0 0)");
    root.style.setProperty("--text",         "oklch(0.44 0 0)");
    root.style.setProperty("--text-strong",  "oklch(0.14 0 0)");
    root.style.setProperty("--text-muted",   "oklch(0.64 0 0)");
  }
}

// Initialize on import — apply dark mode immediately (no flash)
applyTheme("dark", DEFAULT_ACCENT);
