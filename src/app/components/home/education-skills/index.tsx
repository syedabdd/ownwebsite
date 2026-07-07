"use client";
import { getDataPath, getImgPath } from "@/utils/image";
import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const EducationSkills = () => {
  const [educationData, setEductionData] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(getDataPath("/data/page-data.json"));
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setEductionData(data?.educationData);
      } catch (error) {
        console.error("Error fetching services:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <section id="education">
      <div className="border-t border-softGray overflow-hidden">
        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <Image
              src={getImgPath("/images/home/education-skill/edu-skill-vector.svg")}
              alt="vector"
              width={260}
              height={170}
              className="no-print absolute top-0 left-0 transform -translate-y-1/2"
            />
          </motion.div>

          <div className="relative z-10 py-16 md:py-32">
            {/* Heading */}
            <motion.div
              className="flex items-center justify-between gap-2 border-b border-black pb-7 mb-9 xl:mb-16"
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2>Education &amp; Skills</h2>
              <motion.p
                className="text-xl text-orange-500"
                animate={{ opacity: [1, 0.4, 1] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              >
                ( 03 )
              </motion.p>
            </motion.div>

            <div className="flex flex-col lg:flex-row gap-10 xl:gap-20">
              {/* Education list */}
              <div className="w-full lg:max-w-md flex flex-col gap-0 xl:gap-8">
                {educationData?.education?.map((value: any, index: number) => (
                  <motion.div
                    key={index}
                    className="flex items-start gap-6 group"
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.15 }}
                    whileHover={{ x: 8 }}
                  >
                    <motion.div
                      className="no-print mt-2.5 w-3.5 h-3.5 rounded-full border border-black bg-white flex items-center justify-center flex-shrink-0"
                      whileHover={{ borderColor: "#FE4300", scale: 1.3 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-black group-hover:bg-primary transition-colors duration-300" />
                    </motion.div>
                    <div className="flex-1 flex flex-col gap-2">
                      <h5 className="group-hover:text-primary transition-colors duration-300">{value?.title}</h5>
                      <p className="font-normal">{value?.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Skills grid */}
              <div className="grid grid-cols-2 xs:grid-cols-3 gap-5 xl:gap-7 w-full">
                {educationData?.skills?.map((value: any, index: number) => (
                  <motion.div
                    key={index}
                    className="skill-card p-4 xl:p-6 border border-softGray rounded-lg flex flex-col gap-5 sm:gap-10 items-center justify-between bg-white"
                    initial={{ opacity: 0, y: 40, scale: 0.9 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{
                      duration: 0.55,
                      delay: index * 0.07,
                      type: "spring",
                      stiffness: 150,
                    }}
                    whileHover={{
                      y: -8,
                      scale: 1.05,
                      boxShadow: "0 20px 40px rgba(254,67,0,0.15), 0 5px 15px rgba(0,0,0,0.08)",
                    }}
                  >
                    <div className="flex flex-col items-center gap-5">
                      <motion.div
                        whileHover={{ rotate: [0, -10, 10, 0], scale: 1.15 }}
                        transition={{ duration: 0.5 }}
                      >
                        <Image
                          src={getImgPath(value?.icon)}
                          alt="icon"
                          width={70}
                          height={70}
                        />
                      </motion.div>
                      <p className="text-black font-normal text-center">{value?.name}</p>
                    </div>
                    {/* Rating dots */}
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <motion.svg
                          key={i}
                          width="9"
                          height="9"
                          viewBox="0 0 9 9"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          initial={{ scale: 0 }}
                          whileInView={{ scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.07 + i * 0.08, type: "spring", stiffness: 300 }}
                          whileHover={{ scale: 1.6 }}
                        >
                          <rect
                            width="9"
                            height="9"
                            rx="4.5"
                            fill={i < value?.rating ? "#FE4300" : "#C0D8E0"}
                          />
                        </motion.svg>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSkills;
