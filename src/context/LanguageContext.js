import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";

const LanguageContext = createContext(null);
const STORAGE_KEY = "portfolio-language";
const listeners = new Set();
let currentLanguage = null;

function readLanguageFromLocation() {
  if (typeof window === "undefined") return "en";

  const params = new URLSearchParams(window.location.search);
  const queryLanguage = params.get("lang");

  if (queryLanguage === "ar" || queryLanguage === "en") {
    return queryLanguage;
  }

  try {
    const savedLanguage = window.localStorage.getItem(STORAGE_KEY);
    if (savedLanguage === "ar" || savedLanguage === "en") {
      return savedLanguage;
    }
  } catch {
    // Storage can be unavailable in private browsing.
  }

  return "en";
}

function getLanguageSnapshot() {
  if (currentLanguage === null) {
    currentLanguage = readLanguageFromLocation();
  }

  return currentLanguage;
}

function getServerLanguageSnapshot() {
  return "en";
}

function notifyListeners() {
  listeners.forEach((listener) => listener());
}

function subscribeToLanguage(listener) {
  listeners.add(listener);

  const handleStorage = (event) => {
    if (event.key !== STORAGE_KEY) return;
    currentLanguage = event.newValue === "ar" ? "ar" : "en";
    notifyListeners();
  };

  window.addEventListener("storage", handleStorage);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

function updateLanguage(nextLanguage) {
  const safeLanguage = nextLanguage === "ar" ? "ar" : "en";
  currentLanguage = safeLanguage;

  try {
    window.localStorage.setItem(STORAGE_KEY, safeLanguage);
  } catch {
    // Storage can be unavailable in private browsing; the toggle still works.
  }

  try {
    const url = new URL(window.location.href);
    url.searchParams.set("lang", safeLanguage);
    window.history.replaceState({}, "", url);
  } catch {
    // URL updates are a convenience; the language state is already applied.
  }

  notifyListeners();
}

export function LanguageProvider({ children }) {
  const language = useSyncExternalStore(
    subscribeToLanguage,
    getLanguageSnapshot,
    getServerLanguageSnapshot
  );

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage: updateLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
