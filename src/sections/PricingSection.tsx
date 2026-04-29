"use client";

import { motion } from "framer-motion";
import { Button } from "../components/Button";
import { useLanguage } from "../contexts/LanguageContext";
import { translations } from "../lib/i18n";

const STEP_ICONS = ["\uD83D\uDCAC", "\uD83D\uDCCB", "\uD83D\uDE80", "\u2705"];

export default function PricingSection() {
  const { language } = useLanguage();
  const t = translations[language].process;
  const steps = t.steps;

  return (
    <section id="process" className="w-full bg-gradient-to-b from-[#1e293b] via-[#1a1f3a] to-[#0f1729] py-10 md:py-12">
      <motion.p
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.7 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="mx-auto mb-3 max-w-6xl px-6 text-left"
      >
        <span className="inline-flex items-center rounded-full border border-emerald-300/40 bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-emerald-200">
          {t.badge}
        </span>
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.7 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mx-auto mb-6 max-w-6xl px-6 text-left bg-gradient-to-r from-[#f8fafc] via-[#60a5fa] to-[#06b6d4] bg-clip-text text-4xl font-bold text-transparent md:text-5xl"
      >
        {t.heading}
      </motion.h2>
      <p className="mx-auto mb-8 max-w-6xl px-6 text-left text-lg leading-relaxed text-[#cbd5e1] md:max-w-3xl">
        {t.subheading}
      </p>
      <div className="card-grid mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 px-6 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <motion.div
            key={step.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.7, delay: index * 0.1, ease: "easeOut" }}
            className="card-focus group relative flex h-full flex-col rounded-xl border border-[#334155] bg-gradient-to-br from-[#1e293b] to-[#0f172a] p-6 shadow-lg transition-all duration-300 hover:border-[#334155] hover:shadow-[0_20px_50px_rgba(37,99,235,0.2)] hover:-translate-y-1"
          >
            <div className="absolute right-6 top-6 text-5xl font-black leading-none text-indigo-500/20">
              {String(index + 1).padStart(2, "0")}
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 + 0.1, duration: 0.4 }}
              className="mb-4 text-3xl"
            >
              {STEP_ICONS[index]}
            </motion.div>
            <h3 className="mb-3 text-xl font-semibold text-white group-hover:text-[#60a5fa] transition-colors">
              {step.title}
            </h3>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: index * 0.1 + 0.15, duration: 0.5 }}
              className="text-sm leading-relaxed text-[#cbd5e1]"
            >
              {step.description}
            </motion.div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.35 }}
        transition={{ duration: 0.8 }}
        className="card-focus mx-auto mt-12 max-w-5xl rounded-xl border border-[#334155] bg-gradient-to-r from-[#1e293b] via-[#102335] to-[#0f172a] p-8 shadow-lg hover:shadow-[0_20px_50px_rgba(37,99,235,0.2)]"
      >
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h3 className="mb-3 bg-gradient-to-r from-[#f8fafc] to-[#60a5fa] bg-clip-text text-2xl font-bold text-transparent">{t.ctaHeading}</h3>
            <p className="text-[#cbd5e1]">{t.ctaText}</p>
          </div>
          <div className="shrink-0">
            <Button as="a" href="#contact" primary>
              {t.ctaButton}
            </Button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
