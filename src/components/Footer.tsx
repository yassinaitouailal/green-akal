"use client";

import { useI18n } from "@/i18n/I18nProvider";
import { media } from "@/lib/media";
import LanguageSwitcher from "./LanguageSwitcher";
import Reveal from "./Reveal";

export default function Footer() {
  const { t } = useI18n();
  const year = new Date().getFullYear();

  const explore = [
    { key: "nav.experience", href: "#experience" },
    { key: "nav.host", href: "#host" },
    { key: "nav.table", href: "#table" },
    { key: "nav.traditions", href: "#traditions" },
    { key: "nav.eco", href: "#eco" },
    { key: "nav.shop", href: "#shop" },
    { key: "nav.gallery", href: "#gallery" },
  ];

  return (
    <footer className="relative bg-olive-800 text-cream-50 overflow-hidden">
      <div className="absolute inset-0 bg-noise opacity-20 pointer-events-none" />
      <div className="absolute -top-32 -left-20 w-96 h-96 rounded-full bg-olive-700/40 blur-3xl" />
      <div className="absolute -bottom-40 -right-20 w-[36rem] h-[36rem] rounded-full bg-terracotta-700/20 blur-3xl" />

      <div className="container-eco relative pt-24 pb-10">
        <Reveal>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={media.leafLogo} alt="Green Akal" className="h-14 w-14 object-contain" />
                <div>
                  <p className="font-display text-3xl tracking-wide">
                    Green <span className="italic">Akal</span>
                  </p>
                  <p className="text-[10px] tracking-widest2 uppercase text-cream-50/60 mt-1">
                    Souss · Morocco
                  </p>
                </div>
              </div>
              <p className="text-cream-50/75 max-w-md leading-relaxed">
                {t("footer.tagline")}
              </p>
              <div className="pt-2">
                <LanguageSwitcher variant="dark" />
              </div>
            </div>

            <div className="lg:col-span-3 space-y-4">
              <p className="h-eyebrow !text-cream-50/60">{t("footer.explore_title")}</p>
              <ul className="space-y-3">
                {explore.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      className="text-cream-50/85 hover:text-cream-50 transition-colors link-underline"
                    >
                      {t(l.key)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-4 space-y-4">
              <p className="h-eyebrow !text-cream-50/60">{t("footer.contact_title")}</p>
              <ul className="space-y-3 text-cream-50/85">
                <li className="leading-relaxed">{t("footer.address")}</li>
                <li className="leading-relaxed">{t("footer.hours")}</li>
                <li>
                  <a
                    href="https://wa.me/212600000000"
                    target="_blank"
                    rel="noreferrer"
                    className="link-underline hover:text-cream-50"
                  >
                    WhatsApp · +212 6 00 00 00 00
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:hello@greenakal.com"
                    className="link-underline hover:text-cream-50"
                  >
                    hello@greenakal.com
                  </a>
                </li>
                <li className="flex items-center gap-4 pt-2">
                  <a
                    href="https://instagram.com/greenakal"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="text-cream-50/70 hover:text-cream-50 link-underline"
                  >
                    Instagram
                  </a>
                  <span className="h-3 w-px bg-cream-50/20" />
                  <a
                    href="https://www.greenakal.com"
                    target="_blank"
                    rel="noreferrer"
                    className="text-cream-50/70 hover:text-cream-50 link-underline"
                  >
                    greenakal.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </Reveal>

        <div className="mt-16 pt-8 border-t border-cream-50/15 flex flex-col md:flex-row items-center justify-between gap-4 text-xs tracking-wider text-cream-50/55">
          <p>{t("footer.rights", { year })}</p>
          <p className="font-script text-base text-cream-50/70">{t("footer.credits")}</p>
        </div>
      </div>
    </footer>
  );
}
