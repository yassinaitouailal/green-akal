"use client";

import { useI18n, type Locale } from "@/i18n/I18nProvider";

export default function LanguageSwitcher({ variant = "light" }: { variant?: "light" | "dark" }) {
  const { locale, setLocale } = useI18n();

  const langs: { code: Locale; label: string }[] = [
    { code: "en", label: "EN" },
    { code: "fr", label: "FR" },
  ];

  const baseColor =
    variant === "dark"
      ? "text-cream-50/80 hover:text-cream-50"
      : "text-olive-700/70 hover:text-olive-700";
  const activeColor = variant === "dark" ? "text-cream-50" : "text-olive-700";
  const separatorColor = variant === "dark" ? "bg-cream-50/30" : "bg-olive-700/30";

  return (
    <div className="flex items-center gap-2 text-xs tracking-widest2 uppercase">
      {langs.map((l, i) => (
        <button
          key={l.code}
          onClick={() => setLocale(l.code)}
          className={`transition-colors duration-300 ${
            locale === l.code ? activeColor + " font-medium" : baseColor
          }`}
          aria-pressed={locale === l.code}
        >
          {l.label}
          {i === 0 && <span className={`inline-block w-px h-3 mx-2 align-middle ${separatorColor}`} />}
        </button>
      ))}
    </div>
  );
}
