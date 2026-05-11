"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { media } from "@/lib/media";
import Reveal, { WordReveal } from "./Reveal";

export default function Culinary() {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const mealY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  const dishes = [
    "culinary.dish1",
    "culinary.dish2",
    "culinary.dish3",
    "culinary.dish4",
    "culinary.dish5",
    "culinary.dish6",
  ];

  return (
    <section id="table" ref={ref} className="relative overflow-hidden bg-[#3A4128] text-cream-50">
      <div className="absolute inset-0 bg-noise opacity-25 pointer-events-none" />
      <div className="absolute -top-32 -right-20 w-[36rem] h-[36rem] rounded-full bg-terracotta-700/30 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-20 w-[36rem] h-[36rem] rounded-full bg-olive-700/40 blur-3xl pointer-events-none" />

      <div className="container-eco relative py-28 md:py-40">
        <div className="grid md:grid-cols-12 gap-12 lg:gap-20 items-center">
          <div className="md:col-span-6 relative order-2 md:order-1">
            <Reveal direction="right">
              <motion.div
                style={{ y: mealY }}
                className="relative aspect-[3/4] rounded-md overflow-hidden ring-1 ring-cream-50/15 shadow-[0_40px_100px_-30px_rgba(0,0,0,.6)]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={media.meal}
                  alt="Traditional Moroccan meal — Green Akal"
                  className="h-full w-full object-cover cinematic"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/55 via-transparent to-transparent" />

                <div className="absolute bottom-6 left-6 right-6">
                  <p className="font-script text-2xl text-cream-50/90">From the embers</p>
                  <p className="text-[10px] tracking-widest2 uppercase text-cream-50/60 mt-1">
                    Slow-cooked · Hand-served · Local-grown
                  </p>
                </div>
              </motion.div>
            </Reveal>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, delay: 0.3 }}
              className="hidden md:block absolute -right-6 top-1/3 w-40 aspect-[3/4] rounded-md overflow-hidden ring-1 ring-cream-50/20"
            >
              <video
                className="h-full w-full object-cover"
                src={media.foodVideo}
                autoPlay
                muted
                loop
                playsInline
              />
            </motion.div>
          </div>

          <Reveal direction="left" className="md:col-span-6 order-1 md:order-2">
            <p className="h-eyebrow !text-terracotta-200">{t("culinary.eyebrow")}</p>
            <h2 className="mt-5 font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] max-w-xl">
              <WordReveal text={t("culinary.title")} />
            </h2>

            <div className="mt-8 space-y-5 text-cream-50/80 text-[17px] leading-[1.75] max-w-lg">
              <p>{t("culinary.p1")}</p>
              <p>{t("culinary.p2")}</p>
            </div>

            <div className="mt-12 border-t border-cream-50/15 pt-8">
              <p className="font-script text-2xl text-terracotta-200 mb-6">
                {t("culinary.menu_title")}
              </p>
              <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
                {dishes.map((d, i) => (
                  <motion.li
                    key={d}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ delay: i * 0.07, duration: 0.6 }}
                    className="flex items-baseline gap-3 text-cream-50/90"
                  >
                    <span className="font-display italic text-terracotta-200/80 text-sm">
                      0{i + 1}
                    </span>
                    <span className="text-base">{t(d)}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
