import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { pickText, TRANSLATIONS } from "../services/i18n";
import type { TranslationDictionary } from "../services/i18n/en";
import type { Language, LocalizedText } from "../services/types";

interface LanguageContextValue {
  language: Language;
  isSwitchingLanguage: boolean;
  t: TranslationDictionary;
  pick: (text: LocalizedText) => string;
  toggleLanguage: () => void;
  setLanguage: (next: Language) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");
  const [isSwitchingLanguage, setIsSwitchingLanguage] = useState(false);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const setLanguage = useCallback(
    (next: Language) => {
      if (next === language) return;
      clearTimers();
      setIsSwitchingLanguage(true);

      const flipTimer = window.setTimeout(() => {
        setLanguageState(next);
      }, 240);

      const finishTimer = window.setTimeout(() => {
        setIsSwitchingLanguage(false);
      }, 520);

      timersRef.current = [flipTimer, finishTimer];
    },
    [language]
  );

  const toggleLanguage = useCallback(() => {
    setLanguage(language === "en" ? "fil" : "en");
  }, [language, setLanguage]);

  const pick = useCallback(
    (text: LocalizedText) => pickText(text, language),
    [language]
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      isSwitchingLanguage,
      t: TRANSLATIONS[language],
      pick,
      toggleLanguage,
      setLanguage,
    }),
    [language, isSwitchingLanguage, pick, toggleLanguage, setLanguage]
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
