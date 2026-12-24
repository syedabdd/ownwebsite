"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import Logo from "../logo";
import { Reveal } from "../../ui/reveal";

const links = [
  { href: "https://github.com/syedabdd", label: "GitHub" },
  { href: "mailto:abdullahsyed574@gmail.com", label: "Email" },
  { href: "https://wa.me/919570026142", label: "WhatsApp" },
];

const Footer = () => {
  const ref = useRef<HTMLElement>(null);
  // The big name slides up into place as the footer comes into view
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 100, damping: 28, restDelta: 0.001 });
  const nameY = useTransform(smooth, [0, 1], ["45%", "0%"]);
  const nameOpacity = useTransform(smooth, [0, 1], [0, 1]);

  return (
    <footer ref={ref} className="bg-ink text-white overflow-hidden">
      <div className="container">
        <div className="border-t border-white/10 py-8 md:py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <Reveal y={16} className="flex items-center gap-4">
            <Logo size={48} />
            <div className="leading-tight">
              <p className="text-white font-medium">Syed Abdullah</p>
              <p className="text-sm text-white/50">Full Stack Developer · MERN · Next.js</p>
            </div>
          </Reveal>

          <Reveal y={16} delay={0.1} className="flex gap-6 flex-wrap justify-center">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="link-underline text-white/70 hover:text-primary font-medium transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </Reveal>

          <Reveal y={16} delay={0.2}>
            <a href="#top" className="btn btn-light py-3 px-5 text-sm">
              Back to top
              <svg className="btn-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden style={{ rotate: "-45deg" }}>
                <path d="M7 17L17 7M9 7h8v8" />
              </svg>
            </a>
          </Reveal>
        </div>
      </div>

      {/* Oversized name */}
      <motion.p
        className="select-none text-center font-semibold leading-[0.8] tracking-tighter text-[13.5vw] text-white/[0.06] whitespace-nowrap -mb-[1vw]"
        style={{ y: nameY, opacity: nameOpacity }}
        aria-hidden
      >
        Syed Abdullah
      </motion.p>

      <div className="container">
        <p className="relative py-5 text-center text-xs sm:text-sm text-white/40">
          © {new Date().getFullYear()} Syed Abdullah. All Rights Reserved. Built with Next.js &amp; Framer Motion.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
