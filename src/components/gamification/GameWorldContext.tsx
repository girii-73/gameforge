"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { eventContent } from "@/content/event";
import { useEnhancedEffects } from "@/hooks/useEnhancedEffects";

type WorldTheme = "night" | "day";
type WorldWeather = "clear" | "snow";
type WorldGamemode = "survival" | "creative";

interface Preferences {
  theme: WorldTheme;
  weather: WorldWeather;
  gamemode: WorldGamemode;
}

interface GameWorldContextValue extends Preferences {
  allowEffects: boolean;
  consoleOpen: boolean | null;
  termsOpen: boolean;
  termsViewOnly: boolean;
  setTheme: (theme: WorldTheme) => void;
  toggleTheme: () => void;
  setWeather: (weather: WorldWeather) => void;
  setGamemode: (mode: WorldGamemode) => void;
  openConsole: () => void;
  closeConsole: () => void;
  openTermsModal: (viewOnly?: boolean) => void;
  closeTermsModal: () => void;
  registerLogoTap: () => void;
}

const STORAGE_KEY = "gf_world_state_v1";
const DEFAULTS: Preferences = { theme: "night", weather: "clear", gamemode: "survival" };
const CLASSIC_CODE = [
  "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight",
  "ArrowLeft", "ArrowRight", "b", "a",
];

const GameWorldContext = createContext<GameWorldContextValue | null>(null);

export function GameWorldProvider({ children }: { children: ReactNode }) {
  const allowEffects = useEnhancedEffects();
  const [preferences, setPreferences] = useState(DEFAULTS);
  // Keep console history after first use, without loading it on ordinary visits.
  const [consoleOpen, setConsoleOpen] = useState<boolean | null>(null);
  const [terms, setTerms] = useState<"register" | "view" | null>(null);
  const prevFocus = useRef<HTMLElement | null>(null);
  const logoTaps = useRef({ count: 0, lastAt: 0 });
  const themeTimer = useRef<number>(0);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw) as Partial<Preferences>;
      const restored: Preferences = {
        theme: saved.theme === "day" ? "day" : "night",
        weather: saved.weather === "snow" ? "snow" : "clear",
        gamemode: saved.gamemode === "creative" ? "creative" : "survival",
      };
      const frame = requestAnimationFrame(() => setPreferences(restored));
      return () => cancelAnimationFrame(frame);
    } catch {
      // Storage may be disabled or contain an invalid preference.
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = preferences.theme;
    if (preferences === DEFAULTS) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
    } catch {
      // Theme switching still works without storage.
    }
  }, [preferences]);

  useEffect(() => () => {
    window.clearTimeout(themeTimer.current);
    delete document.documentElement.dataset.themeTransitioning;
  }, []);

  const setTheme = (theme: WorldTheme) => {
    document.documentElement.dataset.themeTransitioning = "true";
    window.clearTimeout(themeTimer.current);
    themeTimer.current = window.setTimeout(() => {
      delete document.documentElement.dataset.themeTransitioning;
    }, 750);
    setPreferences((prev) => ({ ...prev, theme }));
  };

  const setGamemode = useCallback((gamemode: WorldGamemode) => {
    setPreferences((prev) => ({ ...prev, gamemode }));
  }, []);

  const registerLogoTap = () => {
    const now = Date.now();
    const taps = logoTaps.current;
    taps.count = now - taps.lastAt > 2500 ? 1 : taps.count + 1;
    taps.lastAt = now;
    if (taps.count === 5) {
      taps.count = 0;
      setGamemode("creative");
    }
  };

  const openTermsModal = (viewOnly = false) => {
    if (document.activeElement instanceof HTMLElement) {
      prevFocus.current = document.activeElement;
    }
    if (consoleOpen) setConsoleOpen(false);
    setTerms(viewOnly ? "view" : "register");
  };

  const closeTermsModal = useCallback(() => {
    setTerms(null);
    const restore = prevFocus.current;
    prevFocus.current = null;
    if (restore) requestAnimationFrame(() => restore.focus({ preventScroll: true }));
  }, []);

  useEffect(() => {
    if (!terms) return;
    const root = document.documentElement;
    const overflow = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = overflow;
    };
  }, [terms]);

  useEffect(() => {
    let index = 0;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (terms) closeTermsModal();
        if (consoleOpen) setConsoleOpen(false);
        return;
      }
      const target = e.target;
      if (terms || e.ctrlKey || e.metaKey || e.altKey || !eventContent.easterEggs.enabled) return;
      if (target instanceof HTMLElement && (target.matches("input, textarea") || target.isContentEditable)) return;
      if (e.key === "/" && eventContent.easterEggs.enableConsole) {
        e.preventDefault();
        setConsoleOpen(true);
      }
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      index = key === CLASSIC_CODE[index] ? index + 1 : Number(key === CLASSIC_CODE[0]);
      if (index === CLASSIC_CODE.length) {
        index = 0;
        setGamemode("creative");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [terms, consoleOpen, closeTermsModal, setGamemode]);

  return (
    <GameWorldContext.Provider
      value={{
        ...preferences,
        allowEffects,
        consoleOpen,
        termsOpen: terms !== null,
        termsViewOnly: terms === "view",
        setTheme,
        toggleTheme: () => setTheme(preferences.theme === "night" ? "day" : "night"),
        setWeather: (weather) => setPreferences((prev) => ({ ...prev, weather })),
        setGamemode,
        openConsole: () => setConsoleOpen(true),
        closeConsole: () => setConsoleOpen(false),
        openTermsModal,
        closeTermsModal,
        registerLogoTap,
      }}
    >
      {children}
    </GameWorldContext.Provider>
  );
}

export function useGameWorld(): GameWorldContextValue {
  const ctx = useContext(GameWorldContext);
  if (!ctx) {
    throw new Error("useGameWorld must be used inside GameWorldProvider");
  }
  return ctx;
}
