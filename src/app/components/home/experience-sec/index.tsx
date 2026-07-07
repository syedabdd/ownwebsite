"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    year: "Jun 2026 – Present",
    title: "Software Developer",
    company: "Disha Online Classes",
    type: "Fulltime",
    description:
      "Developing and maintaining scalable web applications and enhancing platform performance.",
  },
  {
    year: "Jul 2025 – May 2026",
    title: "Software Developer (Full Stack – MERN)",
    company: "Efficients Tech",
    type: "Fulltime",
    description:
      "Developing and maintaining scalable web applications using the MERN stack with TypeScript. Building responsive user interfaces with React.js, Next.js, and Tailwind CSS, integrating APIs, and optimizing performance.",
  },
  {
    year: "Jan 2025 – Jul 2025",
    title: "Inside Sales Executive",
    company: "UpGrad",
    type: "Fulltime",
    description:
      "Managed student inquiries, explained course offerings, and drove admissions. Maintained CRM records using LeadSquared and collaborated with teams to ensure a smooth enrollment process.",
  },
  {
    year: "May 2024 – Sep 2024",
    title: "React Developer Intern",
    company: "OneandO",
    type: "Internship",
    description:
      "Built and maintained responsive web applications using React.js. Developed reusable components, integrated backend APIs, and improved application performance.",
  },
];

const ExperienceSec = () => {
  return (
    <section id="experience">
      <div className="py-16 md:py-32 overflow-hidden">
        <div className="container mx-auto px-4">

          {/* Heading */}
          <motion.div
            className="flex items-center justify-between gap-2 border-b border-black pb-7 mb-9 md:mb-16"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2>Experience</h2>
            <motion.p
              className="text-xl text-primary"
              animate={{ opacity: [1, 0.4, 1] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            >
              ( 02 )
            </motion.p>
          </motion.div>

          {/* Timeline */}
          <div className="space-y-7 md:space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 md:gap-4 xl:gap-8 items-start relative group"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.1,
                  ease: [0.23, 1, 0.32, 1],
                }}
              >
                {/* Year + Title */}
                <motion.div
                  whileHover={{ x: 6 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <motion.h3
                    className={`font-bold mb-2 ${index === 0 ? "text-primary" : "text-black"}`}
                    whileHover={{ color: "#FE4300" }}
                    transition={{ duration: 0.2 }}
                  >
                    {exp.year}
                  </motion.h3>
                  <h4 className="text-lg font-normal">{exp.title}</h4>
                </motion.div>

                {/* Timeline dot + line */}
                <div className="relative">
                  {/* Vertical line */}
                  {index < experiences.length && (
                    <motion.div
                      className={`absolute left-0 top-3 w-px ${
                        index < experiences.length - 1 ? "h-40" : "h-30"
                      } bg-softGray`}
                      initial={{ scaleY: 0, originY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, delay: index * 0.1 + 0.2 }}
                    />
                  )}

                  {/* Dot */}
                  <motion.div
                    className={`no-print absolute left-0 top-0 transform -translate-x-1/2 ${index === 0 ? "pulse-dot" : ""}`}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1, type: "spring", stiffness: 300 }}
                  >
                    <div
                      className={`no-print w-3.5 h-3.5 rounded-full border bg-white flex items-center justify-center ${
                        index === 0 ? "border-primary" : "border-black"
                      }`}
                    >
                      {index === 0 && (
                        <motion.div
                          className="w-1.5 h-1.5 rounded-full bg-primary"
                          animate={{ scale: [1, 1.4, 1] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        />
                      )}
                    </div>
                  </motion.div>

                  <div className="pl-4 lg:pl-7">
                    <motion.div
                      className="flex items-center gap-2 mb-1"
                      whileHover={{ x: 4 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <span className="text-xl text-black font-normal">{exp.company}</span>
                    </motion.div>
                    <motion.span
                      className={`inline-block text-sm font-medium px-3 py-1 rounded-full ${
                        exp.type === "Internship"
                          ? "bg-orange-100 text-orange-600"
                          : "bg-green-100 text-green-700"
                      }`}
                      whileHover={{ scale: 1.08 }}
                    >
                      {exp.type}
                    </motion.span>
                  </div>
                </div>

                {/* Description */}
                <motion.div
                  className="pl-8 sm:pl-0"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
                >
                  <p className="leading-relaxed text-base group-hover:text-black transition-colors duration-300">
                    {exp.description}
                  </p>
                </motion.div>

                {/* Hover highlight line */}
                <motion.div
                  className="absolute -left-5 top-0 w-1 h-0 bg-primary rounded-full group-hover:h-full"
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSec;