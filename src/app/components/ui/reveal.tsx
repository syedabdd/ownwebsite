"use client";

import { motion } from "framer-motion";

export const EASE = [0.16, 1, 0.3, 1] as const;

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  duration?: number;
  blur?: boolean;
};

/** Fades + slides (and un-blurs) its children in the first time they scroll into view. */
export const Reveal = ({ children, className, delay = 0, y = 36, x = 0, duration = 1, blur = true }: RevealProps) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y, x, filter: blur ? "blur(10px)" : "blur(0px)" }}
    whileInView={{ opacity: 1, y: 0, x: 0, filter: "blur(0px)" }}
    viewport={{ once: true, margin: "0px 0px -80px 0px" }}
    transition={{ duration, delay, ease: EASE }}
  >
    {children}
  </motion.div>
);

type TextRevealProps = {
  text: string;
  className?: string;
  delay?: number;
};

/** Each word rises out of a clipping mask, one after another, when scrolled into view. */
export const TextReveal = ({ text, className, delay = 0 }: TextRevealProps) => {
  const words = text.split(" ");
  // The in-view trigger lives on the (unclipped) wrapper: the words themselves start
  // hidden behind their masks, where an IntersectionObserver would never see them.
  return (
    <motion.span
      className={`inline-block ${className ?? ""}`}
      aria-label={text}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ staggerChildren: 0.08, delayChildren: delay }}
    >
      {words.map((word, i) => (
        <span
          key={i}
          aria-hidden
          className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em] pr-[0.04em]"
        >
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: "115%", rotate: 6 },
              show: { y: 0, rotate: 0, transition: { duration: 1, ease: EASE } },
            }}
            style={{ transformOrigin: "0% 100%" }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
};

type CharRevealProps = {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  /** When given, the animation is driven by this flag instead of scroll position. */
  active?: boolean;
};

/** Letters flip up one by one in 3D out of a mask. Used for the giant display type. */
export const CharReveal = ({ text, className, delay = 0, stagger = 0.045, active }: CharRevealProps) => {
  const controlled = active !== undefined;
  return (
    <motion.span
      className={`inline-block overflow-hidden align-bottom [perspective:800px] pb-[0.08em] -mb-[0.08em] ${className ?? ""}`}
      aria-label={text}
      initial="hidden"
      {...(controlled
        ? { animate: active ? "show" : "hidden" }
        : { whileInView: "show", viewport: { once: true, margin: "0px 0px -60px 0px" } })}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
    >
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="inline-block"
          style={{ transformOrigin: "50% 100%" }}
          variants={{
            hidden: { y: "110%", rotateX: -85, opacity: 0 },
            show: { y: 0, rotateX: 0, opacity: 1, transition: { duration: 1.1, ease: EASE } },
          }}
        >
          {ch === " " ? "\u00A0" : ch}
        </motion.span>
      ))}
    </motion.span>
  );
};
