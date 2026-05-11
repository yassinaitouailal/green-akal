"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { media } from "@/lib/media";
import Reveal, { WordReveal } from "./Reveal";

export default function Host() {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const portraitY = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.15]);

  return (
    <section id="host" ref={ref} className="relative overflow-hidden bg-[#EFE7D2]">
      {/* Soft terracotta wash */}
      <div className="absolute inset-0 bg-gradient-to-br from-cream-100 via-cream-50 to-terracotta-50/70" />
      <motion.div
        style={{ scale: bgScale }}
        className="absolute -left-20 top-10 w-[34rem] h-[34rem] rounded-full bg-terracotta-100/60 blur-3xl"
      />
      <motion.div
        style={{ scale: bgScale }}
        className="absolute -right-20 bottom-0 w-[28rem] h-[28rem] rounded-full bg-olive-100/70 blur-3xl"
      />

      <div className="container-eco relative py-28 md:py-40">
        <div className="grid md:grid-cols-12 gap-12 lg:gap-20 items-center">
          <div className="md:col-span-5 relative">
            <Reveal direction="right">
              <motion.div
                style={{ y: portraitY }}
                className="relative mx-auto w-[78%] md:w-full max-w-md"
              >
                <div className="absolute inset-0 -m-6 rounded-full bg-cream-50 ring-1 ring-olive-200/60 shadow-[0_40px_80px_-40px_rgba(27,26,20,.35)]" />
                <div className="absolute -inset-2 rounded-full border border-dashed border-olive-300/60" />
                <div className="relative aspect-square rounded-full overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={media.host}
                    alt="Khadija — your host at Green Akal"
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                  className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-olive-700 text-cream-50 px-5 py-2 rounded-full shadow-lg whitespace-nowrap"
                >
                  <span className="text-[10px] tracking-widest2 uppercase">{t("host.name")}</span>
                </motion.div>
              </motion.div>
            </Reveal>
          </div>

          <Reveal direction="left" className="md:col-span-7">
            <p className="h-eyebrow">{t("host.eyebrow")}</p>
            <h2 className="mt-5 font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-olive-800 max-w-2xl">
              <WordReveal text={t("host.title")} />
            </h2>

            <div className="mt-8 space-y-5 text-clay-600 text-[17px] leading-[1.75] max-w-xl">
              <p>{t("host.p1")}</p>
              <p>{t("host.p2")}</p>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: 0.4, duration: 1 }}
              className="mt-10 flex items-center gap-5"
            >
              <div className="h-px w-12 bg-olive-400" />
              <p className="font-script text-2xl text-olive-700">{t("host.signature")}</p>
            </motion.div>

            <div className="mt-10 flex flex-wrap items-center gap-3 text-[11px] tracking-widest2 uppercase text-olive-700">
              <span className="px-3 py-1 rounded-full bg-cream-50 ring-1 ring-olive-200">Tachelhit</span>
              <span className="px-3 py-1 rounded-full bg-cream-50 ring-1 ring-olive-200">Darija</span>
              <span className="px-3 py-1 rounded-full bg-cream-50 ring-1 ring-olive-200">Français</span>
              <span className="px-3 py-1 rounded-full bg-cream-50 ring-1 ring-olive-200">English</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
