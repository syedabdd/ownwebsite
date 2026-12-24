"use client";

import { getImgPath } from "@/utils/image";
import Image from "next/image";
import { motion } from "framer-motion";
import pageData from "../../../../../public/data/page-data.json";
import SectionHeading from "../../ui/section-heading";
import { EASE, Reveal } from "../../ui/reveal";

const { education, skills } = pageData.educationData;

// Feed the pointer position to the card so its highlight follows the cursor
const trackPointer = (e: React.MouseEvent<HTMLDivElement>) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
};

const EducationSkills = () => {
  return (
    <section id="education">
      <div className="border-t border-black/10 overflow-hidden">
        <div className="container relative z-10">
          <Image
            src={getImgPath("/images/home/education-skill/edu-skill-vector.svg")}
            alt=""
            width={260}
            height={170}
            className="no-print absolute top-0 left-0 -translate-y-1/2 animate-float"
          />

          <div className="relative z-10 py-16 md:py-32">
            <SectionHeading title="Education & Skills" index="03" />

            <div className="flex flex-col lg:flex-row gap-12 xl:gap-20">
              {/* Education list */}
              <div className="w-full lg:max-w-md flex flex-col gap-5 lg:sticky lg:top-28 lg:self-start">
                {education.map((value, index) => (
                  <Reveal key={value.title} delay={index * 0.12} x={-24} y={0}>
                    <div className="group relative rounded-3xl border border-black/10 bg-white p-6 xl:p-7 transition-all duration-500 ease-expo hover:border-primary/40 hover:shadow-[0_24px_48px_-24px_rgba(254,67,0,0.35)] hover:-translate-y-1">
                      <span className="no-print absolute top-7 right-6 text-sm font-medium text-secondary tabular-nums transition-colors duration-300 group-hover:text-primary">
                        0{index + 1}
                      </span>
                      <h5 className="font-semibold text-ink pr-10 transition-colors duration-300 group-hover:text-primary">
                        {value.title}
                      </h5>
                      <p className="font-normal mt-2.5 leading-relaxed">{value.description}</p>
                    </div>
                  </Reveal>
                ))}
              </div>

              {/* Skills grid */}
              <div className="grid grid-cols-2 xs:grid-cols-3 gap-4 xl:gap-6 w-full">
                {skills.map((value, index) => (
                  <motion.div
                    key={value.name}
                    initial={{ opacity: 0, y: 36, scale: 0.94 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: "0px 0px -50px 0px" }}
                    transition={{ duration: 0.8, delay: (index % 3) * 0.08, ease: EASE }}
                  >
                    <div
                      onMouseMove={trackPointer}
                      className="spotlight-card group h-full p-5 xl:p-7 border border-black/10 rounded-3xl flex flex-col gap-6 sm:gap-8 items-center justify-between bg-white"
                    >
                      <div className="flex flex-col items-center gap-4">
                        <div className="w-14 h-14 md:w-16 md:h-16 flex items-center justify-center transition-transform duration-500 ease-expo group-hover:scale-110 group-hover:-rotate-6">
                          <Image
                            src={getImgPath(value.icon)}
                            alt=""
                            width={64}
                            height={64}
                            className="max-w-full max-h-full object-contain"
                          />
                        </div>
                        <p className="text-ink font-medium text-center">{value.name}</p>
                      </div>

                      {/* Rating */}
                      <div className="flex gap-1.5" role="img" aria-label={`${value.rating} out of 5`}>
                        {[...Array(5)].map((_, i) => (
                          <motion.span
                            key={i}
                            className={`h-1.5 w-5 rounded-full ${i < value.rating ? "bg-primary" : "bg-mistGray"}`}
                            initial={{ scaleX: 0, opacity: 0 }}
                            whileInView={{ scaleX: 1, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.3 + (index % 3) * 0.08 + i * 0.07, ease: EASE }}
                            style={{ originX: 0 }}
                          />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSkills;
