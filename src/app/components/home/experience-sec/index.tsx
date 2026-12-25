"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import SectionHeading from "../../ui/section-heading";
import { EASE, Reveal } from "../../ui/reveal";
import { trackGlow } from "../../ui/tilt";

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
    <section id="experience" className="relative py-16 md:py-28 overflow-x-clip">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.6fr] gap-10 lg:gap-16">
          {/* Left: heading stays pinned while the timeline scrolls past */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading title="Experience" index="02" eyebrow="Career so far" className="mb-6 md:mb-8" />
            <Reveal delay={0.2}>
              <p className="max-w-sm text-lg">
                From a React internship to full stack product work: {experiences.length} roles, one direction.
              </p>
            </Reveal>
          </div>

          {/* Right: timeline */}
          <div ref={timelineRef} className="relative pl-9 md:pl-12">
            <div className="no-print absolute left-[7px] top-3 bottom-3 w-px bg-white/10" aria-hidden />
            <motion.div
              className="no-print absolute left-[7px] top-3 bottom-3 w-px bg-primary origin-top shadow-[0_0_18px_2px_rgba(254,67,0,0.8)]"
              style={{ scaleY: lineScale }}
              aria-hidden
            />

            <div className="flex flex-col gap-5">
              {experiences.map((exp, index) => (
                <motion.article
                  key={exp.company}
                  className="group relative"
                  initial={{ opacity: 0, x: 60, filter: "blur(10px)" }}
                  whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                  viewport={{ once: true, margin: "0px 0px -80px 0px" }}
                  transition={{ duration: 1, delay: index * 0.05, ease: EASE }}
                >
                  {/* Dot on the line */}
                  <span
                    className={`no-print absolute -left-[36px] md:-left-[48px] top-9 w-3.5 h-3.5 rounded-full border-2 bg-bg transition-all duration-500 ease-expo group-hover:scale-150 group-hover:border-primary group-hover:bg-primary ${
                      index === 0 ? "border-primary text-primary pulse-dot" : "border-white/40"
                    }`}
                    aria-hidden
                  />

                  <div
                    onMouseMove={trackGlow}
                    className="glow-card rounded-[1.75rem] p-6 md:p-8 transition-transform duration-500 ease-expo group-hover:translate-x-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                      <p className={`text-xs md:text-sm font-medium uppercase tracking-[0.2em] ${index === 0 ? "text-primary" : "text-secondary"}`}>
                        {exp.year}
                      </p>
                      <span
                        className={`inline-block text-xs font-medium px-3 py-1 rounded-full ${
                          exp.type === "Internship" ? "bg-orange-500/15 text-orange-300" : "bg-green-500/15 text-green-300"
                        }`}
                      >
                        {exp.type}
                      </span>
                    </div>
                    <h3 className="text-text">{exp.title}</h3>
                    <p className="text-lg text-text/90 mt-1.5 mb-3">
                      <span className="text-primary">@</span> {exp.company}
                    </p>
                    <p className="leading-relaxed max-w-2xl">{exp.description}</p>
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
