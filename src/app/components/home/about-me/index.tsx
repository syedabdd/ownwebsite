"use client";

import { getImgPath } from "@/utils/image";
import Image from "next/image";
import { motion } from "framer-motion";

const fadeUp = {
  hidden:  { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.23, 1, 0.32, 1] as const },
  }),
};

const stats = [
  { count: "1+",  label: "Years of experience" },
  { count: "10+", label: "Projects Completed"  },
  { count: "5+",  label: "Technologies Mastered" },
];

const AboutMe = () => {
  return (
    <section id="about">
      <div className="relative bg-softGray py-10 md:py-32 overflow-hidden">

        {/* Animated BG vector */}
        <motion.div
          className="absolute top-0 w-full px-9"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <Image
            src={getImgPath("/images/home/about-me/resume-bg-img.svg")}
            alt="resume-bg-img"
            width={1200}
            height={348}
            className="w-full"
          />
        </motion.div>

        {/* Decorative floating shapes */}
        <motion.div
          className="absolute bottom-10 right-10 w-24 h-24 border-2 border-primary/20 rounded-full pointer-events-none"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute top-20 right-1/4 w-3 h-3 bg-primary/40 rounded-full pointer-events-none"
          animate={{ y: [0, -20, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 3, repeat: Infinity }}
        />

        <div className="relative z-10">
          <div className="container">
            {/* Header */}
            <motion.div
              className="flex items-center justify-between gap-2 border-b border-black pb-7"
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2>About Me</h2>
              <motion.p
                className="text-xl text-primary"
                animate={{ opacity: [1, 0.4, 1] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              >
                ( 01 )
              </motion.p>
            </motion.div>

            <div className="pt-10 xl:pt-16 flex gap-10 items-center justify-between">
              {/* Image */}
              <motion.div
                className="w-[303px] h-[440px] hidden lg:flex"
                initial={{ opacity: 0, x: -80, rotate: -6 }}
                whileInView={{ opacity: 1, x: 0, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
                whileHover={{ scale: 1.04, rotate: 2, y: -8 }}
              >
                <Image
                  src={getImgPath("/images/home/about-me/about-banner-img.svg")}
                  alt="about-banner"
                  width={303}
                  height={440}
                  className="w-full h-full drop-shadow-lg"
                />
              </motion.div>

              {/* Text content */}
              <div className="w-full lg:max-w-2xl flex-1">
                <motion.p
                  custom={0} variants={fadeUp}
                  initial="hidden" whileInView="visible"
                  viewport={{ once: true }}
                >
                  I&apos;m a passionate Full Stack Developer with a strong foundation in the MERN
                  stack, specializing in building scalable, high-performance web applications.
                  I focus on creating modern, responsive, and user-friendly interfaces using
                  React.js, Next.js, and Tailwind CSS.
                </motion.p>

                {/* Stats */}
                <div className="grid grid-cols-3 py-10 xl:py-16 gap-5 border-b border-mistGray">
                  {stats.map((item, i) => (
                    <motion.div
                      key={i}
                      custom={i + 1} variants={fadeUp}
                      initial="hidden" whileInView="visible"
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.12, y: -6 }}
                      className="cursor-default"
                    >
                      <motion.h3
                        className="gradient-text"
                        animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                        transition={{ duration: 4, repeat: Infinity, delay: i * 0.5 }}
                      >
                        {item.count}
                      </motion.h3>
                      <p className="text-base md:text-lg text-black">{item.label}</p>
                    </motion.div>
                  ))}
                </div>

                {/* Languages */}
                <motion.div
                  className="pt-8 xl:pt-14 flex flex-col sm:flex-row items-center gap-4"
                  custom={4} variants={fadeUp}
                  initial="hidden" whileInView="visible"
                  viewport={{ once: true }}
                >
                  <div className="flex items-center gap-3.5">
                    <motion.div
                      whileHover={{ rotate: 20 }}
                      transition={{ type: "spring", stiffness: 400 }}
                    >
                      <Image
                        src={getImgPath("/images/icon/lang-icon.svg")}
                        alt="lang-icon"
                        width={30}
                        height={30}
                      />
                    </motion.div>
                    <p className="text-base xl:text-xl text-black">Language</p>
                  </div>
                  <div className="flex flex-wrap justify-center items-center gap-2.5">
                    {["English", "Hindi"].map((lang, i) => (
                      <motion.p
                        key={lang}
                        className="bg-white py-2 md:py-3.5 px-4 md:px-5 w-fit rounded-full text-base xl:text-xl shadow-sm"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 + i * 0.15, type: "spring", stiffness: 200 }}
                        whileHover={{
                          scale: 1.1,
                          backgroundColor: "#FE4300",
                          color: "#fff",
                          boxShadow: "0 8px 24px rgba(254,67,0,0.3)",
                        }}
                      >
                        {lang}
                      </motion.p>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;