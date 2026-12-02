/** Design system reminder — Calm Laboratory uses deliberate English/Arabic switching with stable reading direction. */
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Language } from "@/content/site";

type LanguageContextValue = { language: Language; setLanguage: (language: Language) => void };
const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

function initialLanguage(): Language {
  return new URLSearchParams(window.location.search).get("lang") === "ar" ? "ar" : "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, updateLanguage] = useState<Language>(initialLanguage);

  const setLanguage = (next: Language) => {
    const url = new URL(window.location.href);
    if (next === "ar") url.searchParams.set("lang", "ar");
    else url.searchParams.delete("lang");
    window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
    updateLanguage(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.documentElement.classList.toggle("rtl", language === "ar");
    const localizedDescription = language === "ar"
      ? "دليل تثقيفي لفهم تغيرات لون البول والأعراض المصاحبة ومتى ينبغي طلب الرعاية المهنية."
      : "An educational guide to common urine color changes, related symptoms, and when to seek professional care.";
    const setMeta = (selector: string, content: string) => {
      const element = document.querySelector<HTMLMetaElement>(selector);
      if (element) element.content = content;
    };
    setMeta('meta[name="description"]', localizedDescription);
    setMeta('meta[property="og:description"]', localizedDescription);
    setMeta('meta[name="twitter:description"]', localizedDescription);
    setMeta('meta[property="og:locale"]', language === "ar" ? "ar_DZ" : "en_US");
    localStorage.setItem("ucg-language", language);
  }, [language]);

  const value = useMemo(() => ({ language, setLanguage }), [language]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage must be used inside LanguageProvider");
  return value;
}
