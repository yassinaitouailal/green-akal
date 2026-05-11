"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { media } from "@/lib/media";
import { WordReveal } from "./Reveal";

export default function Hero() {
  const { t, tArray } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const videoY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6, 1], [1, 0.6, 0]);

  const marqueeItems = tArray("marquee.items");

  return (
    <section ref={ref} id="top" className="relative h-[100svh] min-h-[680px] w-full overflow-hidden bg-ink-900">
      {/* Cinematic video */}
      <motion.div style={{ y: videoY, scale: videoScale }} className="absolute inset-0">
        <video
          className="h-full w-full object-cover cinematic"
          src={media.heroVideo}
          autoPlay
          muted
          loop
          playsInline
          poster={media.heroCollage}
        />
      </motion.div>

      {/* Layered overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink-900/40 via-ink-900/20 to-ink-900/85" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-900/55 via-transparent to-ink-900/30" />
      <div className="absolute inset-0 bg-noise opacity-30 mix-blend-soft-light" />

      {/* Floating accent collage image */}
      <motion.div
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.6, duration: 1.6, ease: [0.2, 0.7, 0.2, 1] }}
        className="hidden md:block absolute right-[5%] top-[18%] w-[26vw] max-w-[420px] aspect-[16/11] rounded-md overflow-hidden ring-1 ring-cream-50/15 shadow-[0_30px_80px_-30px_rgba(0,0,0,.8)]"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={media.heroCollage} alt="" className="h-full w-full object-cover cinematic" />
        </motion.div>
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ y: contentY, opacity }}
        className="relative z-10 h-full container-eco flex flex-col justify-end pb-32 md:pb-40"
      >
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7, duration: 0.8 }}
          className="h-eyebrow !text-cream-100/80"
        >
          {t("hero.eyebrow")}
        </motion.p>

        <h1 className="mt-6 font-display text-cream-50 text-[14vw] leading-[0.95] sm:text-7xl md:text-[7.4rem] lg:text-[9rem] xl:text-[10.5rem] tracking-tight max-w-5xl">
          <span className="block">
            <WordReveal text={t("hero.title_line1")} delay={1.8} />
          </span>
          <span className="block italic text-cream-100/95">
            <WordReveal text={t("hero.title_line2")} delay={2.05} />
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.4, duration: 1, ease: [0.2, 0.7, 0.2, 1] }}
          className="mt-8 max-w-xl text-cream-100/85 text-base md:text-lg leading-relaxed"
        >
          {t("hero.subtitle")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.65, duration: 1, ease: [0.2, 0.7, 0.2, 1] }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a href="#experience" className="btn-terra">
            {t("hero.cta_discover")}
          </a>
          <a href="#book" className="btn-ghost">
            {t("hero.cta_book")}
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.9, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3 text-cream-50/80"
      >
        <span className="text-[10px] tracking-widest2 uppercase">{t("hero.scroll")}</span>
        <div className="relative h-12 w-px bg-cream-50/40 overflow-hidden">
          <motion.span
            className="absolute left-0 top-0 h-1/2 w-full bg-cream-50"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>

      {/* Marquee strip */}
      <div className="absolute bottom-0 left-0 right-0 z-10 border-t border-cream-50/15 bg-ink-900/40 backdrop-blur-sm py-3 overflow-hidden">
        <div className="marquee-track gap-12 text-cream-50/70 text-[11px] tracking-widest2 uppercase">
          {[...marqueeItems, ...marqueeItems].map((it, i) => (
            <span key={i} className="flex items-center gap-12 whitespace-nowrap">
              <span>{it}</span>
              <span className="text-olive-300">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
