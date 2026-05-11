"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import en from "@/locales/en.json";
import fr from "@/locales/fr.json";

export type Locale = "en" | "fr";

const dictionaries: Record<Locale, Record<string, unknown>> = {
  en: en as Record<string, unknown>,
  fr: fr as Record<string, unknown>,
};

type Ctx = {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
  tArray: (key: string) => string[];
};

const I18nContext = createContext<Ctx | null>(null);

function resolve(obj: unknown, path: string): unknown {
  return path.split(".").reduce<unknown>((acc, k) => {
    if (acc && typeof acc === "object" && k in (acc as Record<string, unknown>)) {
      return (acc as Record<string, unknown>)[k];
    }
    return undefined;
  }, obj);
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    const saved = typeof window !== "undefined" ? (window.localStorage.getItem("ga-locale") as Locale | null) : null;
    if (saved === "en" || saved === "fr") {
      setLocaleState(saved);
      document.documentElement.lang = saved;
      return;
    }
    const nav = typeof navigator !== "undefined" ? navigator.language.toLowerCase() : "en";
    const initial: Locale = nav.startsWith("fr") ? "fr" : "en";
    setLocaleState(initial);
    document.documentElement.lang = initial;
  }, []);

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("ga-locale", l);
      document.documentElement.lang = l;
    }
  }, []);

  const t = useCallback(
    (key: string, vars?: Record<string, string | number>) => {
      const dict = dictionaries[locale];
      const fallback = dictionaries.en;
      const raw = (resolve(dict, key) ?? resolve(fallback, key) ?? key) as unknown;
      let str = typeof raw === "string" ? raw : key;
      if (vars) {
        for (const [k, v] of Object.entries(vars)) {
          str = str.replace(new RegExp(`\\{${k}\\}`, "g"), String(v));
        }
      }
      return str;
    },
    [locale],
  );

  const tArray = useCallback(
    (key: string) => {
      const dict = dictionaries[locale];
      const fallback = dictionaries.en;
      const raw = (resolve(dict, key) ?? resolve(fallback, key) ?? []) as unknown;
      return Array.isArray(raw) ? (raw as string[]) : [];
    },
    [locale],
  );

  const value = useMemo<Ctx>(() => ({ locale, setLocale, t, tArray }), [locale, setLocale, t, tArray]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}
