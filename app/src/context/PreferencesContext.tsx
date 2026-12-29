import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useAuth } from "./AuthContext";
import { useData } from "./DataContext";
import type { LangToggleStyle, LayoutMode, ViewMode } from "../services/types";

interface PreferencesContextValue {
  defaultView: ViewMode;
  defaultLayout: LayoutMode;
  langToggleStyle: LangToggleStyle;
  isNarrowViewport: boolean;
  effectiveMobileView: boolean;
  setDefaultView: (view: ViewMode) => void;
  setDefaultLayout: (layout: LayoutMode) => void;
  setLangToggleStyle: (style: LangToggleStyle) => void;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const { currentUser } = useAuth();
  const { updatePreferences } = useData();
  const [fallbackView, setFallbackView] = useState<ViewMode>("desktop");
  const [fallbackLayout, setFallbackLayout] = useState<LayoutMode>("card");
  const [fallbackLangToggleStyle, setFallbackLangToggleStyle] =
    useState<LangToggleStyle>("pill");
  const [isNarrowViewport, setIsNarrowViewport] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const onResize = () => setIsNarrowViewport(window.innerWidth < 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const defaultView = currentUser?.preferences.defaultView ?? fallbackView;
  const defaultLayout = currentUser?.preferences.defaultLayout ?? fallbackLayout;
  const langToggleStyle =
    currentUser?.preferences.langToggleStyle ?? fallbackLangToggleStyle;

  const setDefaultView = useCallback(
    (view: ViewMode) => {
      setFallbackView(view);
      if (currentUser) {
        void updatePreferences(currentUser.id, currentUser.role, {
          defaultView: view,
          defaultLayout,
          langToggleStyle,
        });
      }
    },
    [currentUser, defaultLayout, langToggleStyle, updatePreferences]
  );

  const setDefaultLayout = useCallback(
    (layout: LayoutMode) => {
      setFallbackLayout(layout);
      if (currentUser) {
        void updatePreferences(currentUser.id, currentUser.role, {
          defaultView,
          defaultLayout: layout,
          langToggleStyle,
        });
      }
    },
    [currentUser, defaultView, langToggleStyle, updatePreferences]
  );

  const setLangToggleStyle = useCallback(
    (style: LangToggleStyle) => {
      setFallbackLangToggleStyle(style);
      if (currentUser) {
        void updatePreferences(currentUser.id, currentUser.role, {
          defaultView,
          defaultLayout,
          langToggleStyle: style,
        });
      }
    },
    [currentUser, defaultView, defaultLayout, updatePreferences]
  );

  const effectiveMobileView = isNarrowViewport || defaultView === "mobile";

  const value = useMemo<PreferencesContextValue>(
    () => ({
      defaultView,
      defaultLayout,
      langToggleStyle,
      isNarrowViewport,
      effectiveMobileView,
      setDefaultView,
      setDefaultLayout,
      setLangToggleStyle,
    }),
    [
      defaultView,
      defaultLayout,
      langToggleStyle,
      isNarrowViewport,
      effectiveMobileView,
      setDefaultView,
      setDefaultLayout,
      setLangToggleStyle,
    ]
  );

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences(): PreferencesContextValue {
  const ctx = useContext(PreferencesContext);
  if (!ctx) {
    throw new Error("usePreferences must be used within PreferencesProvider");
  }
  return ctx;
}
