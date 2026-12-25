"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import SectionHeading from "../../ui/section-heading";
import { Reveal } from "../../ui/reveal";
import CountUp from "../../ui/count-up";
import LiveClock from "../../ui/live-clock";
import { trackGlow } from "../../ui/tilt";

const BIO =
  "I'm a passionate Full Stack Developer with a strong foundation in the MERN stack, specializing in building scalable, high-performance web applications. I focus on creating modern, responsive, and user-friendly interfaces using React.js, Next.js, and Tailwind CSS.";

const stats = [
  { value: 1, suffix: "+", label: "Years of experience" },
  { value: 10, suffix: "+", label: "Projects Completed" },
  { value: 5, suffix: "+", label: "Technologies Mastered" },
];

/** One word of the bio: lights up from dim to full as the scroll passes its slot. */
const Word = ({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) => {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.26em]">
      {children}
    </motion.span>
  );
};

const AboutMe = () => {
  const bioRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: bioRef, offset: ["start 85%", "end 45%"] });
  const words = BIO.split(" ");

  return (
    <section id="about" className="relative py-16 md:py-28">
      <div className="container">
        <SectionHeading title="About Me" index="01" eyebrow="Who I am" />

        {/* Bento grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {/* Bio: words light up as you scroll */}
          <Reveal className="col-span-2 lg:col-span-3 lg:row-span-2">
            <div onMouseMove={trackGlow} className="glow-card h-full rounded-[2rem] p-7 md:p-12 flex flex-col justify-between gap-10">
              <span className="text-xs uppercase tracking-[0.28em] text-secondary">Bio</span>
              <p ref={bioRef} className="text-2xl md:text-4xl xl:text-[2.7rem] font-medium leading-[1.18] tracking-tight text-text">
                {words.map((word, i) => (
                  <Word key={i} progress={scrollYProgress} range={[i / words.length, Math.min(1, (i + 3) / words.length)]}>
                    {word}
                  </Word>
                ))}
              </p>
            </div>
          </Reveal>

          {/* Currently */}
          <Reveal delay={0.1} className="col-span-2 sm:col-span-1">
            <div onMouseMove={trackGlow} className="glow-card h-full rounded-[2rem] p-6 md:p-7 flex flex-col justify-between gap-8 min-h-[200px]">
              <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.28em] text-secondary">
                <span className="relative flex w-2 h-2 text-primary pulse-dot">
                  <span className="relative w-2 h-2 rounded-full bg-primary" />
                </span>
                Currently
              </div>
              <div>
                <p className="text-xl md:text-2xl font-semibold text-text leading-tight">Software Developer</p>
                <p className="mt-1 text-primary">@ Disha Online Classes</p>
              </div>
            </div>
          </Reveal>

          {/* Local time */}
          <Reveal delay={0.18} className="col-span-2 sm:col-span-1 no-print">
            <div onMouseMove={trackGlow} className="glow-card h-full rounded-[2rem] p-6 md:p-7 flex flex-col justify-between gap-8 min-h-[200px] overflow-hidden">
              <span className="text-xs uppercase tracking-[0.28em] text-secondary">Local time</span>
              <div>
                <LiveClock className="block text-3xl md:text-[2rem] xl:text-4xl font-semibold text-text leading-none" />
                <p className="mt-2 text-secondary">India (IST, UTC+5:30)</p>
              </div>
              <div
                className="absolute -right-10 -bottom-10 w-32 h-32 rounded-full border border-dashed border-primary/40 animate-spin-slow pointer-events-none"
                aria-hidden
              />
            </div>
          </Reveal>

          {/* Stats */}
          {stats.map((item, i) => (
            <Reveal key={item.label} delay={0.08 * i} className="col-span-1">
              <div onMouseMove={trackGlow} className="glow-card h-full rounded-[2rem] p-6 md:p-7">
                <p className="gradient-text w-fit text-5xl md:text-7xl font-semibold leading-none tracking-tight">
                  <CountUp value={item.value} suffix={item.suffix} />
                </p>
                <p className="text-sm md:text-base text-text/80 mt-4">{item.label}</p>
              </div>
            </Reveal>
          ))}

          {/* Languages */}
          <Reveal delay={0.24} className="col-span-1">
            <div onMouseMove={trackGlow} className="glow-card h-full rounded-[2rem] p-6 md:p-7 flex flex-col justify-between gap-6">
              <span className="text-xs uppercase tracking-[0.28em] text-secondary">Language</span>
              <div className="flex flex-wrap gap-2">
                {["English", "Hindi"].map((lang) => (
                  <p
                    key={lang}
                    className="rounded-full border border-white/15 px-4 py-2 text-text text-sm md:text-base transition-all duration-500 ease-expo hover:bg-primary hover:border-primary hover:-translate-y-1"
                  >
                    {lang}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
