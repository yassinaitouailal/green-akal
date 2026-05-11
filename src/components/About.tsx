"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { media } from "@/lib/media";
import Reveal, { WordReveal } from "./Reveal";

export default function About() {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const leafY = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);

  return (
    <section id="experience" ref={ref} className="relative bg-cream-50 overflow-hidden">
      <motion.div
        style={{ y: leafY }}
        className="absolute -top-10 right-[-4%] w-48 opacity-30 pointer-events-none"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={media.leafLogo} alt="" className="w-full animate-leafSway" />
      </motion.div>

      <div className="container-eco py-28 md:py-40">
        <div className="grid md:grid-cols-12 gap-12 lg:gap-20 items-center">
          <Reveal direction="right" className="md:col-span-5">
            <p className="h-eyebrow">{t("about.eyebrow")}</p>
            <h2 className="mt-5 font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-olive-800">
              <WordReveal text={t("about.title")} />
            </h2>

            <div className="mt-8 space-y-5 text-clay-600 text-[17px] leading-[1.75] max-w-lg">
              <p>{t("about.p1")}</p>
              <p>{t("about.p2")}</p>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 max-w-md">
              {[
                { v: "about.stat1_value", l: "about.stat1_label" },
                { v: "about.stat2_value", l: "about.stat2_label" },
                { v: "about.stat3_value", l: "about.stat3_label" },
              ].map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ delay: i * 0.1 + 0.2, duration: 0.7 }}
                  className="border-l border-olive-300 pl-3"
                >
                  <p className="font-display text-2xl md:text-3xl text-olive-700">{t(s.v)}</p>
                  <p className="text-[10px] tracking-widest2 uppercase text-olive-500 mt-1">{t(s.l)}</p>
                </motion.div>
              ))}
            </div>

            <p className="mt-10 font-script text-2xl text-terracotta-500 max-w-md leading-snug">
              {t("about.quote")}
            </p>
          </Reveal>

          <div className="md:col-span-7 relative">
            <Reveal direction="left">
              <div className="relative">
                <motion.div
                  style={{ y: imgY }}
                  className="relative aspect-[4/5] rounded-md overflow-hidden ring-1 ring-olive-100 shadow-[0_30px_80px_-40px_rgba(27,26,20,.5)]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={media.heroCollage}
                    alt="Green Akal — the experience"
                    className="h-full w-full object-cover cinematic"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-900/35 via-transparent to-transparent" />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.92, y: 30 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ delay: 0.3, duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
                  className="absolute -bottom-10 -left-6 md:-left-12 w-44 md:w-56 aspect-square rounded-md overflow-hidden ring-1 ring-olive-100 shadow-[0_30px_60px_-30px_rgba(27,26,20,.5)] bg-cream-50"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={media.teaTable}
                    alt=""
                    className="h-full w-full object-cover cinematic"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ delay: 0.5, duration: 0.9 }}
                  className="absolute -top-5 right-4 bg-cream-50 px-4 py-3 ring-1 ring-olive-100 rounded-sm shadow-md"
                >
                  <p className="font-script text-xl text-olive-700 leading-none">Akal</p>
                  <p className="text-[10px] tracking-widest2 uppercase text-olive-500 mt-1">/the earth/</p>
                </motion.div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="container-eco pb-16 -mt-2">
        <div className="divider-leaf">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={media.leafLogo} alt="" className="h-8 w-8 opacity-70" />
        </div>
      </div>
    </section>
  );
}
