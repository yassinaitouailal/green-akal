"use client";

import { motion } from "framer-motion";
import { useI18n } from "@/i18n/I18nProvider";
import { media } from "@/lib/media";
import Reveal, { WordReveal } from "./Reveal";

export default function Activities() {
  const { t } = useI18n();

  const activities = [
    { titleKey: "activities.act1_title", descKey: "activities.act1_desc", img: media.cooking },
    { titleKey: "activities.act2_title", descKey: "activities.act2_desc", img: media.teaTable },
    { titleKey: "activities.act3_title", descKey: "activities.act3_desc", img: media.lemonTree },
    { titleKey: "activities.act4_title", descKey: "activities.act4_desc", img: media.night },
  ];

  return (
    <section id="traditions" className="relative bg-cream-50">
      <div className="container-eco py-28 md:py-36">
        <Reveal>
          <div className="max-w-3xl">
            <p className="h-eyebrow">{t("activities.eyebrow")}</p>
            <h2 className="mt-5 font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-olive-800">
              <WordReveal text={t("activities.title")} />
            </h2>
            <p className="mt-6 text-clay-600 text-[17px] leading-[1.75] max-w-2xl">
              {t("activities.p1")}
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {activities.map((a, i) => (
            <motion.article
              key={a.titleKey}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: i * 0.1, duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
              className="group relative bg-cream-100 rounded-md overflow-hidden ring-1 ring-olive-100/80 hover:ring-olive-300 transition-all duration-500"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={a.img}
                  alt=""
                  className="h-full w-full object-cover cinematic transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/55 via-ink-900/0 to-transparent" />
                <span className="absolute top-4 left-4 num-eyebrow text-cream-100 text-2xl">
                  0{i + 1}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl text-olive-800 leading-snug">{t(a.titleKey)}</h3>
                <p className="mt-3 text-clay-600 text-[15px] leading-relaxed">{t(a.descKey)}</p>
              </div>
              <div className="absolute -bottom-12 -right-10 w-32 h-32 rounded-full bg-terracotta-100/0 group-hover:bg-terracotta-100/70 transition-all duration-700 blur-2xl" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
