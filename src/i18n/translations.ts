import en from "./en.json";
import es from "./es.json";

export const translations: any = {
  en,
  es,
};

export const t = (lang: string, key: string) => {
  return translations[lang]?.[key] || key;
};
