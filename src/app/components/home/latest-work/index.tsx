"use client";

import { getDataPath, getImgPath } from "@/utils/image";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const LatestWork = () => {
  const [workData, setWorkData] = useState<any>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(getDataPath("/data/work-data.json"));
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setWorkData(data?.workData || []);
      } catch (error) {
        console.error("Error fetching services:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <section id="work">
      <div className="bg-softGray overflow-hidden">
        <div className="container">
          <div className="py-16 xl:py-32">

            {/* Heading */}
            <motion.div
              className="flex items-center justify-between gap-2 border-b border-black pb-7 mb-9 md:mb-16"
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2>Latest Works</h2>
              <motion.p
                className="text-xl text-orange-500"
                animate={{ opacity: [1, 0.4, 1] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              >
                ({workData.length})
              </motion.p>
            </motion.div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-6 xl:gap-y-12">
              {workData.map((value: any, index: number) => (
                <motion.div
                  key={index}
                  className="work-card group flex flex-col gap-3 xl:gap-6"
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.65,
                    delay: (index % 2) * 0.15,
                    ease: [0.23, 1, 0.32, 1],
                  }}
                >
                  {/* Image container */}
                  <motion.div
                    className="relative overflow-hidden rounded-lg"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.4 }}
                  >
                    <motion.div className="work-card-img">
                      <Image
                        src={getImgPath(value?.image)}
                        alt={value?.title}
                        width={570}
                        height={414}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    </motion.div>

                    {/* Overlay */}
                    <Link
                      href={value?.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute inset-0 flex items-center justify-center bg-primary/15 backdrop-blur-xs opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition duration-300"
                    >
                      <motion.div
                        whileHover={{ scale: 1.2, rotate: 45 }}
                        whileTap={{ scale: 0.9 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <svg width="65" height="64" viewBox="0 0 65 64" fill="none">
                          <rect x="0.333374" width="64" height="64" rx="32" fill="#FE4300" />
                          <path
                            d="M25.6667 25.3333H39M39 25.3333V38.6666M39 25.3333L25.6667 38.6666"
                            stroke="#FFF"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </motion.div>
                    </Link>

                    {/* Shimmer on hover */}
                    <motion.div
                      className="absolute inset-0 pointer-events-none"
                      initial={{ x: "-100%", opacity: 0 }}
                      whileHover={{ x: "100%", opacity: 1 }}
                      transition={{ duration: 0.6 }}
                      style={{
                        background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)",
                      }}
                    />
                  </motion.div>

                  {/* Card content */}
                  <motion.div
                    className="flex flex-col gap-0 xl:gap-2"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: (index % 2) * 0.15 + 0.3 }}
                  >
                    <div className="flex items-center justify-between">
                      <Link href={value?.liveUrl} target="_blank" rel="noopener noreferrer">
                        <motion.h5
                          className="hover:text-primary transition duration-300"
                          whileHover={{ x: 5 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          {value?.title}
                        </motion.h5>
                      </Link>

                      <motion.div
                        whileHover={{ rotate: -45, scale: 1.2 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <Image
                          src={getImgPath("/images/icon/right-arrow-icon.svg")}
                          alt="right-arrow-icon"
                          width={30}
                          height={30}
                        />
                      </motion.div>
                    </div>

                    <p>Client: {value?.client}</p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LatestWork;