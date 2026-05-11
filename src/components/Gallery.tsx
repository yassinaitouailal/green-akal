"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { media } from "@/lib/media";
import Reveal, { WordReveal } from "./Reveal";

type Tile =
  | { type: "image"; src: string; ratio: string }
  | { type: "video"; src: string; ratio: string; poster?: string };

const tiles: Tile[] = [
  { type: "image", src: media.heroCollage, ratio: "aspect-[16/10]" },
  { type: "video", src: media.natureVideo, ratio: "aspect-[3/4]", poster: media.outdoorSeating },
  { type: "image", src: media.outdoorSeating, ratio: "aspect-[3/4]" },
  { type: "image", src: media.meal, ratio: "aspect-[4/5]" },
  { type: "video", src: media.foodVideo, ratio: "aspect-[4/5]", poster: media.meal },
  { type: "image", src: media.night, ratio: "aspect-[16/10]" },
  { type: "image", src: media.cooking, ratio: "aspect-[4/3]" },
  { type: "image", src: media.teaTable, ratio: "aspect-[4/3]" },
  { type: "image", src: media.lemonTree, ratio: "aspect-square" },
  { type: "image", src: media.jamJar, ratio: "aspect-square" },
  { type: "image", src: media.jamJarsGrid, ratio: "aspect-square" },
  { type: "video", src: media.transitionVideo, ratio: "aspect-[3/4]", poster: media.night },
];

export default function Gallery() {
  const { t } = useI18n();
  const [active, setActive] = useState<Tile | null>(null);

  return (
    <section id="gallery" className="relative bg-[#1F2317] text-cream-50 overflow-hidden">
      <div className="absolute inset-0 bg-noise opacity-25 pointer-events-none" />

      <div className="container-eco relative py-28 md:py-36">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <p className="h-eyebrow !text-olive-200">{t("gallery.eyebrow")}</p>
              <h2 className="mt-5 font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] max-w-xl">
                <WordReveal text={t("gallery.title")} />
              </h2>
            </div>
            <p className="font-script text-2xl text-terracotta-200 md:text-right">
              {t("gallery.subtitle")}
            </p>
          </div>
        </Reveal>

        <div className="mt-14 columns-1 sm:columns-2 lg:columns-3 gap-5">
          {tiles.map((tile, i) => (
            <motion.button
              key={i}
              onClick={() => setActive(tile)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: (i % 6) * 0.06, duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
              className={`group relative mb-5 w-full break-inside-avoid ${tile.ratio} block overflow-hidden rounded-md ring-1 ring-cream-50/10 hover:ring-cream-50/40 transition-all duration-500`}
            >
              {tile.type === "image" ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={tile.src}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover cinematic transition-transform duration-[1.4s] ease-out group-hover:scale-110"
                />
              ) : (
                <>
                  <video
                    className="absolute inset-0 h-full w-full object-cover cinematic"
                    src={tile.src}
                    autoPlay
                    muted
                    loop
                    playsInline
                    poster={tile.poster}
                  />
                  <div className="absolute top-3 right-3 px-2 py-1 rounded-full bg-ink-900/55 backdrop-blur text-[10px] tracking-widest2 uppercase text-cream-50/85">
                    ▷ Play
                  </div>
                </>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[100] bg-ink-900/95 backdrop-blur-md flex items-center justify-center p-4 md:p-12"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
              className="relative max-w-[1200px] w-full max-h-full"
              onClick={(e) => e.stopPropagation()}
            >
              {active.type === "image" ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={active.src} alt="" className="w-full h-auto max-h-[85vh] object-contain rounded-md" />
              ) : (
                <video
                  src={active.src}
                  autoPlay
                  loop
                  controls
                  className="w-full h-auto max-h-[85vh] object-contain rounded-md bg-ink-900"
                />
              )}
              <button
                onClick={() => setActive(null)}
                className="absolute -top-4 -right-4 md:-top-5 md:-right-5 h-10 w-10 grid place-items-center rounded-full bg-cream-50 text-ink-900 text-xl shadow-lg"
                aria-label="Close"
              >
                ×
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
