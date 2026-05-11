"use client";

import { motion, type Variants } from "framer-motion";
import { ReactNode } from "react";

type Direction = "up" | "down" | "left" | "right" | "none";

const distance = 36;

function offsetFor(d: Direction) {
  switch (d) {
    case "up": return { y: distance };
    case "down": return { y: -distance };
    case "left": return { x: distance };
    case "right": return { x: -distance };
    default: return { y: 0 };
  }
}

const ease = [0.2, 0.7, 0.2, 1] as const;

export default function Reveal({
  children,
  direction = "up",
  delay = 0,
  duration = 0.9,
  amount = 0.3,
  className,
  once = true,
}: {
  children: ReactNode;
  direction?: Direction;
  delay?: number;
  duration?: number;
  amount?: number;
  className?: string;
  once?: boolean;
}) {
  const variants: Variants = {
    hidden: { opacity: 0, ...offsetFor(direction) },
    show: { opacity: 1, x: 0, y: 0, transition: { duration, delay, ease } },
  };

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function WordReveal({
  text,
  className,
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const words = text.split(" ");
  return (
    <span className={className} aria-label={text}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden align-baseline mr-[0.25em]">
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            whileInView={{ y: "0%" }}
            transition={{ duration: 0.9, delay: delay + i * 0.06, ease }}
            viewport={{ once: true, amount: 0.4 }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
