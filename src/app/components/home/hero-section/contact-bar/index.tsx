"use client";

import { getDataPath, getImgPath } from "@/utils/image";
import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const ContactBar = () => {
  const [contactBarData, setContactBarData] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(getDataPath("/data/page-data.json"));
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setContactBarData(data?.contactBar);
      } catch (error) {
        console.error("Error fetching contact bar:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <section>
      <motion.div
        className="border-t border-softGray relative overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
      >
        {/* Shimmer background sweep */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{ x: ["-100%", "200%"] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", repeatDelay: 3 }}
          style={{
            background: "linear-gradient(90deg, transparent, rgba(254,67,0,0.05), transparent)",
            width: "60%",
          }}
        />

        <div className="container">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6 md:py-7">

            {/* Contact Items */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-1.5 md:gap-5 lg:gap-11">
              {contactBarData?.contactItems?.map((value: any, index: number) => (
                <motion.a
                  key={index}
                  href={value?.link}
                  className="flex items-center gap-2 lg:gap-4 text-sm md:text-base cursor-pointer group"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  whileHover={{ x: 4, scale: 1.03 }}
                >
                  <motion.div
                    whileHover={{ rotate: 12, scale: 1.2 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Image
                      src={getImgPath(value?.icon)}
                      alt={value?.type}
                      width={24}
                      height={24}
                      className="min-w-[24px] min-h-[24px]"
                    />
                  </motion.div>
                  <h6 className="text-sm md:text-base xl:text-xl group-hover:text-primary transition-colors duration-200">
                    {value?.label}
                  </h6>
                </motion.a>
              ))}
            </div>

            {/* Social Items */}
            <div className="flex items-center justify-center md:justify-end gap-4 md:gap-2.5">
              {contactBarData?.socialItems?.map((value: any, index: number) => (
                <motion.a
                  key={index}
                  href={value?.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 + index * 0.1, type: "spring", stiffness: 250 }}
                  whileHover={{ scale: 1.25, rotate: 8, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Image
                    src={getImgPath(value?.icon)}
                    alt={value?.platform}
                    width={30}
                    height={30}
                    className="transition cursor-pointer"
                  />
                </motion.a>
              ))}
            </div>

          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default ContactBar;