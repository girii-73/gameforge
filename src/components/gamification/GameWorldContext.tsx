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
import type Lenis from "lenis";
import { eventContent } from "@/content/event";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";
import { soundEngine } from "@/lib/sound";

export type WorldTheme = "night" | "day";
export type WorldWeather = "clear" | "snow";
export type WorldGamemode = "survival" | "creative";

export interface InventoryCounts {
  grass: number;
  dirt: number;
  diamondBonus: number;
  mobSparks: number;
}

export interface ToastItem {
  id: string;
  title: string;
  isCreative?: boolean;
}

export interface ActiveMob {
  id: number;
  variant: string;
  direction: 1 | -1;
}

interface PersistedState {
  theme: WorldTheme;
  weather: WorldWeather;
  gamemode: WorldGamemode;
  inventory: InventoryCounts;
  foundDiamonds: string[];
}

const STORAGE_KEY = "gf_world_state_v1";

const DEFAULT_PERSISTED: PersistedState = {
  theme: "night",
  weather: "clear",
  gamemode: "survival",
  inventory: { grass: 0, dirt: 0, diamondBonus: 0, mobSparks: 0 },
  foundDiamonds: [],
};

interface GameWorldContextValue {
  theme: WorldTheme;
  weather: WorldWeather;
  gamemode: WorldGamemode;
  inventory: InventoryCounts;
  foundDiamonds: string[];
  hasCollectedAny: boolean;
  treasureOpen: boolean;
  consoleOpen: boolean;
  termsOpen: boolean;
  termsViewOnly: boolean;
  termsSession: number;
  toast: ToastItem | null;
  activeMob: ActiveMob | null;
  confettiSignal: number;
  setTheme: (next: WorldTheme) => void;
  toggleTheme: () => void;
  setWeather: (next: WorldWeather) => void;
  setGamemode: (next: WorldGamemode) => void;
  openConsole: () => void;
  closeConsole: () => void;
  openTreasure: () => void;
  closeTreasure: () => void;
  openTermsModal: (viewOnly?: boolean) => void;
  closeTermsModal: () => void;
  collectBlock: (kind: "grass" | "dirt") => void;
  collectDiamond: (id: string) => boolean;
  giveBonusItem: (kind: "diamond" | "grass" | "dirt") => void;
  summonMob: (variant?: string) => void;
  popMob: () => void;
  triggerToast: (id: string, title: string, isCreative?: boolean) => void;
  triggerConfetti: () => void;
  registerLogoTap: () => void;
  scrollToTarget: (href: string) => void;
}

const GameWorldContext = createContext<GameWorldContextValue | null>(null);

export function GameWorldProvider({ children }: { children: ReactNode }) {
  const { isFinePointerDesktop, reducedMotion } = useDeviceCapabilities();
  const [state, setState] = useState<PersistedState>(DEFAULT_PERSISTED);
  const [treasureOpen, setTreasureOpen] = useState(false);
  const [consoleOpen, setConsoleOpen] = useState(false);
  const [termsState, setTermsState] = useState<{ open: boolean; viewOnly: boolean; session: number }>({
    open: false,
    viewOnly: false,
    session: 0,
  });
  const [toast, setToast] = useState<ToastItem | null>(null);
  const [activeMob, setActiveMob] = useState<ActiveMob | null>(null);
  const [confettiSignal, setConfettiSignal] = useState(0);

  const lenisRef = useRef<Lenis | null>(null);
  const toastTimerRef = useRef<number>(0);
  const logoTapRef = useRef<{ count: number; lastAt: number }>({ count: 0, lastAt: 0 });
  const hydratedRef = useRef(false);
  const prevFocusRef = useRef<HTMLElement | null>(null);

  // Hydrate persisted state safely from localStorage
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<PersistedState>;
          setState({
            theme: parsed.theme === "day" ? "day" : "night",
            weather: parsed.weather === "snow" ? "snow" : "clear",
            gamemode: parsed.gamemode === "creative" ? "creative" : "survival",
            inventory: {
              grass: Number(parsed.inventory?.grass) || 0,
              dirt: Number(parsed.inventory?.dirt) || 0,
              diamondBonus: Number(parsed.inventory?.diamondBonus) || 0,
              mobSparks: Number(parsed.inventory?.mobSparks) || 0,
            },
            foundDiamonds: Array.isArray(parsed.foundDiamonds)
              ? parsed.foundDiamonds.filter((x): x is string => typeof x === "string")
              : [],
          });
        }
      } catch {
        // Ignore storage errors
      } finally {
        hydratedRef.current = true;
      }
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  // Persist state & sync document theme attribute
  useEffect(() => {
    document.documentElement.dataset.theme = state.theme;
    if (!hydratedRef.current) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors
    }
  }, [state]);

  // Lenis smooth scroll on desktop pointer devices ONLY, dynamically imported and synced to GSAP ticker
  useEffect(() => {
    if (!isFinePointerDesktop || reducedMotion) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return;
    }

    let cancelled = false;
    let cleanup: (() => void) | null = null;

    void Promise.all([
      import("lenis"),
      import("gsap"),
      import("gsap/ScrollTrigger"),
    ]).then(([lenisMod, gsapMod, stMod]) => {
      if (cancelled) return;
      const LenisCtor = lenisMod.default;
      const gsap = gsapMod.gsap;
      const ScrollTrigger = stMod.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      const lenis = new LenisCtor({
        duration: 1.05,
        easing: (t: number) => 1 - Math.pow(1 - t, 4),
        smoothWheel: true,
      });
      lenisRef.current = lenis;

      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      cleanup = () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
        if (lenisRef.current === lenis) {
          lenisRef.current = null;
        }
      };
    });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [isFinePointerDesktop, reducedMotion]);

  const triggerToast = useCallback((id: string, title: string, isCreative = false) => {
    window.clearTimeout(toastTimerRef.current);
    setToast({ id, title, isCreative });
    soundEngine.playAchievement();
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 3200);
  }, []);

  const triggerConfetti = useCallback(() => {
    setConfettiSignal((n) => n + 1);
  }, []);

  const startThemeTransition = useCallback(() => {
    document.documentElement.dataset.themeTransitioning = "true";
    window.setTimeout(() => {
      delete document.documentElement.dataset.themeTransitioning;
    }, 750);
  }, []);

  const setTheme = useCallback(
    (next: WorldTheme) => {
      startThemeTransition();
      setState((prev) => ({ ...prev, theme: next }));
    },
    [startThemeTransition]
  );

  const toggleTheme = useCallback(() => {
    startThemeTransition();
    setState((prev) => ({ ...prev, theme: prev.theme === "night" ? "day" : "night" }));
  }, [startThemeTransition]);

  const setWeather = useCallback((next: WorldWeather) => {
    setState((prev) => ({ ...prev, weather: next }));
  }, []);

  const setGamemode = useCallback((next: WorldGamemode) => {
    setState((prev) => ({ ...prev, gamemode: next }));
  }, []);

  const collectBlock = useCallback((kind: "grass" | "dirt") => {
    soundEngine.playBlip(kind === "grass" ? 360 : 280, 0.06, "square", 0.04);
    setState((prev) => ({
      ...prev,
      inventory: {
        ...prev.inventory,
        [kind]: prev.inventory[kind] + 1,
      },
    }));
  }, []);

  const collectDiamond = useCallback(
    (id: string): boolean => {
      let newlyFound = false;
      let reachedAll = false;
      setState((prev) => {
        if (prev.foundDiamonds.includes(id)) return prev;
        newlyFound = true;
        const nextDiamonds = [...prev.foundDiamonds, id];
        if (nextDiamonds.length >= 7) {
          reachedAll = true;
        }
        return {
          ...prev,
          foundDiamonds: nextDiamonds,
        };
      });

      // Defer toast/modal side effects safely outside state updater
      window.setTimeout(() => {
        if (newlyFound) {
          soundEngine.playAchievement();
          if (reachedAll) {
            triggerConfetti();
            setTreasureOpen(true);
            triggerToast("treasure-7", eventContent.easterEggs.treasureModal.heading, true);
          } else {
            triggerToast(`diamond-${id}`, "Found hidden Diamond Ore!");
          }
        }
      }, 10);

      return newlyFound;
    },
    [triggerConfetti, triggerToast]
  );

  const giveBonusItem = useCallback((kind: "diamond" | "grass" | "dirt") => {
    soundEngine.playBlip(580, 0.07, "square", 0.04);
    setState((prev) => ({
      ...prev,
      inventory: {
        ...prev.inventory,
        ...(kind === "diamond"
          ? { diamondBonus: prev.inventory.diamondBonus + 1 }
          : { [kind]: prev.inventory[kind] + 1 }),
      },
    }));
  }, []);

  const summonMob = useCallback(
    (variant?: string) => {
      if (!eventContent.easterEggs.enableIdleMob || reducedMotion) return;
      const pool = eventContent.easterEggs.mobNames;
      const chosen =
        variant && variant.trim().length > 0
          ? variant.trim().toLowerCase()
          : pool[Math.floor(Math.random() * pool.length)];
      setActiveMob((prev) =>
        prev
          ? prev
          : {
              id: Date.now(),
              variant: chosen,
              direction: Math.random() > 0.5 ? 1 : -1,
            }
      );
    },
    [reducedMotion]
  );

  const popMob = useCallback(() => {
    soundEngine.playBlip(680, 0.08, "triangle", 0.05);
    setActiveMob(null);
    setState((prev) => ({
      ...prev,
      inventory: {
        ...prev.inventory,
        mobSparks: prev.inventory.mobSparks + 1,
      },
    }));
    triggerToast(`mob-${Date.now()}`, "Popped a wandering voxel critter!");
  }, [triggerToast]);

  const registerLogoTap = useCallback(() => {
    const now = Date.now();
    const cur = logoTapRef.current;
    if (now - cur.lastAt > 2500) {
      logoTapRef.current = { count: 1, lastAt: now };
      return;
    }
    const nextCount = cur.count + 1;
    logoTapRef.current = { count: nextCount, lastAt: now };
    if (nextCount >= 5) {
      logoTapRef.current = { count: 0, lastAt: 0 };
      setGamemode("creative");
      triggerConfetti();
      triggerToast(
        "creative-mode",
        eventContent.gamification.achievements.konami ?? "Creative mode unlocked",
        true
      );
    }
  }, [setGamemode, triggerConfetti, triggerToast]);

  const scrollToTarget = useCallback(
    (href: string) => {
      window.dispatchEvent(new Event("gf-mount-all"));
      const id = href.replace(/^#/, "");
      const el = document.getElementById(id);
      if (!el) return;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(el, { offset: -72 });
      } else {
        el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
      }
    },
    [reducedMotion]
  );

  // Idle mob timer (~25s of inactivity)
  useEffect(() => {
    if (!eventContent.easterEggs.enabled || !eventContent.easterEggs.enableIdleMob || reducedMotion) {
      return;
    }
    let idleTimer = 0;

    const resetIdle = () => {
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        summonMob();
      }, 25000);
    };

    resetIdle();
    const events: (keyof WindowEventMap)[] = ["pointerdown", "keydown", "scroll", "touchstart"];
    events.forEach((ev) => window.addEventListener(ev, resetIdle, { passive: true }));

    return () => {
      window.clearTimeout(idleTimer);
      events.forEach((ev) => window.removeEventListener(ev, resetIdle));
    };
  }, [reducedMotion, summonMob]);

  const openTermsModal = useCallback((viewOnly = false) => {
    if (document.activeElement instanceof HTMLElement) {
      prevFocusRef.current = document.activeElement;
    }
    setConsoleOpen(false);
    setTermsState((prev) => ({
      open: true,
      viewOnly,
      session: prev.session + 1,
    }));
  }, []);

  const closeTermsModal = useCallback(() => {
    setTermsState((prev) => (prev.open ? { ...prev, open: false } : prev));
    const restore = prevFocusRef.current;
    prevFocusRef.current = null;
    if (restore) {
      requestAnimationFrame(() => restore.focus());
    }
  }, []);

  // Stop Lenis and lock page scroll while Terms & Conditions modal is open
  useEffect(() => {
    if (!termsState.open) return;

    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    lenisRef.current?.stop();

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      lenisRef.current?.start();
    };
  }, [termsState.open]);

  // Global "/" shortcut to open command console
  useEffect(() => {
    if (!eventContent.easterEggs.enabled || !eventContent.easterEggs.enableConsole) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);
      if (isInput) return;

      if (e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey && !termsState.open) {
        e.preventDefault();
        setConsoleOpen(true);
      } else if (e.key === "Escape") {
        setConsoleOpen(false);
        setTreasureOpen(false);
        if (termsState.open) closeTermsModal();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeTermsModal, termsState.open]);

  useEffect(() => {
    return () => window.clearTimeout(toastTimerRef.current);
  }, []);

  const hasCollectedAny =
    state.inventory.grass > 0 ||
    state.inventory.dirt > 0 ||
    state.inventory.diamondBonus > 0 ||
    state.inventory.mobSparks > 0 ||
    state.foundDiamonds.length > 0;

  return (
    <GameWorldContext.Provider
      value={{
        theme: state.theme,
        weather: state.weather,
        gamemode: state.gamemode,
        inventory: state.inventory,
        foundDiamonds: state.foundDiamonds,
        hasCollectedAny,
        treasureOpen,
        consoleOpen,
        termsOpen: termsState.open,
        termsViewOnly: termsState.viewOnly,
        termsSession: termsState.session,
        toast,
        activeMob,
        confettiSignal,
        setTheme,
        toggleTheme,
        setWeather,
        setGamemode,
        openConsole: () => setConsoleOpen(true),
        closeConsole: () => setConsoleOpen(false),
        openTreasure: () => setTreasureOpen(true),
        closeTreasure: () => setTreasureOpen(false),
        openTermsModal,
        closeTermsModal,
        collectBlock,
        collectDiamond,
        giveBonusItem,
        summonMob,
        popMob,
        triggerToast,
        triggerConfetti,
        registerLogoTap,
        scrollToTarget,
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
