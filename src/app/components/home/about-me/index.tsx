"use client";

import { getImgPath } from "@/utils/image";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import SectionHeading from "../../ui/section-heading";
import { EASE, Reveal } from "../../ui/reveal";
import CountUp from "../../ui/count-up";

const stats = [
  { value: 1, suffix: "+", label: "Years of experience" },
  { value: 10, suffix: "+", label: "Projects Completed" },
  { value: 5, suffix: "+", label: "Technologies Mastered" },
];

const AboutMe = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const artY = useTransform(smooth, [0, 1], [50, -50]);
  const artRotate = useTransform(smooth, [0, 1], [-8, 8]);
  const bgY = useTransform(smooth, [0, 1], [-30, 60]);

  return (
    <section id="about">
      <div ref={ref} className="relative bg-softGray py-16 md:py-32 overflow-hidden">
        {/* Parallax BG vector */}
        <motion.div className="no-print absolute top-0 w-full px-9 opacity-70" style={{ y: bgY }} aria-hidden>
          <Image
            src={getImgPath("/images/home/about-me/resume-bg-img.svg")}
            alt=""
            width={1200}
            height={348}
            className="w-full"
          />
        </motion.div>

        {/* Slow rotating ring */}
        <div
          className="no-print absolute -bottom-16 -right-16 w-56 h-56 border border-dashed border-primary/30 rounded-full pointer-events-none animate-spin-slow"
          aria-hidden
        />

        <div className="relative z-10">
          <div className="container">
            <SectionHeading title="About Me" index="01" />

            <div className="flex gap-10 xl:gap-20 items-center justify-between">
              {/* Artwork */}
              <motion.div
                className="w-[303px] h-[440px] hidden lg:flex shrink-0"
                style={{ y: artY, rotate: artRotate }}
              >
                <motion.div
                  className="w-full h-full"
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "0px 0px -80px 0px" }}
                  transition={{ duration: 1.2, ease: EASE }}
                >
                  <Image
                    src={getImgPath("/images/home/about-me/about-banner-img.svg")}
                    alt=""
                    width={303}
                    height={440}
                    className="w-full h-full drop-shadow-xl"
                  />
                </motion.div>
              </motion.div>

              {/* Text content */}
              <div className="w-full lg:max-w-2xl flex-1">
                <Reveal>
                  <p className="text-xl md:text-2xl xl:text-3xl leading-snug text-ink font-medium tracking-tight">
                    I&apos;m a passionate Full Stack Developer with a strong foundation in the MERN
                    stack, specializing in building scalable, high-performance web applications.{" "}
                    <span className="text-secondary">
                      I focus on creating modern, responsive, and user-friendly interfaces using
                      React.js, Next.js, and Tailwind CSS.
                    </span>
                  </p>
                </Reveal>

                {/* Stats */}
                <div className="grid grid-cols-3 py-10 xl:py-14 gap-5 border-b border-mistGray">
                  {stats.map((item, i) => (
                    <Reveal key={item.label} delay={0.1 + i * 0.12}>
                      <h3 className="gradient-text w-fit">
                        <CountUp value={item.value} suffix={item.suffix} />
                      </h3>
                      <p className="text-sm md:text-lg text-ink mt-1">{item.label}</p>
                    </Reveal>
                  ))}
                </div>

                {/* Languages */}
                <Reveal delay={0.2} className="pt-8 xl:pt-12 flex flex-col sm:flex-row items-center gap-4">
                  <div className="flex items-center gap-3.5">
                    <Image src={getImgPath("/images/icon/lang-icon.svg")} alt="" width={30} height={30} />
                    <p className="text-base xl:text-xl text-ink">Language</p>
                  </div>
                  <div className="flex flex-wrap justify-center items-center gap-2.5">
                    {["English", "Hindi"].map((lang) => (
                      <p
                        key={lang}
                        className="bg-white text-ink py-2 md:py-3 px-4 md:px-6 w-fit rounded-full text-base xl:text-lg shadow-sm ring-1 ring-black/5 transition-all duration-500 ease-expo hover:bg-primary hover:text-white hover:-translate-y-1 hover:shadow-[0_12px_24px_-10px_rgba(254,67,0,0.6)]"
                      >
                        {lang}
                      </p>
                    ))}
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
