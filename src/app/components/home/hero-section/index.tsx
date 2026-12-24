"use client";

import { getImgPath } from "@/utils/image";
import Image from "next/image";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { EASE, TextReveal } from "../../ui/reveal";
import Magnetic from "../../ui/magnetic";
import CountUp from "../../ui/count-up";

const ROLES = [
  "Full Stack Developer",
  "MERN Stack Engineer",
  "React.js Expert",
  "Next.js Specialist",
  "UI/UX Enthusiast",
];

const Typewriter = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState(ROLES[0]);
  const [deleting, setDeleting] = useState(false);
  const [charIdx, setCharIdx] = useState(ROLES[0].length + 1);

  useEffect(() => {
    const current = ROLES[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charIdx <= current.length) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, charIdx));
        setCharIdx((c) => c + 1);
      }, 60);
    } else if (!deleting && charIdx > current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => {
        setCharIdx((c) => c - 1);
        setDisplayed(current.slice(0, charIdx - 1));
      }, 32);
    } else {
      timeout = setTimeout(() => {
        setDeleting(false);
        setRoleIndex((r) => (r + 1) % ROLES.length);
      }, 0);
    }

    return () => clearTimeout(timeout);
  }, [charIdx, deleting, roleIndex]);

  return (
    <span className="text-primary">
      {displayed}
      <span className="typewriter-cursor" />
    </span>
  );
};

const STATS = [
  { value: 1, suffix: "+", label: "Years experience" },
  { value: 10, suffix: "+", label: "Projects shipped" },
  { value: 5, suffix: "+", label: "Core technologies" },
];

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, delay, ease: EASE },
});

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  // Scroll parallax: photo drifts down, text fades slightly as the hero leaves
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const photoY = useTransform(smooth, [0, 1], [0, 90]);
  const textY = useTransform(smooth, [0, 1], [0, -40]);
  const bgY = useTransform(smooth, [0, 1], [0, 140]);

  // Pointer tilt on the photo card
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-7, 7]), { stiffness: 120, damping: 18 });
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [6, -6]), { stiffness: 120, damping: 18 });
  const chipX = useSpring(useTransform(px, [-0.5, 0.5], [-14, 14]), { stiffness: 120, damping: 18 });
  const chipY = useSpring(useTransform(py, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 18 });
  const chipXInverse = useTransform(chipX, (v) => -v);
  const chipYInverse = useTransform(chipY, (v) => -v);

  const onPointerMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const onPointerLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={onPointerMove}
      onMouseLeave={onPointerLeave}
      className="relative hero-section overflow-hidden pt-32 md:pt-40 xl:pt-44 pb-14 lg:pb-24"
    >
      {/* ── Background: dotted grid + two slow colour blobs ── */}
      <motion.div className="no-print absolute inset-0 pointer-events-none" style={{ y: bgY }} aria-hidden>
        <div className="absolute inset-0 grid-backdrop" />
        <div
          className="absolute -top-40 -right-32 w-[560px] h-[560px] rounded-full animate-blob blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(254,67,0,0.22) 0%, transparent 65%)" }}
        />
        <div
          className="absolute top-1/2 -left-40 w-[420px] h-[420px] rounded-full animate-blob blur-3xl [animation-delay:-6s]"
          style={{ background: "radial-gradient(circle, rgba(255,160,90,0.2) 0%, transparent 65%)" }}
        />
      </motion.div>

      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-10 xl:gap-16 items-center">
          {/* ── Text ── */}
          <motion.div className="flex flex-col items-start gap-6 md:gap-7" style={{ y: textY }}>
            <motion.div
              {...fadeUp(0.1)}
              className="inline-flex items-center gap-2.5 rounded-full border border-black/10 bg-white/70 backdrop-blur px-4 py-2 text-sm font-medium shadow-sm"
            >
              <span className="relative flex w-2.5 h-2.5 text-green-500 pulse-dot">
                <span className="relative w-2.5 h-2.5 rounded-full bg-green-500" />
              </span>
              Available for new projects
            </motion.div>

            <div>
              <motion.p {...fadeUp(0.2)} className="flex items-center gap-2 text-lg md:text-2xl text-ink font-medium mb-2">
                Hello, I&apos;m
                <span className="wave">
                  <Image src={getImgPath("/images/home/banner/wave-icon.svg")} alt="" width={30} height={30} />
                </span>
              </motion.p>
              <h1>
                <TextReveal text="Syed Abdullah" immediate delay={0.25} className="gradient-text" />
              </h1>
              <motion.p
                {...fadeUp(0.5)}
                className="mt-3 md:mt-4 text-2xl md:text-4xl font-semibold tracking-tight min-h-[1.3em]"
              >
                <Typewriter />
              </motion.p>
            </div>

            <motion.p {...fadeUp(0.6)} className="text-secondary text-base md:text-lg leading-relaxed max-w-xl">
              Results-driven Full Stack Developer with hands-on experience in building
              scalable and high-performance web applications using the MERN stack.
              Specialized in crafting modern, responsive, and user-friendly interfaces with
              React.js, Next.js, and Tailwind CSS.
            </motion.p>

            {/* CTA buttons */}
            <motion.div {...fadeUp(0.7)} className="no-print flex items-center gap-3 md:gap-4 flex-wrap">
              <Magnetic>
                <a href="#contact" className="btn btn-primary py-4 md:py-5 px-7 md:px-9 text-base md:text-lg">
                  Hire Me
                  <svg className="btn-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </a>
              </Magnetic>
              <Magnetic>
                <a href="#work" className="btn btn-outline bg-white/60 py-4 md:py-5 px-7 md:px-9 text-base md:text-lg">
                  View My Work
                  <svg className="btn-icon btn-icon-down" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M12 5v14m0 0l-6-6m6 6l6-6" />
                  </svg>
                </a>
              </Magnetic>
            </motion.div>

            {/* Stats */}
            <motion.div
              {...fadeUp(0.85)}
              className="flex items-stretch gap-6 md:gap-10 mt-2 pt-6 border-t border-black/10 w-full max-w-xl"
            >
              {STATS.map((s) => (
                <div key={s.label} className="flex flex-col gap-1">
                  <span className="text-3xl md:text-4xl font-semibold text-ink">
                    <CountUp value={s.value} suffix={s.suffix} />
                  </span>
                  <span className="text-xs md:text-sm text-secondary">{s.label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* ── Photo card ── */}
          <motion.div
            className="relative mx-auto w-full max-w-md lg:max-w-none [perspective:1200px]"
            style={{ y: photoY }}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.3, delay: 0.3, ease: EASE }}
          >
            {/* Offset colour block behind the photo */}
            <motion.div
              className="no-print absolute inset-0 rounded-[2.5rem] bg-primary"
              initial={{ rotate: 0 }}
              animate={{ rotate: 6 }}
              transition={{ duration: 1.4, delay: 0.7, ease: EASE }}
              aria-hidden
            />
            <motion.div
              className="relative rounded-[2.5rem] overflow-hidden bg-softGray shadow-[0_40px_80px_-30px_rgba(0,0,0,0.35)] ring-1 ring-black/5"
              style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            >
              <Image
                src={getImgPath("/images/image.png")}
                alt="Syed Abdullah at his desk"
                width={1179}
                height={1218}
                priority
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="w-full h-auto aspect-[1/1.03] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />
            </motion.div>

            {/* Floating chips */}
            <motion.div
              className="no-print absolute -left-3 sm:-left-8 bottom-10 sm:bottom-14"
              style={{ x: chipX, y: chipY }}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 1.1, ease: EASE }}
            >
              <div className="animate-float rounded-2xl bg-white/90 backdrop-blur-md shadow-xl ring-1 ring-black/5 px-4 py-3 flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-ink text-white flex items-center justify-center font-mono text-sm">
                  {"</>"}
                </span>
                <span className="leading-tight">
                  <span className="block text-sm font-semibold text-ink">MERN Stack</span>
                  <span className="block text-xs text-secondary">React · Node · MongoDB</span>
                </span>
              </div>
            </motion.div>

            <motion.div
              className="no-print absolute -right-2 sm:-right-5 top-8 sm:top-10"
              style={{ x: chipXInverse, y: chipYInverse }}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 1.25, ease: EASE }}
            >
              <div className="animate-float [animation-delay:-3s] rounded-2xl bg-white/90 backdrop-blur-md shadow-xl ring-1 ring-black/5 px-4 py-3 flex items-center gap-2.5">
                <Image src={getImgPath("/images/icon/nextjs-icon.svg")} alt="" width={28} height={28} />
                <span className="text-sm font-semibold text-ink">Next.js</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
