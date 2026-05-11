"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { media } from "@/lib/media";
import Reveal, { WordReveal } from "./Reveal";

export default function Products() {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const lemonY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  const products = [
    { titleKey: "products.product1_title", descKey: "products.product1_desc", img: media.jamJar, ratio: "aspect-[4/5]" },
    { titleKey: "products.product2_title", descKey: "products.product2_desc", img: media.lemonTree, ratio: "aspect-[4/5]" },
    { titleKey: "products.product3_title", descKey: "products.product3_desc", img: media.jamJarsGrid, ratio: "aspect-[4/5]" },
  ];

  return (
    <section id="shop" ref={ref} className="relative bg-cream-50 overflow-hidden">
      {/* Atmospheric lemon backdrop */}
      <motion.div
        style={{ y: lemonY }}
        className="absolute -top-20 right-[-10%] w-[60%] max-w-[680px] opacity-25 pointer-events-none"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={media.lemonTree} alt="" className="w-full h-auto blur-sm" />
      </motion.div>

      <div className="container-eco relative py-28 md:py-36">
        <Reveal>
          <div className="max-w-3xl">
            <p className="h-eyebrow">{t("products.eyebrow")}</p>
            <h2 className="mt-5 font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-olive-800">
              <WordReveal text={t("products.title")} />
            </h2>
            <p className="mt-6 text-clay-600 text-[17px] leading-[1.75] max-w-2xl">{t("products.p1")}</p>
          </div>
        </Reveal>

        <div className="mt-14 grid md:grid-cols-3 gap-8">
          {products.map((p, i) => (
            <motion.article
              key={p.titleKey}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: i * 0.12, duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
              className="group"
            >
              <div className={`relative ${p.ratio} rounded-md overflow-hidden ring-1 ring-olive-100`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.img}
                  alt={t(p.titleKey)}
                  className="h-full w-full object-cover cinematic transition-transform duration-[1.4s] ease-out group-hover:scale-[1.06]"
                />
                <span className="absolute top-4 left-4 num-eyebrow text-cream-50 text-2xl drop-shadow">
                  0{i + 1}
                </span>
              </div>
              <div className="mt-6">
                <h3 className="font-display text-2xl md:text-3xl text-olive-800">{t(p.titleKey)}</h3>
                <p className="mt-3 text-clay-600 text-[15px] leading-relaxed max-w-sm">{t(p.descKey)}</p>
              </div>
            </motion.article>
          ))}
        </div>

        <Reveal>
          <div className="mt-14 flex flex-wrap items-center gap-6">
            <p className="font-script text-2xl text-terracotta-500">{t("products.cta")}</p>
            <a href="#book" className="btn-primary">{t("nav.book")}</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
