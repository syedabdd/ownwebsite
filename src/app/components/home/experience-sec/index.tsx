"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import SectionHeading from "../../ui/section-heading";
import { EASE } from "../../ui/reveal";

const experiences = [
  {
    year: "Jun 2026 – Present",
    title: "Software Developer",
    company: "Disha Online Classes",
    type: "Fulltime",
    description:
      "Developing and maintaining scalable web applications and enhancing platform performance.",
  },
  {
    year: "Jul 2025 – May 2026",
    title: "Software Developer (Full Stack – MERN)",
    company: "Efficients Tech",
    type: "Fulltime",
    description:
      "Developing and maintaining scalable web applications using the MERN stack with TypeScript. Building responsive user interfaces with React.js, Next.js, and Tailwind CSS, integrating APIs, and optimizing performance.",
  },
  {
    year: "Jan 2025 – Jul 2025",
    title: "Inside Sales Executive",
    company: "UpGrad",
    type: "Fulltime",
    description:
      "Managed student inquiries, explained course offerings, and drove admissions. Maintained CRM records using LeadSquared and collaborated with teams to ensure a smooth enrollment process.",
  },
  {
    year: "May 2024 – Sep 2024",
    title: "React Developer Intern",
    company: "OneandO",
    type: "Internship",
    description:
      "Built and maintained responsive web applications using React.js. Developed reusable components, integrated backend APIs, and improved application performance.",
  },
];

const ExperienceSec = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  // The orange line grows down the timeline as you scroll through it
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ["start 75%", "end 55%"] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.001 });

  return (
    <section id="experience">
      <div className="py-16 md:py-32 overflow-hidden">
        <div className="container">
          <SectionHeading title="Experience" index="02" />

          <div ref={timelineRef} className="relative">
            {/* Track + animated progress line */}
            <div className="no-print absolute left-[7px] md:left-[248px] top-2 bottom-2 w-px bg-mistGray" aria-hidden />
            <motion.div
              className="no-print absolute left-[7px] md:left-[248px] top-2 bottom-2 w-px bg-primary origin-top"
              style={{ scaleY: lineScale }}
              aria-hidden
            />

            <div className="flex flex-col gap-4 md:gap-6">
              {experiences.map((exp, index) => (
                <motion.article
                  key={exp.company}
                  className="group relative grid grid-cols-1 md:grid-cols-[220px_1fr] gap-x-14 gap-y-2 pl-9 md:pl-0"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -80px 0px" }}
                  transition={{ duration: 0.9, delay: index * 0.05, ease: EASE }}
                >
                  {/* Date */}
                  <p
                    className={`md:text-right md:pt-7 text-sm font-medium uppercase tracking-wider transition-colors duration-300 group-hover:text-primary ${
                      index === 0 ? "text-primary" : "text-secondary"
                    }`}
                  >
                    {exp.year}
                  </p>

                  <div className="relative">
                    {/* Dot on the line */}
                    <span
                      className={`no-print absolute -left-[29px] md:-left-[27.5px] -top-5 md:top-8 -translate-x-1/2 w-3.5 h-3.5 rounded-full border-2 bg-white transition-all duration-500 ease-expo group-hover:scale-125 group-hover:border-primary group-hover:bg-primary ${
                        index === 0 ? "border-primary text-primary pulse-dot" : "border-ink"
                      }`}
                      aria-hidden
                    />

                    {/* Card */}
                    <div className="rounded-3xl md:p-7 md:-my-0 transition-all duration-500 ease-expo md:group-hover:bg-softGray md:group-hover:translate-x-2">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-2">
                        <h3 className="text-xl md:text-2xl xl:text-[28px] font-semibold text-ink">{exp.title}</h3>
                        <span
                          className={`inline-block text-xs font-medium px-3 py-1 rounded-full ${
                            exp.type === "Internship"
                              ? "bg-orange-100 text-orange-600"
                              : "bg-green-100 text-green-700"
                          }`}
                        >
                          {exp.type}
                        </span>
                      </div>
                      <p className="text-lg text-ink mb-3">
                        <span className="text-primary">@</span> {exp.company}
                      </p>
                      <p className="leading-relaxed max-w-2xl">{exp.description}</p>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSec;
