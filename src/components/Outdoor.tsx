"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { media } from "@/lib/media";
import Reveal, { WordReveal } from "./Reveal";

export default function Outdoor() {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.15, 1]);

  const features = ["outdoor.feat1", "outdoor.feat2", "outdoor.feat3", "outdoor.feat4"];

  return (
    <section ref={ref} className="relative bg-cream-50">
      {/* Full bleed cinematic image */}
      <div className="relative h-[80vh] min-h-[520px] overflow-hidden">
        <motion.div style={{ y: imgY, scale: imgScale }} className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={media.outdoorSeating}
            alt="Outdoor seating under the trees at Green Akal"
            className="h-full w-full object-cover cinematic"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900/45 via-ink-900/10 to-ink-900/55" />
        <div className="absolute inset-0 bg-noise opacity-25 mix-blend-soft-light" />

        <div className="absolute inset-0 container-eco flex flex-col justify-end pb-16 md:pb-24">
          <Reveal>
            <p className="h-eyebrow !text-cream-100/80">{t("outdoor.eyebrow")}</p>
            <h2 className="mt-4 font-display text-4xl md:text-6xl lg:text-7xl leading-[1.02] text-cream-50 max-w-3xl">
              <WordReveal text={t("outdoor.title")} />
            </h2>
          </Reveal>
        </div>

        {/* Video edge bubble */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.2, 0.7, 0.2, 1] }}
          className="hidden md:block absolute top-1/2 right-[6%] -translate-y-1/2 w-[20vw] max-w-[280px] aspect-[3/4] rounded-md overflow-hidden ring-1 ring-cream-50/30 shadow-[0_30px_60px_-20px_rgba(0,0,0,.65)]"
        >
          <video
            className="h-full w-full object-cover"
            src={media.natureVideo}
            autoPlay
            muted
            loop
            playsInline
          />
        </motion.div>
      </div>

      {/* Description + features */}
      <div className="container-eco py-24 md:py-32">
        <div className="grid md:grid-cols-12 gap-12 lg:gap-20">
          <Reveal direction="right" className="md:col-span-5 space-y-5 text-clay-600 text-[17px] leading-[1.75]">
            <p>{t("outdoor.p1")}</p>
            <p>{t("outdoor.p2")}</p>
          </Reveal>

          <div className="md:col-span-7 grid sm:grid-cols-2 gap-5">
            {features.map((f, i) => (
              <motion.div
                key={f}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.08, duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
                className="group relative overflow-hidden p-7 bg-cream-100 rounded-md ring-1 ring-olive-100/70 hover:ring-olive-300 transition-all duration-500"
              >
                <span className="num-eyebrow text-2xl">0{i + 1}</span>
                <p className="mt-4 font-display text-2xl text-olive-800 leading-snug">{t(f)}</p>
                <div className="absolute -bottom-12 -right-10 w-32 h-32 rounded-full bg-terracotta-100/0 group-hover:bg-terracotta-100/60 transition-all duration-700 blur-2xl" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
