"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { translations, type TranslationTree } from "@/data/translations";
import type {
  AppPreferences,
  Assessment,
  CommodityId,
  Language,
  OnboardingState,
  ThemeMode,
  UserRole,
} from "@/types";
import { primaryDemoAssessment } from "@/data/mock-assessments";

export const STORAGE_KEY = "fosholnama-prefs-v1";

const defaultPrefs: AppPreferences = {
  language: "en",
  theme: "light",
  role: "trader",
  commodity: "milled-rice",
  location: "Naogaon",
  locationBn: "নওগাঁ",
  notifications: {
    marketAlerts: true,
    assessmentReminders: true,
    procurementUpdates: false,
  },
  accessibility: {
    reduceMotion: false,
    largerText: false,
  },
};

interface AppContextValue {
  prefs: AppPreferences;
  setPrefs: (patch: Partial<AppPreferences>) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationTree;
  theme: ThemeMode;
  resolvedTheme: "light" | "dark";
  setTheme: (theme: ThemeMode) => void;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (v: boolean) => void;
  onboarding: OnboardingState;
  setOnboarding: (patch: Partial<OnboardingState>) => void;
  activeAssessment: Assessment;
  setActiveAssessment: (a: Assessment) => void;
  selectedSampleId: "premium" | "mixed" | "broken";
  setSelectedSampleId: (id: "premium" | "mixed" | "broken") => void;
  compareIds: string[];
  setCompareIds: (ids: string[]) => void;
  demoTourStep: number;
  setDemoTourStep: (n: number) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

type PrefsListener = () => void;

let prefsMemory: AppPreferences = defaultPrefs;
let prefsBootstrapped = false;
const prefsListeners = new Set<PrefsListener>();

function emitPrefs() {
  prefsListeners.forEach((l) => l());
}

function readPrefsFromStorage(): AppPreferences {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultPrefs;
    return { ...defaultPrefs, ...(JSON.parse(raw) as Partial<AppPreferences>) };
  } catch {
    return defaultPrefs;
  }
}

function ensurePrefsBootstrapped() {
  if (prefsBootstrapped || typeof window === "undefined") return;
  prefsMemory = readPrefsFromStorage();
  prefsBootstrapped = true;
}

function subscribePrefs(onStoreChange: PrefsListener) {
  prefsListeners.add(onStoreChange);
  return () => {
    prefsListeners.delete(onStoreChange);
  };
}

function getPrefsSnapshot(): AppPreferences {
  // Until post-hydration bootstrap, mirror server defaults.
  if (!prefsBootstrapped) return defaultPrefs;
  return prefsMemory;
}

function getServerPrefsSnapshot(): AppPreferences {
  return defaultPrefs;
}

function writePrefs(next: AppPreferences) {
  ensurePrefsBootstrapped();
  prefsMemory = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* ignore quota / private mode */
  }
  emitPrefs();
}

function applyThemeClass(theme: ThemeMode, systemDark: boolean) {
  const dark = theme === "dark" || (theme === "system" && systemDark);
  document.documentElement.classList.toggle("dark", dark);
  return dark ? "dark" : "light";
}

function subscribeSystemTheme(onStoreChange: () => void) {
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  mq.addEventListener("change", onStoreChange);
  return () => mq.removeEventListener("change", onStoreChange);
}

function getSystemDark() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const prefs = useSyncExternalStore(
    subscribePrefs,
    getPrefsSnapshot,
    getServerPrefsSnapshot,
  );

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [onboarding, setOnboardingState] = useState<OnboardingState>({
    language: "en",
    role: null,
    commodity: null,
    division: null,
    district: null,
    completed: false,
  });
  const [activeAssessment, setActiveAssessment] = useState<Assessment>(
    primaryDemoAssessment,
  );
  const [selectedSampleId, setSelectedSampleId] = useState<
    "premium" | "mixed" | "broken"
  >("premium");
  const [compareIds, setCompareIds] = useState<string[]>([
    "FN-2026-0042",
    "FN-2026-0040",
  ]);
  const [demoTourStep, setDemoTourStep] = useState(0);

  const systemDark = useSyncExternalStore(
    subscribeSystemTheme,
    getSystemDark,
    () => false,
  );

  const resolvedTheme =
    prefs.theme === "dark" || (prefs.theme === "system" && systemDark)
      ? "dark"
      : "light";

  // Load localStorage prefs only after hydration so SSR HTML matches
  // the first client render (defaults), then re-render with stored values.
  useEffect(() => {
    const before = prefsMemory;
    ensurePrefsBootstrapped();
    if (before !== prefsMemory) emitPrefs();
  }, []);

  useEffect(() => {
    applyThemeClass(prefs.theme, systemDark);
  }, [prefs.theme, systemDark]);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = prefs.language === "bn" ? "bn" : "en";
    root.classList.toggle("lang-bn", prefs.language === "bn");
    root.classList.toggle("text-lg", prefs.accessibility.largerText);
  }, [prefs.language, prefs.accessibility.largerText]);

  const setPrefs = useCallback((patch: Partial<AppPreferences>) => {
    writePrefs({ ...getPrefsSnapshot(), ...patch });
  }, []);

  const setLanguage = useCallback((language: Language) => {
    writePrefs({ ...getPrefsSnapshot(), language });
    setOnboardingState((o) => ({ ...o, language }));
  }, []);

  const setTheme = useCallback((theme: ThemeMode) => {
    writePrefs({ ...getPrefsSnapshot(), theme });
  }, []);

  const setOnboarding = useCallback((patch: Partial<OnboardingState>) => {
    setOnboardingState((o) => {
      const next = { ...o, ...patch };
      if (next.completed && next.role && next.commodity && next.district) {
        writePrefs({
          ...getPrefsSnapshot(),
          language: next.language,
          role: next.role as UserRole,
          commodity: next.commodity as CommodityId,
          location: next.district ?? getPrefsSnapshot().location,
        });
      }
      return next;
    });
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      prefs,
      setPrefs,
      language: prefs.language,
      setLanguage,
      t: translations[prefs.language],
      theme: prefs.theme,
      resolvedTheme,
      setTheme,
      sidebarCollapsed,
      setSidebarCollapsed,
      onboarding,
      setOnboarding,
      activeAssessment,
      setActiveAssessment,
      selectedSampleId,
      setSelectedSampleId,
      compareIds,
      setCompareIds,
      demoTourStep,
      setDemoTourStep,
    }),
    [
      prefs,
      setPrefs,
      setLanguage,
      resolvedTheme,
      setTheme,
      sidebarCollapsed,
      onboarding,
      setOnboarding,
      activeAssessment,
      selectedSampleId,
      compareIds,
      demoTourStep,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
