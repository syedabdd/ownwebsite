"use client";

import { useState } from "react";
import { getImgPath } from "@/utils/image";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import pageData from "../../../../../public/data/page-data.json";
import SectionHeading from "../../ui/section-heading";
import { EASE, Reveal } from "../../ui/reveal";
import Tilt, { trackGlow } from "../../ui/tilt";

const { education, skills } = pageData.educationData;

const CATEGORY: Record<string, string> = {
  "Node.js": "Backend",
  "Express.js": "Backend",
  MongoDB: "Backend",
  "Git & GitHub": "Tools",
};
const categoryOf = (name: string) => CATEGORY[name] ?? "Frontend";
const FILTERS = ["All", "Frontend", "Backend", "Tools"];

const EducationSkills = () => {
  const [filter, setFilter] = useState("All");
  const visible = skills.filter((s) => filter === "All" || categoryOf(s.name) === filter);

  return (
    <section id="education" className="relative py-16 md:py-28 overflow-x-clip">
      <div
        className="no-print absolute left-1/2 top-1/3 -translate-x-1/2 w-[900px] h-[500px] rounded-full blur-3xl pointer-events-none animate-blob"
        style={{ background: "radial-gradient(circle, rgba(254,67,0,0.12) 0%, transparent 65%)" }}
        aria-hidden
      />
      <div className="container relative">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10 md:mb-14">
          <SectionHeading title="Skills & Education" index="03" eyebrow="What I work with" className="" />

          {/* Filter tabs */}
          <div className="no-print flex flex-wrap gap-2 rounded-full border border-white/10 bg-white/5 p-1.5 w-fit" role="tablist" aria-label="Filter skills">
            {FILTERS.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={`relative px-4 md:px-5 py-2.5 rounded-full text-sm font-medium transition-colors duration-300 ${
                  filter === f ? "text-white" : "text-secondary hover:text-text"
                }`}
              >
                {filter === f && (
                  <motion.span
                    layoutId="skill-filter"
                    className="absolute inset-0 rounded-full bg-primary"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{f}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Skills grid: cards tilt toward the pointer and re-flow when filtered */}
        <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 xl:gap-5">
          <AnimatePresence mode="popLayout">
            {visible.map((value, index) => (
              <motion.div
                key={value.name}
                layout
                initial={{ opacity: 0, scale: 0.7, y: 40 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.6 }}
                viewport={{ once: true, margin: "0px 0px -40px 0px" }}
                transition={{ duration: 0.7, delay: (index % 4) * 0.06, ease: EASE, layout: { duration: 0.6, ease: EASE } }}
              >
                <Tilt className="glow-card group h-full rounded-[1.75rem] p-5 xl:p-7 flex flex-col gap-7 justify-between">
                  <div className="flex items-start justify-between gap-3" style={{ transform: "translateZ(30px)" }}>
                    <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-white flex items-center justify-center p-2.5 shadow-lg transition-transform duration-500 ease-expo group-hover:scale-110 group-hover:-rotate-6">
                      <Image
                        src={getImgPath(value.icon)}
                        alt=""
                        width={64}
                        height={64}
                        className="max-w-full max-h-full w-auto h-auto object-contain"
                      />
                    </div>
                    <span className="text-[11px] uppercase tracking-widest text-secondary">{categoryOf(value.name)}</span>
                  </div>

                  <div style={{ transform: "translateZ(20px)" }}>
                    <p className="text-text font-semibold text-lg md:text-xl">{value.name}</p>
                    {/* Rating */}
                    <div className="mt-3 flex items-center gap-3" role="img" aria-label={`${value.rating} out of 5`}>
                      <div className="h-1.5 flex-1 rounded-full bg-white/10 overflow-hidden">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-primary to-[#ffb074]"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${(value.rating / 5) * 100}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, delay: 0.3, ease: EASE }}
                        />
                      </div>
                      <span className="text-xs text-secondary tabular-nums">{value.rating}/5</span>
                    </div>
                  </div>
                </Tilt>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Education */}
        <div className="mt-14 md:mt-20 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
          {education.map((value, index) => (
            <Reveal key={value.title} delay={index * 0.12}>
              <div onMouseMove={trackGlow} className="glow-card group h-full rounded-[2rem] p-7 md:p-9">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs uppercase tracking-[0.28em] text-secondary">Education</span>
                  <span className="text-5xl font-semibold text-white/15 tabular-nums transition-colors duration-500 group-hover:text-primary">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="text-text transition-colors duration-300 group-hover:text-primary">{value.title}</h3>
                <p className="font-normal mt-3 leading-relaxed">{value.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSkills;
