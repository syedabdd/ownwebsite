"use client";

import { motion } from "framer-motion";
import { EASE, TextReveal } from "./reveal";

type Props = {
  title: string;
  index: string;
  dark?: boolean;
};

/** Section title that rises from a mask, with a rule that draws itself underneath. */
const SectionHeading = ({ title, index, dark = false }: Props) => (
  <div className="relative flex items-end justify-between gap-4 pb-6 md:pb-8 mb-10 md:mb-16">
    <h2 className={dark ? "text-white" : ""}>
      <TextReveal text={title} />
    </h2>
    <motion.span
      className="text-base md:text-xl text-primary font-medium tabular-nums shrink-0 pb-1 md:pb-2"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
    >
      ( {index} )
    </motion.span>
    <motion.span
      className={`absolute bottom-0 left-0 h-px w-full origin-left ${dark ? "bg-white/25" : "bg-ink"}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.3, ease: EASE }}
    />
  </div>
);

export default SectionHeading;
