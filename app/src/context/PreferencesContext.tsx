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
import type { LayoutMode, ViewMode } from "../services/types";

interface PreferencesContextValue {
  defaultView: ViewMode;
  defaultLayout: LayoutMode;
  isNarrowViewport: boolean;
  effectiveMobileView: boolean;
  setDefaultView: (view: ViewMode) => void;
  setDefaultLayout: (layout: LayoutMode) => void;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const { currentUser } = useAuth();
  const { updatePreferences } = useData();
  const [fallbackView, setFallbackView] = useState<ViewMode>("desktop");
  const [fallbackLayout, setFallbackLayout] = useState<LayoutMode>("card");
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

  const setDefaultView = useCallback(
    (view: ViewMode) => {
      setFallbackView(view);
      if (currentUser) {
        void updatePreferences(currentUser.id, currentUser.role, {
          defaultView: view,
          defaultLayout,
        });
      }
    },
    [currentUser, defaultLayout, updatePreferences]
  );

  const setDefaultLayout = useCallback(
    (layout: LayoutMode) => {
      setFallbackLayout(layout);
      if (currentUser) {
        void updatePreferences(currentUser.id, currentUser.role, {
          defaultView,
          defaultLayout: layout,
        });
      }
    },
    [currentUser, defaultView, updatePreferences]
  );

  const effectiveMobileView = isNarrowViewport || defaultView === "mobile";

  const value = useMemo<PreferencesContextValue>(
    () => ({
      defaultView,
      defaultLayout,
      isNarrowViewport,
      effectiveMobileView,
      setDefaultView,
      setDefaultLayout,
    }),
    [
      defaultView,
      defaultLayout,
      isNarrowViewport,
      effectiveMobileView,
      setDefaultView,
      setDefaultLayout,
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
