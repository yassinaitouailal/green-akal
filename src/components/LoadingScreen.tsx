"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { media } from "@/lib/media";

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const { t } = useI18n();

  useEffect(() => {
    const id = window.setTimeout(() => setVisible(false), 1700);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[200] flex items-center justify-center bg-cream-50"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.9, ease: [0.4, 0, 0.2, 1] } }}
        >
          <div className="absolute inset-0 bg-noise opacity-40" />
          <div className="relative flex flex-col items-center gap-6 px-8 text-center">
            <motion.div
              initial={{ scale: 0.86, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
              className="relative h-24 w-24"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={media.leafLogo}
                alt="Green Akal"
                className="h-24 w-24 object-contain animate-leafSway"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
              className="space-y-2"
            >
              <h1 className="font-display text-4xl tracking-wide text-olive-700">
                Green <span className="italic">Akal</span>
              </h1>
              <p className="text-xs uppercase tracking-widest2 text-olive-500">
                {t("loading.tagline")}
              </p>
            </motion.div>

            <motion.div
              className="mt-4 h-px w-40 origin-left bg-olive-300"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.4, ease: [0.2, 0.7, 0.2, 1] }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
