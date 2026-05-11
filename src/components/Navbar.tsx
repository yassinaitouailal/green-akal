"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { media } from "@/lib/media";
import LanguageSwitcher from "./LanguageSwitcher";

const links = [
  { key: "nav.experience", href: "#experience" },
  { key: "nav.host", href: "#host" },
  { key: "nav.table", href: "#table" },
  { key: "nav.traditions", href: "#traditions" },
  { key: "nav.eco", href: "#eco" },
  { key: "nav.shop", href: "#shop" },
  { key: "nav.gallery", href: "#gallery" },
];

export default function Navbar() {
  const { t } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-cream-50/85 backdrop-blur-xl border-b border-olive-100/60"
            : "bg-transparent"
        }`}
      >
        <div className="container-eco flex items-center justify-between py-2.5 md:py-3">
          <a href="#top" className="flex items-center gap-2.5 group">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={media.leafLogo}
              alt="Green Akal"
              className="h-7 w-7 object-contain transition-transform duration-700 group-hover:rotate-6"
            />
            <div className="flex flex-col leading-none">
              <span
                className={`font-display text-base tracking-wide transition-colors duration-500 ${
                  scrolled ? "text-olive-700" : "text-cream-50"
                }`}
              >
                Green <span className="italic">Akal</span>
              </span>
              <span
                className={`text-[9px] tracking-widest2 uppercase mt-0.5 transition-colors duration-500 ${
                  scrolled ? "text-olive-500" : "text-cream-100/80"
                }`}
              >
                Eco · Souss · Morocco
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-6">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`text-[11px] tracking-widest2 uppercase link-underline transition-colors duration-500 ${
                  scrolled ? "text-olive-700 hover:text-olive-800" : "text-cream-50/90 hover:text-cream-50"
                }`}
              >
                {t(l.key)}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-5">
            <LanguageSwitcher variant={scrolled ? "light" : "dark"} />
            <a
              href="#book"
              className={`inline-flex items-center px-5 py-2.5 rounded-full text-[10.5px] tracking-widest2 uppercase font-medium transition-all duration-500 ${
                scrolled
                  ? "bg-olive-700 text-cream-50 hover:bg-olive-800 shadow-[0_8px_22px_-10px_rgba(27,26,20,.55)]"
                  : "border border-cream-50/70 text-cream-50 hover:bg-cream-50 hover:text-ink-900"
              }`}
            >
              {t("nav.book")}
            </a>
          </div>

          <button
            className="lg:hidden relative h-10 w-10 grid place-items-center"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span
              className={`absolute h-px w-6 transition-all duration-500 ${
                scrolled ? "bg-olive-700" : "bg-cream-50"
              } ${mobileOpen ? "rotate-45" : "-translate-y-1.5"}`}
            />
            <span
              className={`absolute h-px w-6 transition-all duration-500 ${
                scrolled ? "bg-olive-700" : "bg-cream-50"
              } ${mobileOpen ? "-rotate-45" : "translate-y-1.5"}`}
            />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 bg-olive-800/95 backdrop-blur-xl lg:hidden"
          >
            <div className="relative h-full w-full flex flex-col items-center justify-center gap-8 px-8 text-center">
              <div className="absolute inset-0 bg-noise opacity-30" />
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.06, duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
                  className="font-display text-4xl text-cream-50 tracking-wide"
                >
                  {t(l.key)}
                </motion.a>
              ))}
              <motion.a
                href="#book"
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
                className="btn-terra mt-2"
              >
                {t("nav.book")}
              </motion.a>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="mt-4"
              >
                <LanguageSwitcher variant="dark" />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
