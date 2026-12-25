"use client";

import { motion } from "framer-motion";
import { EASE, TextReveal } from "./reveal";

type Props = {
  title: string;
  index: string;
  eyebrow: string;
  className?: string;
};

/** Numbered eyebrow whose rule draws in, above a title that rises word by word. */
const SectionHeading = ({ title, index, eyebrow, className }: Props) => (
  <div className={className ?? "mb-12 md:mb-20"}>
    <motion.div
      className="flex items-center gap-4 text-xs md:text-sm uppercase tracking-[0.28em] text-primary mb-5 md:mb-7"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, ease: EASE }}
    >
      <span className="tabular-nums">{index}</span>
      <motion.span
        className="h-px w-14 bg-primary origin-left"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, delay: 0.2, ease: EASE }}
      />
      <span>{eyebrow}</span>
    </motion.div>
    <h2>
      <TextReveal text={title} />
    </h2>
  </div>
);

export default SectionHeading;
