"use client";

import { motion } from "framer-motion";
import Logo from "../logo";

const links = [
  { href: "https://github.com/syedabdd", label: "GitHub" },
  { href: "mailto:abdullahsyed574@gmail.com", label: "Email" },
  { href: "https://wa.me/919570026142", label: "WhatsApp" },
];

const Footer = () => {
  return (
    <footer className="py-6 sm:py-14 flex items-center justify-center overflow-hidden">
      <div className="container">
        <motion.div
          className="flex flex-col gap-3 items-center text-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        >
          {/* Logo with animated glowing line */}
          <div className="relative flex items-center w-full">
            <motion.div
              className="flex-grow h-px bg-black glow-line"
              initial={{ scaleX: 0, originX: 1 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            />
            <motion.div
              className="mx-4"
              whileHover={{ scale: 1.12, rotate: 5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Logo />
            </motion.div>
            <motion.div
              className="flex-grow h-px bg-black glow-line"
              initial={{ scaleX: 0, originX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            />
          </div>

          {/* Name */}
          <motion.p
            className="text-secondary text-sm sm:text-base"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            © {new Date().getFullYear()}{" "}
            <motion.span
              className="text-primary font-medium"
              whileHover={{ scale: 1.08 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              Syed Abdullah
            </motion.span>
            . All Rights Reserved.
          </motion.p>

          {/* Role */}
          <motion.p
            className="text-secondary text-sm"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            Full Stack Developer • MERN Stack • Next.js Specialist
          </motion.p>

          {/* Links */}
          <div className="flex gap-4 mt-2 flex-wrap justify-center">
            {links.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                className="relative text-primary font-medium overflow-hidden group"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + i * 0.1 }}
                whileHover={{ scale: 1.08, y: -2 }}
              >
                {link.label}
                <motion.span
                  className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full"
                  transition={{ duration: 0.3 }}
                  style={{ display: "block" }}
                />
              </motion.a>
            ))}
          </div>

          {/* Animated tagline */}
          <motion.p
            className="text-secondary text-xs mt-1"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            Built with ❤️ using Next.js &amp; Framer Motion
          </motion.p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;