"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { media } from "@/lib/media";
import { WordReveal } from "./Reveal";

export default function BookingCTA() {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.1, 1]);

  return (
    <section id="book" ref={ref} className="relative h-[100svh] min-h-[680px] w-full overflow-hidden bg-ink-900 text-cream-50">
      <motion.div style={{ scale }} className="absolute inset-0">
        <video
          className="h-full w-full object-cover cinematic"
          src={media.ctaVideo}
          autoPlay
          muted
          loop
          playsInline
          poster={media.night}
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-b from-ink-900/65 via-ink-900/40 to-ink-900/85" />
      <div className="absolute inset-0 bg-noise opacity-25 mix-blend-soft-light" />

      <div className="relative h-full container-eco flex flex-col justify-center items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8 }}
          className="h-eyebrow !text-cream-100/80"
        >
          {t("booking.eyebrow")}
        </motion.p>

        <h2 className="mt-6 font-display text-5xl md:text-7xl lg:text-[8.5rem] leading-[0.98] tracking-tight max-w-5xl">
          <span className="block">
            <WordReveal text={t("booking.title_line1")} />
          </span>
          <span className="block italic text-terracotta-200/95">
            <WordReveal text={t("booking.title_line2")} delay={0.2} />
          </span>
        </h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.5, duration: 0.9 }}
          className="mt-8 max-w-2xl text-cream-100/85 text-base md:text-lg leading-relaxed"
        >
          {t("booking.subtitle")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.7, duration: 0.9 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="https://wa.me/212600000000?text=Hi%20Green%20Akal%2C%20I'd%20love%20to%20book%20a%20visit."
            target="_blank"
            rel="noreferrer"
            className="btn-terra group"
          >
            <span aria-hidden className="inline-block transition-transform group-hover:rotate-12">✦</span>
            {t("booking.cta_whatsapp")}
          </a>
          <a href="mailto:hello@greenakal.com" className="btn-ghost">
            {t("booking.cta_email")}
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 1, duration: 0.9 }}
          className="mt-10 text-[11px] tracking-widest2 uppercase text-cream-100/60"
        >
          {t("booking.note")}
        </motion.p>
      </div>
    </section>
  );
}
