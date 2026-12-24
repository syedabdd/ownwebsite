"use client";

import { getImgPath } from "@/utils/image";
import Image from "next/image";
import { motion } from "framer-motion";
import workJson from "../../../../../public/data/work-data.json";
import SectionHeading from "../../ui/section-heading";
import { EASE } from "../../ui/reveal";

const workData = workJson.workData;

const LatestWork = () => {
  return (
    <section id="work">
      <div className="bg-softGray overflow-hidden">
        <div className="container">
          <div className="py-16 xl:py-32">
            <SectionHeading title="Latest Works" index={String(workData.length).padStart(2, "0")} />

            {/* Staggered two-column grid: the right column sits lower */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 xl:gap-x-10 gap-y-10 xl:gap-y-14 sm:pb-20">
              {workData.map((value, index) => (
                <motion.a
                  key={value.slug}
                  href={value.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="view"
                  className="group flex flex-col gap-4 xl:gap-6 sm:even:translate-y-20"
                  initial={{ opacity: 0, y: 70 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -80px 0px" }}
                  transition={{ duration: 1, delay: (index % 2) * 0.12, ease: EASE }}
                >
                  {/* Image */}
                  <div className="relative overflow-hidden rounded-3xl bg-white ring-1 ring-black/5 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.35)] transition-shadow duration-700 ease-expo group-hover:shadow-[0_36px_70px_-30px_rgba(254,67,0,0.45)]">
                    <Image
                      src={getImgPath(value.image)}
                      alt={value.title}
                      width={1900}
                      height={910}
                      sizes="(min-width: 640px) 50vw, 100vw"
                      className="w-full h-auto transition-transform duration-[1200ms] ease-expo group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/0 to-black/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <span className="no-print absolute left-5 bottom-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-ink translate-y-6 opacity-0 transition-all duration-500 ease-expo group-hover:translate-y-0 group-hover:opacity-100">
                      Visit live site
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                        <path d="M7 17L17 7M9 7h8v8" />
                      </svg>
                    </span>
                  </div>

                  {/* Caption */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <span className="text-sm font-medium text-primary tabular-nums pt-1.5">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h5 className="font-semibold text-ink transition-colors duration-300 group-hover:text-primary">
                          {value.title}
                        </h5>
                        <p className="mt-1">Client: {value.client}</p>
                      </div>
                    </div>
                    <span className="no-print shrink-0 w-11 h-11 rounded-full border border-ink/20 flex items-center justify-center text-ink transition-all duration-500 ease-expo group-hover:bg-primary group-hover:border-primary group-hover:text-white group-hover:-rotate-45">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                        <path d="M5 12h14m0 0l-6-6m6 6l-6 6" />
                      </svg>
                    </span>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LatestWork;
