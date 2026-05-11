"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { media } from "@/lib/media";
import Reveal, { WordReveal } from "./Reveal";

export default function Testimonials() {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const leafY = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  const items = [
    { q: "testimonials.t1_quote", n: "testimonials.t1_name", o: "testimonials.t1_origin" },
    { q: "testimonials.t2_quote", n: "testimonials.t2_name", o: "testimonials.t2_origin" },
    { q: "testimonials.t3_quote", n: "testimonials.t3_name", o: "testimonials.t3_origin" },
    { q: "testimonials.t4_quote", n: "testimonials.t4_name", o: "testimonials.t4_origin" },
  ];

  return (
    <section ref={ref} className="relative bg-cream-100 overflow-hidden">
      <motion.div
        style={{ y: leafY }}
        className="absolute -top-20 -left-10 w-72 opacity-25 pointer-events-none"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={media.leafLogo} alt="" className="w-full animate-leafSway" />
      </motion.div>

      <div className="container-eco relative py-28 md:py-36">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto">
            <p className="h-eyebrow">{t("testimonials.eyebrow")}</p>
            <h2 className="mt-5 font-display text-4xl md:text-5xl lg:text-6xl text-olive-800 leading-[1.05]">
              <WordReveal text={t("testimonials.title")} />
            </h2>
          </div>
        </Reveal>

        <div className="mt-14 grid md:grid-cols-2 gap-6 lg:gap-8">
          {items.map((it, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: i * 0.12, duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
              className={`relative bg-cream-50 rounded-md p-8 md:p-10 ring-1 ring-olive-100 ${
                i % 2 === 0 ? "md:translate-y-0" : "md:translate-y-8"
              }`}
            >
              <span className="absolute -top-4 left-8 font-display italic text-7xl text-terracotta-300/80 leading-none select-none">
                “
              </span>
              <blockquote className="font-display text-xl md:text-2xl text-olive-800 leading-snug mt-4">
                {t(it.q)}
              </blockquote>
              <figcaption className="mt-6 pt-6 border-t border-olive-100 flex items-center justify-between">
                <div>
                  <p className="font-medium text-olive-700 text-sm tracking-wide">{t(it.n)}</p>
                  <p className="text-[10px] tracking-widest2 uppercase text-olive-500 mt-1">
                    {t(it.o)}
                  </p>
                </div>
                <div className="flex items-center gap-1 text-terracotta-400">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <span key={k} className="text-sm">★</span>
                  ))}
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
