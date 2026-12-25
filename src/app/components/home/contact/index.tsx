"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import pageData from "../../../../../public/data/page-data.json";
import SectionHeading from "../../ui/section-heading";
import { CharReveal, EASE, Reveal } from "../../ui/reveal";
import { EMAIL } from "../../ui/command-palette";
import Magnetic from "../../ui/magnetic";

const { socialLinks, contactInfo } = pageData.contactLinks;

const Contact = () => {
  const [submitted, setSubmitted] = useState(false); 
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const [formData, setFormData] = useState({
    name: "",
    number: "",
    email: "",
    message: "",
  });

  const reset = () => {
    setFormData({ name: "", number: "", email: "", message: "" });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const topFields = [
    { id: "name", label: "Name *", type: "text", name: "name", value: formData.name, autoComplete: "name" },
    { id: "number", label: "Phone *", type: "tel", name: "number", value: formData.number, autoComplete: "tel" },
  ];

  return (
    <section className="no-print relative overflow-hidden" id="contact">
      {/* Glow */}
      <div
        className="absolute -bottom-60 left-1/2 -translate-x-1/2 w-[1100px] h-[700px] rounded-full blur-3xl pointer-events-none animate-blob"
        style={{ background: "radial-gradient(circle, rgba(254,67,0,0.3) 0%, transparent 62%)" }}
        aria-hidden
      />

      <div className="container relative z-10">
        <div className="pt-16 md:pt-28 pb-16 md:pb-24">
          <SectionHeading title="Contact Me" index="05" eyebrow="Say hello" className="mb-8 md:mb-10" />

          {/* Giant call to action */}
          <p className="uppercase font-semibold leading-[0.88] tracking-[-0.04em] text-[clamp(2.8rem,11.5vw,10rem)] text-text mb-12 md:mb-20">
            <span className="block">
              <CharReveal text="Let's build" stagger={0.035} />
            </span>
            <span className="block text-primary">
              <CharReveal text="together." stagger={0.035} delay={0.25} />
            </span>
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20">
            {/* LEFT: pitch + direct links */}
            <div className="flex flex-col justify-between gap-12">
              <Reveal>
                <p className="text-xl md:text-2xl max-w-md text-text/70 leading-snug">
                  Have a project in mind? Tell me a little about what you need. Your message opens in WhatsApp, so I can reply quickly.
                </p>
              </Reveal>

              <div className="flex flex-col gap-8">
                <div className="flex flex-col items-start gap-4">
                  <Reveal y={18}>
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="group flex flex-wrap items-center gap-3 text-left text-xl md:text-3xl font-medium text-white hover:text-primary transition-colors duration-300"
                    >
                      <span className="link-underline break-all">{EMAIL}</span>
                      <span className="relative h-8 min-w-[76px] overflow-hidden rounded-full border border-white/20 text-xs uppercase tracking-widest text-secondary">
                        <AnimatePresence mode="wait" initial={false}>
                          <motion.span
                            key={copied ? "copied" : "copy"}
                            className={`absolute inset-0 flex items-center justify-center ${copied ? "bg-primary text-white" : ""}`}
                            initial={{ y: "100%" }}
                            animate={{ y: 0 }}
                            exit={{ y: "-100%" }}
                            transition={{ duration: 0.3, ease: EASE }}
                          >
                            {copied ? "Copied" : "Copy"}
                          </motion.span>
                        </AnimatePresence>
                      </span>
                    </button>
                  </Reveal>
                  {contactInfo
                    .filter((v) => v.type !== "email")
                    .map((value, index) => (
                      <Reveal key={value.type} delay={0.1 * (index + 1)} y={18}>
                        <a
                          href={value.link}
                          className="link-underline text-xl md:text-3xl font-medium text-white hover:text-primary transition-colors duration-300"
                        >
                          {value.label}
                        </a>
                      </Reveal>
                    ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((value, index) => (
                    <Reveal key={value.title} delay={0.2 + index * 0.08} y={18}>
                      <a href={value.href} target="_blank" rel="noopener noreferrer" className="btn btn-outline py-3 px-5 text-sm">
                        {value.title}
                        <svg className="btn-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                          <path d="M7 17L17 7M9 7h8v8" />
                        </svg>
                      </a>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT: form */}
            <Reveal delay={0.15}>
              <form
                onSubmit={handleSubmit}
                className="spin-border rounded-[2rem] bg-surface/80 backdrop-blur-sm p-6 sm:p-9 md:p-11"
              >
                <div className="flex flex-col gap-8 sm:gap-10">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    {topFields.map((f) => (
                      <div key={f.id} className="input-anim">
                        <label htmlFor={f.id} className="label">{f.label}</label>
                        <input
                          required
                          className="input"
                          id={f.id}
                          type={f.type}
                          name={f.name}
                          value={f.value}
                          autoComplete={f.autoComplete}
                          onChange={handleChange}
                        />
                      </div>
                    ))}
                  </div>

                  <div className="input-anim">
                    <label htmlFor="email" className="label">Email *</label>
                    <input
                      required
                      className="input"
                      id="email"
                      type="email"
                      name="email"
                      value={formData.email}
                      autoComplete="email"
                      onChange={handleChange}
                    />
                  </div>

                  <div className="input-anim">
                    <label htmlFor="message" className="label">Message *</label>
                    <textarea
                      required
                      className="input resize-none block"
                      name="message"
                      id="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-5">
                    <Magnetic>
                      <button type="submit" className="btn btn-primary py-4 md:py-5 px-7 md:px-9 text-base md:text-lg">
                        Send via WhatsApp
                        <svg className="btn-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                          <path d="M7 17L17 7M9 7h8v8" />
                        </svg>
                      </button>
                    </Magnetic>

                    {/* Success message */}
                    <AnimatePresence>
                      {submitted && (
                        <motion.p
                          className="text-green-400 flex items-center gap-2"
                          initial={{ opacity: 0, x: -12 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -12 }}
                          transition={{ duration: 0.5, ease: EASE }}
                          role="status"
                        >
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                            <path d="M5 13l4 4L19 7" />
                          </svg>
                          Opening WhatsApp…
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
