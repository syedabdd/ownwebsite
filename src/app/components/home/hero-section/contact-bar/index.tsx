"use client";

import { getImgPath } from "@/utils/image";
import Image from "next/image";
import { motion } from "framer-motion";
import pageData from "../../../../../../public/data/page-data.json";
import { EASE } from "../../../ui/reveal";

const { contactItems, socialItems } = pageData.contactBar;

const ContactBar = () => {
  return (
    <section>
      <div className="border-t border-black/10 relative overflow-hidden">
        <div className="container">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6 md:py-7">
            {/* Contact Items */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-5 gap-y-2 lg:gap-11">
              {contactItems.map((value, index) => (
                <motion.a
                  key={value.type}
                  href={value.link}
                  className="flex items-center gap-2 lg:gap-3 group"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.1 * index, ease: EASE }}
                >
                  <Image
                    src={getImgPath(value.icon)}
                    alt={value.type}
                    width={24}
                    height={24}
                    className="min-w-[24px] min-h-[24px] transition-transform duration-500 ease-expo group-hover:-rotate-12 group-hover:scale-110"
                  />
                  <span className="link-underline text-sm md:text-base xl:text-xl text-ink group-hover:text-primary transition-colors duration-300">
                    {value.label}
                  </span>
                </motion.a>
              ))}
            </div>

            {/* Social Items */}
            <div className="no-print flex items-center justify-center md:justify-end gap-3">
              {socialItems.map((value, index) => (
                <motion.a
                  key={value.platform}
                  href={value.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={value.platform}
                  className="w-11 h-11 rounded-full border border-black/10 flex items-center justify-center transition-all duration-500 ease-expo hover:-translate-y-1 hover:border-primary hover:shadow-[0_10px_24px_-10px_rgba(254,67,0,0.6)]"
                  initial={{ opacity: 0, scale: 0.6 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.2 + index * 0.1, ease: EASE }}
                >
                  <Image src={getImgPath(value.icon)} alt="" width={24} height={24} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactBar;
