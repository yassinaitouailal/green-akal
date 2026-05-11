"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { media } from "@/lib/media";

export default function TransitionVideo({ caption }: { caption?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.15, 1]);

  return (
    <section ref={ref} className="relative h-[60vh] min-h-[420px] overflow-hidden bg-ink-900">
      <motion.div style={{ scale }} className="absolute inset-0">
        <video
          className="h-full w-full object-cover cinematic"
          src={media.transitionVideo}
          autoPlay
          muted
          loop
          playsInline
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink-900/55 via-ink-900/15 to-ink-900/70" />
      <div className="absolute inset-0 bg-noise opacity-25 mix-blend-soft-light" />

      {caption && (
        <div className="absolute inset-0 container-eco flex items-center justify-center">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1, ease: [0.2, 0.7, 0.2, 1] }}
            className="text-center font-display italic text-cream-50 text-3xl md:text-5xl lg:text-6xl leading-[1.1] max-w-4xl"
          >
            {caption}
          </motion.p>
        </div>
      )}
    </section>
  );
}
