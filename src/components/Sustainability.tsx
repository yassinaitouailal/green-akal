"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { media } from "@/lib/media";
import Reveal, { WordReveal } from "./Reveal";

export default function Sustainability() {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const upY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const soilY = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);

  const pillars = [
    { titleKey: "eco.pillar1_title", descKey: "eco.pillar1_desc" },
    { titleKey: "eco.pillar2_title", descKey: "eco.pillar2_desc" },
    { titleKey: "eco.pillar3_title", descKey: "eco.pillar3_desc" },
  ];

  return (
    <section id="eco" ref={ref} className="relative bg-[#EFE7D2] overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-cream-100 to-[#E2DCC4]" />

      <div className="container-eco relative py-28 md:py-36">
        <div className="grid md:grid-cols-12 gap-12 lg:gap-16 items-end">
          <Reveal direction="right" className="md:col-span-6">
            <p className="h-eyebrow">{t("eco.eyebrow")}</p>
            <h2 className="mt-5 font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-olive-800 max-w-xl">
              <WordReveal text={t("eco.title")} />
            </h2>
            <div className="mt-8 space-y-5 text-clay-600 text-[17px] leading-[1.75] max-w-lg">
              <p>{t("eco.p1")}</p>
              <p>{t("eco.p2")}</p>
            </div>
          </Reveal>

          <div className="md:col-span-6 grid grid-cols-5 gap-4 relative">
            <motion.div
              style={{ y: upY }}
              className="col-span-3 aspect-[4/5] rounded-md overflow-hidden ring-1 ring-olive-100"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={media.upcycling} alt="" className="h-full w-full object-cover" />
            </motion.div>
            <motion.div
              style={{ y: soilY }}
              className="col-span-2 aspect-[3/4] rounded-md overflow-hidden ring-1 ring-olive-100 mt-10"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={media.soil} alt="" className="h-full w-full object-cover" />
            </motion.div>
          </div>
        </div>

        <div className="mt-20 grid md:grid-cols-3 gap-6">
          {pillars.map((p, i) => (
            <motion.div
              key={p.titleKey}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              className="relative p-8 bg-cream-50 rounded-md ring-1 ring-olive-100 hover:ring-olive-300 transition-all duration-500"
            >
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-full bg-olive-100 grid place-items-center ring-1 ring-olive-200">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={media.leafLogo} alt="" className="h-8 w-8 object-contain" />
                </div>
                <div>
                  <span className="num-eyebrow text-sm">0{i + 1} · Pillar</span>
                  <h3 className="mt-1 font-display text-2xl text-olive-800 leading-tight">
                    {t(p.titleKey)}
                  </h3>
                </div>
              </div>
              <p className="mt-5 text-clay-600 text-[15px] leading-relaxed">{t(p.descKey)}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
