"use client";

import { useEffect, useRef, useState } from "react";
import { getImgPath } from "@/utils/image";
import Image from "next/image";
import { motion, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import workJson from "../../../../../public/data/work-data.json";
import SectionHeading from "../../ui/section-heading";
import { EASE } from "../../ui/reveal";

const workData = workJson.workData;
const total = String(workData.length).padStart(2, "0");

/**
 * Desktop: the section pins to the screen and vertical scrolling drives the
 * gallery sideways. Smaller screens (and reduced motion) get a normal grid.
 */
const LatestWork = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [horizontal, setHorizontal] = useState(false);
  const [distance, setDistance] = useState(0);
  const [current, setCurrent] = useState(1);
  const distanceMV = useMotionValue(0);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    const update = () => setHorizontal(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!horizontal) {
      setDistance(0);
      distanceMV.set(0);
      return;
    }
    const track = trackRef.current;
    if (!track) return;
    const measure = () => {
      const d = Math.max(0, track.scrollWidth - window.innerWidth);
      setDistance(d);
      distanceMV.set(d);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [horizontal, distanceMV]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform([scrollYProgress, distanceMV], ([p, d]: number[]) => -p * d);
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setCurrent(Math.min(workData.length, Math.max(1, Math.round(v * (workData.length - 1)) + 1)));
  });

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative print:!h-auto"
      style={horizontal ? { height: `calc(100vh + ${distance}px)` } : undefined}
    >
      <div
        className={
          horizontal
            ? "sticky top-0 h-screen overflow-hidden flex flex-col justify-center gap-8 print:static print:h-auto print:overflow-visible"
            : "py-16 md:py-28"
        }
      >
        <div className="container">
          <div className="flex items-end justify-between gap-6">
            <SectionHeading title="Selected Works" index="04" eyebrow="Things I've built" className={horizontal ? "" : "mb-12"} />
            {horizontal && (
              <div className="no-print flex items-center gap-5 pb-2 shrink-0">
                <p className="text-sm uppercase tracking-[0.28em] text-secondary">Keep scrolling</p>
                <p className="text-2xl font-semibold tabular-nums text-text">
                  <span className="text-primary">{String(current).padStart(2, "0")}</span>
                  <span className="text-secondary"> / {total}</span>
                </p>
              </div>
            )}
          </div>
        </div>

        <motion.div
          ref={trackRef}
          style={{ x: horizontal ? x : 0 }}
          className={
            horizontal
              ? "flex gap-8 w-max pl-[max(1.75rem,calc((100vw-80rem)/2+1.75rem))] pr-[12vw] will-change-transform print:w-full print:flex-wrap print:px-0"
              : "container grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-10"
          }
        >
          {workData.map((value, index) => (
            <motion.a
              key={value.slug}
              href={value.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="view"
              className={`group flex flex-col gap-5 ${horizontal ? "shrink-0 print:!w-[47%]" : ""}`}
              style={horizontal ? { width: "min(56vw, 820px, 92vh)" } : undefined}
              initial={{ opacity: 0, y: 70, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "0px 0px -60px 0px" }}
              transition={{ duration: 1, delay: horizontal ? 0 : (index % 2) * 0.12, ease: EASE }}
            >
              {/* Image */}
              <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-surface transition-all duration-700 ease-expo group-hover:border-primary/60 group-hover:shadow-[0_40px_90px_-30px_rgba(254,67,0,0.6)]">
                <Image
                  src={getImgPath(value.image)}
                  alt={value.title}
                  width={1900}
                  height={910}
                  sizes="(min-width: 1024px) 56vw, (min-width: 640px) 50vw, 100vw"
                  className="w-full h-auto transition-transform duration-[1400ms] ease-expo group-hover:scale-[1.07]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="no-print absolute top-4 left-4 rounded-full bg-black/60 backdrop-blur px-3 py-1.5 text-xs font-medium text-white tabular-nums">
                  {String(index + 1).padStart(2, "0")} / {total}
                </span>
                <span className="no-print absolute left-5 bottom-5 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-white translate-y-8 opacity-0 transition-all duration-500 ease-expo group-hover:translate-y-0 group-hover:opacity-100">
                  Visit live site
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </span>
              </div>

              {/* Caption */}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-text transition-colors duration-300 group-hover:text-primary">{value.title}</h3>
                  <p className="mt-1.5">Client: {value.client}</p>
                </div>
                <span className="no-print shrink-0 w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-text transition-all duration-500 ease-expo group-hover:bg-primary group-hover:border-primary group-hover:-rotate-45">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M5 12h14m0 0l-6-6m6 6l-6 6" />
                  </svg>
                </span>
              </div>
            </motion.a>
          ))}
        </motion.div>

        {/* Gallery progress */}
        {horizontal && (
          <div className="no-print container">
            <div className="h-px w-full bg-white/10">
              <motion.div className="h-full bg-primary origin-left" style={{ scaleX: progress }} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default LatestWork;
