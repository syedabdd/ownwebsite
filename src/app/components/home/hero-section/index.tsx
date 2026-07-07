"use client";

import { getImgPath } from "@/utils/image";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const ROLES = [
  "Full Stack Developer",
  "MERN Stack Engineer",
  "React.js Expert",
  "Next.js Specialist",
  "UI/UX Enthusiast",
];

const Typewriter = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [charIdx, setCharIdx] = useState(0);

  useEffect(() => {
    const current = ROLES[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charIdx <= current.length) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, charIdx));
        setCharIdx((c) => c + 1);
      }, 60);
    } else if (!deleting && charIdx > current.length) {
      timeout = setTimeout(() => setDeleting(true), 1600);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => {
        setCharIdx((c) => c - 1);
        setDisplayed(current.slice(0, charIdx - 1));
      }, 35);
    } else {
      setDeleting(false);
      setRoleIndex((r) => (r + 1) % ROLES.length);
    }

    return () => clearTimeout(timeout);
  }, [charIdx, deleting, roleIndex]);

  return (
    <span className="text-primary">
      {displayed}
      <span className="typewriter-cursor" style={{ height: "0.85em" }} />
    </span>
  );
};

/* Floating particle */
const Particle = ({
  x, y, size, delay, dur,
}: { x: number; y: number; size: number; delay: number; dur: number }) => (
  <motion.div
    className="absolute rounded-full bg-primary/30 pointer-events-none"
    style={{ left: `${x}%`, top: `${y}%`, width: size, height: size }}
    animate={{
      y: [0, -40, -80],
      x: [0, 10, -5],
      opacity: [0.6, 1, 0],
      scale: [1, 1.3, 0.7],
    }}
    transition={{
      duration: dur,
      delay,
      repeat: Infinity,
      ease: "easeOut",
    }}
  />
);

type ParticleData = { id: number; x: number; y: number; size: number; delay: number; dur: number };

const generateParticles = (): ParticleData[] =>
  Array.from({ length: 18 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: 30 + Math.random() * 60,
    size: 4 + Math.random() * 8,
    delay: Math.random() * 4,
    dur: 3 + Math.random() * 3,
  }));

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};
const childVariants = {
  hidden:  { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.23, 1, 0.32, 1] as const } },
};

const HeroSection = () => {
  const [particles, setParticles] = useState<ParticleData[]>([]);

  useEffect(() => {
    setParticles(generateParticles());
  }, []);
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative hero-section overflow-hidden pt-35 md:pt-40 pb-12 lg:pb-30 xl:pt-52"
    >
      {/* ── Animated background orbs ── */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ opacity }}
      >
        <motion.div
          className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(254,67,0,0.12) 0%, transparent 70%)",
          }}
          animate={{ scale: [1, 1.15, 1], rotate: [0, 10, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/2 -left-24 w-[350px] h-[350px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(254,67,0,0.08) 0%, transparent 70%)",
          }}
          animate={{ scale: [1, 1.2, 1], rotate: [0, -15, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
      </motion.div>

      {/* ── Floating particles ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {particles.map((p) => (
          <Particle key={p.id} {...p} />
        ))}
      </div>

      <div className="container relative z-10">
        <div className="lg:flex grid grid-cols-1 sm:grid-cols-2 gap-7 md:gap-4 items-center">
          {/* ── Text content ── */}
          <motion.div
            className="flex flex-col gap-4 md:gap-7 max-w-2xl"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={childVariants}>
              <div className="flex items-center gap-6 flex-wrap">
                <motion.h1
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  I&apos;m{" "}
                  <motion.span
                    className="gradient-text"
                    animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  >
                    Syed Abdullah
                  </motion.span>
                </motion.h1>
                <motion.div
                  className="wave"
                  whileHover={{ scale: 1.3, rotate: 20 }}
                  transition={{ type: "spring", stiffness: 400, damping: 8 }}
                >
                  <Image
                    src={getImgPath("/images/home/banner/wave-icon.svg")}
                    alt="wave-icon"
                    width={62}
                    height={62}
                  />
                </motion.div>
              </div>

              {/* Typewriter role */}
              <motion.h2 variants={childVariants} className="mt-3">
                <Typewriter />
              </motion.h2>
            </motion.div>

            <motion.p
              variants={childVariants}
              className="text-secondary font-normal max-w-md xl:max-w-xl"
            >
              Results-driven Full Stack Developer with hands-on experience in building
              scalable and high-performance web applications using the MERN stack.
              Specialized in crafting modern, responsive, and user-friendly interfaces with
              React.js, Next.js, and Tailwind CSS.
            </motion.p>

            {/* CTA buttons */}
            <motion.div variants={childVariants} className="flex items-center gap-4 flex-wrap">
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.06, y: -3 }}
                whileTap={{ scale: 0.97 }}
                className="relative overflow-hidden cursor-pointer py-3 md:py-4 px-6 md:px-8 bg-primary text-white rounded-full font-medium text-lg shadow-lg shadow-primary/30 group"
              >
                <motion.span
                  className="absolute inset-0 bg-white/20"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.5 }}
                />
                <span className="relative z-10">Hire Me 🚀</span>
              </motion.a>
              <motion.a
                href="#work"
                whileHover={{ scale: 1.06, y: -3 }}
                whileTap={{ scale: 0.97 }}
                className="cursor-pointer py-3 md:py-4 px-6 md:px-8 border border-primary text-primary rounded-full font-medium text-lg hover:bg-primary/5 transition-colors"
              >
                View My Work ↓
              </motion.a>
            </motion.div>

            {/* Animated stats row */}
            <motion.div variants={childVariants} className="flex items-center gap-8 mt-2">
              {[
                { val: "1+", label: "Yrs Exp" },
                { val: "10+", label: "Projects" },
                { val: "5+", label: "Tech Stack" },
              ].map((s, i) => (
                <motion.div
                  key={i}
                  className="flex flex-col items-center"
                  whileHover={{ scale: 1.15, color: "#FE4300" }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <span className="text-2xl font-bold text-primary">{s.val}</span>
                  <span className="text-xs text-secondary">{s.label}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* ── Mobile image ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
            whileHover={{ scale: 1.03, rotate: 1 }}
            className="block lg:hidden float-anim"
          >
            <Image
              src={getImgPath("/images/image.png")}
              alt="banner-img"
              width={685}
              height={650}
            />
          </motion.div>
        </div>
      </div>

      {/* ── Desktop image with parallax ── */}
      <motion.div
        className="absolute right-0 top-0 hidden h-auto w-1/2 lg:block 2xl:h-171.5 2xl:w-187.5"
        style={{ y }}
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
      >
        <motion.div
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.4 }}
          className="float-anim"
        >
          <Image
            src={getImgPath("/images/image.png")}
            alt="banner-img"
            width={685}
            height={650}
            className="absolute right-0 top-0 z-1"
          />
        </motion.div>

        {/* Orbiting dot decorations */}
        <motion.div
          className="absolute top-1/3 right-8 w-3 h-3 bg-primary rounded-full"
          animate={{ y: [0, -20, 0], opacity: [1, 0.4, 1] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/2 right-20 w-2 h-2 bg-primary/60 rounded-full"
          animate={{ y: [0, 15, 0], x: [0, 8, 0], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
        />
        <motion.div
          className="absolute top-1/4 right-40 w-4 h-4 border-2 border-primary/40 rounded-full"
          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
        />
      </motion.div>

      {/* ── Scroll indicator ── */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-secondary text-xs no-print"
        animate={{ y: [0, 8, 0], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      >
        <span>scroll</span>
        <motion.div
          className="w-px h-10 bg-gradient-to-b from-primary to-transparent"
          animate={{ scaleY: [1, 0.5, 1] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        />
      </motion.div>
    </section>
  );
};

export default HeroSection;
