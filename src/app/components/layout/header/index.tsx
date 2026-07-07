"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import Logo from "../logo";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 40);
  });

  const handleDownloadPDF = () => {
    window.print();
  };

  return (
    <motion.header
      className="navbar top-0 left-0 z-999 w-full absolute"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
    >
      <motion.div
        className="absolute inset-0 transition-all duration-500"
        animate={{
          backgroundColor: scrolled ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0)",
          backdropFilter: scrolled ? "blur(20px)" : "blur(0px)",
          boxShadow: scrolled ? "0 4px 24px rgba(0,0,0,0.08)" : "0 0px 0px rgba(0,0,0,0)",
        }}
        transition={{ duration: 0.4 }}
      />
      <div className="container relative z-10">
        <nav className="py-7">
          <div className="flex items-center gap-4 sm:gap-8">
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Logo />
            </motion.div>

            <motion.button
              onClick={handleDownloadPDF}
              className="relative overflow-hidden cursor-pointer w-fit py-2 sm:py-3 md:py-5 px-4 sm:px-5 md:px-7 border border-primary rounded-full group"
              whileHover={{
                scale: 1.06,
                y: -2,
                boxShadow: "0 10px 28px rgba(254,67,0,0.30)",
              }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <motion.span
                className="absolute inset-0 bg-primary"
                initial={{ x: "-100%" }}
                whileHover={{ x: "0%" }}
                transition={{ duration: 0.35 }}
              />
              <span className="relative z-10 text-xl font-medium text-black group-hover:text-white transition-colors duration-300">
                Download PDF Resume
              </span>
            </motion.button>
          </div>
        </nav>
      </div>
    </motion.header>
  );
};

export default Header;
