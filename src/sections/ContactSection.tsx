"use client";

import { motion } from "framer-motion";
import { ContactForm } from "../components/ContactForm";
import { useLanguage } from "../contexts/LanguageContext";
import { translations } from "../lib/i18n";

export default function ContactSection() {
  const { language } = useLanguage();
  const t = translations[language].contact;
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";
  const defaultWhatsAppText =
    process.env.NEXT_PUBLIC_WHATSAPP_DEFAULT_TEXT ||
    "Hi Pankaj, I would like to discuss QA automation and AI testing for my project.";
  const whatsappHref = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(defaultWhatsAppText)}`
    : null;

  return (
    <section id="contact" className="w-full bg-gradient-to-b from-[#0f1729] via-[#1a1f3a] to-[#1e293b] py-16 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mx-auto grid w-full max-w-6xl items-start gap-12 px-6 md:grid-cols-2"
      >
        <div className="text-left">
          <p className="mb-3">
            <span className="inline-flex items-center rounded-full border border-amber-300/40 bg-amber-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-amber-200">
              {t.badge}
            </span>
          </p>
          <h2 className="mb-4 bg-gradient-to-r from-[#60a5fa] to-[#06b6d4] bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
            {t.heading}
          </h2>
          <p className="mb-8 text-lg leading-relaxed text-[#cbd5e1]">
            {t.description}
          </p>
          <p className="mb-6 rounded-lg border border-cyan-300/35 bg-cyan-500/10 px-4 py-3 text-sm font-medium text-cyan-100 shadow-[0_10px_30px_rgba(8,145,178,0.24)]">
            {t.highlight}
          </p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5 }}
            className="card-focus rounded-xl border border-[#334155] bg-gradient-to-br from-[#1e293b] to-[#0f172a] p-6 shadow-lg"
          >
            <div className="flex flex-col gap-3 text-sm">
              <span className="text-[#cbd5e1]">
                📧 {t.email}: <a href="mailto:pankajtrigunait43@gmail.com" className="text-[#60a5fa] underline hover:text-[#06b6d4] transition">pankajtrigunait43@gmail.com</a>
              </span>
              <span className="text-[#cbd5e1]">
                🔗 {t.linkedin}: <a href="https://linkedin.com/in/pankaj-trigunait-aa683b239" className="text-[#06b6d4] underline hover:text-[#60a5fa] transition" target="_blank" rel="noopener noreferrer">linkedin.com/in/pankaj-trigunait-aa683b239</a>
              </span>
              {whatsappHref && (
                <span className="text-[#cbd5e1]">
                  📱 {t.whatsapp}: <a href={whatsappHref} className="text-emerald-300 underline hover:text-emerald-200 transition" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
                </span>
              )}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <ContactForm />
        </motion.div>
      </motion.div>
    </section>
  );
}
