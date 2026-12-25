"use client";

import { getImgPath } from "@/utils/image";
import Image from "next/image";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { CharReveal, EASE } from "../../ui/reveal";
import Magnetic from "../../ui/magnetic";
import CountUp from "../../ui/count-up";
import HeroCanvas from "../../ui/hero-canvas";
import ScrambleText from "../../ui/scramble-text";
import LiveClock from "../../ui/live-clock";
import { useSite } from "../../ui/providers";

const ROLES = [
  "Full Stack Developer",
  "MERN Stack Engineer",
  "React.js Expert",
  "Next.js Specialist",
  "UI/UX Enthusiast",
];

const STATS = [
  { value: 1, suffix: "+", label: "Years experience" },
  { value: 10, suffix: "+", label: "Projects shipped" },
  { value: 5, suffix: "+", label: "Core technologies" },
];

const HeroSection = () => {
  const { ready } = useSite();
  const sectionRef = useRef<HTMLElement>(null);

  // Scroll: the name scales back and fades, the photo drifts, the wave sinks
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const nameScale = useTransform(smooth, [0, 1], [1, 0.82]);
  const nameY = useTransform(smooth, [0, 1], [0, -90]);
  const nameOpacity = useTransform(smooth, [0, 0.8], [1, 0]);
  const photoY = useTransform(smooth, [0, 1], [0, 160]);
  const photoRotate = useTransform(smooth, [0, 1], [5, 14]);
  const canvasY = useTransform(smooth, [0, 1], [0, 180]);

  // Pointer tilt on the photo card
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-12, 12]), { stiffness: 110, damping: 16 });
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [10, -10]), { stiffness: 110, damping: 16 });
  const driftX = useSpring(useTransform(px, [-0.5, 0.5], [-24, 24]), { stiffness: 90, damping: 18 });
  const driftY = useSpring(useTransform(py, [-0.5, 0.5], [-18, 18]), { stiffness: 90, damping: 18 });

  const onPointerMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const onPointerLeave = () => {
    px.set(0);
    py.set(0);
  };

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 30, filter: "blur(10px)" },
    animate: ready ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: 30, filter: "blur(10px)" },
    transition: { duration: 1.1, delay, ease: EASE },
  });

  return (
    <section
      ref={sectionRef}
      onMouseMove={onPointerMove}
      onMouseLeave={onPointerLeave}
      className="relative hero-section min-h-[100svh] flex flex-col justify-end overflow-hidden pt-28 pb-8 md:pb-10"
    >
      {/* ── Background: aurora blobs + interactive dot wave ── */}
      <div className="no-print absolute inset-0 pointer-events-none" aria-hidden>
        <div
          className="absolute -top-48 right-[-10%] w-[720px] h-[720px] rounded-full animate-blob blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(254,67,0,0.34) 0%, transparent 62%)" }}
        />
        <div
          className="absolute top-[30%] -left-56 w-[560px] h-[560px] rounded-full animate-blob blur-3xl [animation-delay:-7s]"
          style={{ background: "radial-gradient(circle, rgba(255,140,66,0.16) 0%, transparent 62%)" }}
        />
        <motion.div className="absolute inset-0" style={{ y: canvasY }}>
          <HeroCanvas />
        </motion.div>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg to-transparent" />
      </div>

      <div className="container relative z-10">
        {/* Top meta row */}
        <motion.div {...fade(0.1)} className="flex flex-wrap items-center justify-between gap-3 mb-6 md:mb-8">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 backdrop-blur px-4 py-2 text-sm font-medium">
            <span className="relative flex w-2.5 h-2.5 text-green-400 pulse-dot">
              <span className="relative w-2.5 h-2.5 rounded-full bg-green-400" />
            </span>
            Available for new projects
          </div>
          <p className="no-print text-sm text-secondary uppercase tracking-[0.2em]">
            India · <LiveClock className="text-text" /> IST
          </p>
        </motion.div>

        {/* Giant name + photo */}
        <div className="relative">
          <motion.h1
            className="relative z-30 uppercase leading-[0.84] tracking-[-0.045em] text-[clamp(3.4rem,13.5vw,10.5rem)] origin-left"
            style={{ scale: nameScale, y: nameY, opacity: nameOpacity }}
          >
            <span className="block">
              <CharReveal text="Syed" active={ready} delay={0.1} />
            </span>
            <span className="block text-primary">
              <CharReveal text="Abdullah" active={ready} delay={0.3} />
            </span>
          </motion.h1>

          {/* Photo: floats over the end of the name on desktop, sits below on mobile */}
          <motion.div
            className="relative mt-8 mx-auto w-[78%] max-w-sm lg:mt-0 lg:mx-0 lg:absolute lg:right-0 lg:bottom-[6%] lg:w-[27%] lg:max-w-[330px] z-20 [perspective:1200px]"
            style={{ y: photoY, x: driftX }}
            initial={{ opacity: 0, scale: 0.6, rotate: -14 }}
            animate={ready ? { opacity: 1, scale: 1, rotate: 0 } : { opacity: 0, scale: 0.6, rotate: -14 }}
            transition={{ duration: 1.4, delay: 0.55, ease: EASE }}
          >
            <motion.div style={{ rotate: photoRotate, y: driftY }}>
              <motion.div
                className="spin-border relative rounded-[2rem] shadow-[0_50px_100px_-30px_rgba(254,67,0,0.55)]"
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
              >
                <div className="relative rounded-[2rem] overflow-hidden bg-surface">
                  <Image
                    src={getImgPath("/images/image.png")}
                    alt="Syed Abdullah at his desk"
                    width={1179}
                    height={1218}
                    priority
                    sizes="(min-width: 1024px) 27vw, 78vw"
                    className="w-full h-auto aspect-[4/5] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                  <div className="no-print absolute left-4 right-4 bottom-4 flex items-center justify-between text-xs uppercase tracking-widest text-white/90">
                    <span>Full Stack Dev</span>
                    <span className="text-primary">● MERN</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom row: role + stats, intro, actions */}
        <div className="mt-8 md:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end border-t border-white/10 pt-7">
          <motion.div {...fade(0.9)} className="lg:col-span-4">
            <p className="text-xs uppercase tracking-[0.28em] text-secondary mb-2">Currently building as</p>
            <p className="font-mono text-xl md:text-2xl text-text min-h-[1.6em] whitespace-nowrap">
              <span className="text-primary">&gt; </span>
              <ScrambleText phrases={ROLES} />
              <span className="caret no-print" />
            </p>
            <div className="mt-6 flex items-stretch gap-7 md:gap-9">
              {STATS.map((s) => (
                <div key={s.label} className="flex flex-col gap-1">
                  <span className="text-3xl md:text-4xl font-semibold text-text">
                    {ready ? <CountUp value={s.value} suffix={s.suffix} /> : `0${s.suffix}`}
                  </span>
                  <span className="text-xs text-secondary">{s.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.p {...fade(1)} className="lg:col-span-5 text-base md:text-lg leading-relaxed">
            Results-driven Full Stack Developer with hands-on experience in building
            scalable and high-performance web applications using the MERN stack.
            Specialized in crafting modern, responsive, and user-friendly interfaces with
            React.js, Next.js, and Tailwind CSS.
          </motion.p>

          <motion.div {...fade(1.1)} className="no-print lg:col-span-3 flex lg:flex-col items-center lg:items-end gap-3 flex-wrap">
            <Magnetic>
              <a href="#contact" className="btn btn-primary py-4 px-7 md:px-9 text-base md:text-lg">
                Hire Me
                <svg className="btn-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M7 17L17 7M9 7h8v8" />
                </svg>
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#work" className="btn btn-outline py-4 px-7 md:px-9 text-base md:text-lg">
                View My Work
                <svg className="btn-icon btn-icon-down" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M12 5v14m0 0l-6-6m6 6l6-6" />
                </svg>
              </a>
            </Magnetic>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
