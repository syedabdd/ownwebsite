"use client";
import { getDataPath, getImgPath } from "@/utils/image";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Contact = () => {
  const [contactData, setContactData] = useState<any>(null);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    number: "",
    email: "",
    message: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(getDataPath("/data/page-data.json"));
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setContactData(data?.contactLinks);
      } catch (error) {
        console.error("Error fetching contact data:", error);
      }
    };
    fetchData();
  }, []);

  const reset = () => {
    setFormData({ name: "", number: "", email: "", message: "" });
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    const { name, number, email, message } = formData;
    const whatsappMessage = `Hello 👋\n\nI got a new enquiry:\n\n👤 Name: ${name}\n📞 Phone: ${number}\n📧 Email: ${email}\n💬 Message: ${message}`;
    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappURL = `https://wa.me/919570026142?text=${encodedMessage}`;
    window.open(whatsappURL, "_blank");
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 4000);
  };

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const fields = [
    { id: "name", label: "Name *", type: "text", name: "name", value: formData.name },
    { id: "number", label: "Phone *", type: "tel",  name: "number", value: formData.number },
    { id: "email", label: "Email *", type: "email", name: "email", value: formData.email },
  ];

  return (
    <section className="no-print" id="contact">
      <div className="container">
        <div className="pt-16 md:pt-32 pb-20">

          {/* Heading */}
          <motion.div
            className="flex items-center justify-between gap-2 border-b border-black pb-7 mb-9 md:mb-16"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2>Contact Me</h2>
            <motion.p
              className="text-xl text-orange-500"
              animate={{ opacity: [1, 0.4, 1] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            >
              ( 05 )
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

            {/* FORM */}
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="flex flex-col gap-7 sm:gap-12">

                <div className="grid grid-cols-2 gap-8">
                  {fields.slice(0, 2).map((f, i) => (
                    <motion.div
                      key={f.id}
                      className="input-anim"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 + 0.2 }}
                    >
                      <label htmlFor={f.id} className="label">{f.label}</label>
                      <input
                        required
                        className="input"
                        id={f.id}
                        type={f.type}
                        name={f.name}
                        value={f.value}
                        onChange={handleChange}
                      />
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  className="input-anim"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                >
                  <label htmlFor="email" className="label">Email *</label>
                  <input
                    required
                    className="input"
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </motion.div>

                <motion.div
                  className="input-anim"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                >
                  <label htmlFor="message" className="label">Message *</label>
                  <textarea
                    required
                    className="input"
                    name="message"
                    id="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={3}
                  />
                </motion.div>

                {/* Success message */}
                <AnimatePresence>
                  {submitted && (
                    <motion.div
                      className="flex items-center gap-2"
                      initial={{ opacity: 0, y: -10, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.9 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <motion.div
                        animate={{ rotate: [0, 15, -10, 15, 0] }}
                        transition={{ duration: 0.5 }}
                      >
                        <Image
                          src={getImgPath("/images/icon/success-icon.svg")}
                          alt="success-icon"
                          width={30}
                          height={30}
                        />
                      </motion.div>
                      <p className="text-green-600">Redirecting to WhatsApp... 🚀</p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Submit button */}
                <motion.button
                  type="submit"
                  className="relative overflow-hidden cursor-pointer w-fit py-2 sm:py-3 md:py-5 px-4 sm:px-5 md:px-7 border border-primary rounded-full group hover:bg-primary transition-all"
                  whileHover={{ scale: 1.06, y: -3, boxShadow: "0 12px 30px rgba(254,67,0,0.35)" }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <motion.span
                    className="absolute inset-0 bg-white/20"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.5 }}
                  />
                  <span className="relative z-10 text-xl font-medium text-primary group-hover:text-white transition-colors duration-300">
                    Send via WhatsApp 💬
                  </span>
                </motion.button>
              </div>
            </motion.form>

            {/* RIGHT SIDE */}
            <motion.div
              className="flex flex-col sm:flex-row md:flex-col justify-between gap-5 md:gap-20 items-center md:items-end"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
            >
              {/* Social Links */}
              <div className="flex flex-wrap flex-row md:flex-col items-start md:items-end gap-4 md:gap-6">
                {contactData?.socialLinks?.map((value: any, index: any) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                  >
                    <Link
                      href={value?.link || "#!"}
                      target="_blank"
                      className="group text-base sm:text-lg font-normal text-secondary hover:text-primary relative overflow-hidden"
                    >
                      <motion.span
                        className="inline-block"
                        whileHover={{ y: -2 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        {value?.title}
                      </motion.span>
                      <motion.span
                        className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full"
                        transition={{ duration: 0.3 }}
                        style={{ display: "block" }}
                      />
                    </Link>
                  </motion.div>
                ))}
              </div>

              {/* Contact Info */}
              <div className="flex flex-wrap justify-center gap-5 lg:gap-11 items-end">
                {contactData?.contactInfo?.map((value: any, index: any) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 + 0.4 }}
                  >
                    <Link
                      href={value?.link || "#!"}
                      className="text-base lg:text-lg text-black font-normal border-b border-black pb-3 hover:text-primary hover:border-primary transition-all duration-300 relative group"
                    >
                      <motion.span
                        whileHover={{ y: -3 }}
                        className="inline-block"
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        {value?.label}
                      </motion.span>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;