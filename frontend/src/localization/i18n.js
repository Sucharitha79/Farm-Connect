import i18n from "i18next";

import en from "./locales/en.json";
import hi from "./locales/hi.json";
import ta from "./locales/ta.json";
import te from "./locales/te.json";

export const supportedLanguages = ["en", "te", "hi", "ta"];
export const languageStorageKey = "farmconnect-language";

const savedLanguage =
  typeof window === "undefined"
    ? null
    : window.localStorage.getItem(languageStorageKey);

i18n.init({
  resources: {
    en: { translation: en },
    te: { translation: te },
    hi: { translation: hi },
    ta: { translation: ta },
  },
  lng: supportedLanguages.includes(savedLanguage) ? savedLanguage : "en",
  fallbackLng: "en",
  keySeparator: false,
  interpolation: { escapeValue: false },
  react: { useSuspense: false },
});

i18n.on("languageChanged", (language) => {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(languageStorageKey, language);
  }
});

export default i18n;
