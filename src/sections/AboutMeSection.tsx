"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { BrainCircuit, ShieldCheck, Workflow, ArrowUpRight } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { translations } from "../lib/i18n";

const PILLAR_ICONS = [ShieldCheck, Workflow, BrainCircuit];
const PILLAR_COLORS = ["#60a5fa", "#22d3ee", "#a78bfa"];
const RESULT_VALUES = ["8.5+", "50%", "1000+"];

export default function AboutMeSection() {
  const [showBackground, setShowBackground] = useState(false);
  const { language } = useLanguage();
  const t = translations[language].about;

  return (
    <section
      id="about"
      className="relative w-full overflow-hidden bg-[radial-gradient(circle_at_14%_16%,rgba(56,189,248,0.16),transparent_36%),radial-gradient(circle_at_84%_82%,rgba(167,139,250,0.18),transparent_40%),linear-gradient(180deg,#0a1222_0%,#0d1a30_52%,#10203a_100%)] py-16 md:py-20"
    >
      <div className="pointer-events-none absolute inset-0 z-0 opacity-[0.07] [background-image:linear-gradient(rgba(148,163,184,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.3)_1px,transparent_1px)] [background-size:46px_46px]" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.35 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]"
        >
          <div className="rounded-3xl border border-[#334155]/70 bg-[#0b1426]/80 p-8 shadow-[0_30px_90px_rgba(2,8,23,0.58)] backdrop-blur md:p-10">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-[#22d3ee]">{t.badge}</p>
            <h2 className="mb-6 text-4xl font-bold leading-tight text-white md:text-5xl">
              {t.heading1}
              <span className="bg-gradient-to-r from-[#7dd3fc] via-[#67e8f9] to-[#c4b5fd] bg-clip-text text-transparent"> {t.heading2}</span>
            </h2>
            <p className="mb-4 text-base leading-relaxed text-[#dbeafe]">
              Senior QA Automation + AI Testing partner helping teams release faster with lower business risk.
            </p>
            <button
              type="button"
              onClick={() => setShowBackground((prev) => !prev)}
              className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300/90 transition-colors hover:text-cyan-200"
            >
              {showBackground ? "Hide Full Background" : "Read Full Background"}
            </button>

            {showBackground && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="mb-8 space-y-4"
              >
                <p className="text-base leading-relaxed text-[#dbeafe]">{t.p1}</p>
                <p className="text-base leading-relaxed text-[#cbd5e1]">{t.p2}</p>
              </motion.div>
            )}
            <div className="rounded-2xl border border-[#38bdf8]/35 bg-gradient-to-r from-[#0f172a] to-[#111827] p-5">
              <p className="text-sm uppercase tracking-[0.22em] text-[#38bdf8]">{t.principleLabel}</p>
              <p className="mt-3 text-lg font-medium leading-relaxed text-white">{t.principleText}</p>
            </div>
          </div>

          <div className="space-y-4">
            {t.pillars.map((pillar, index) => {
              const Icon = PILLAR_ICONS[index];
              const color = PILLAR_COLORS[index];
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, amount: 0.4 }}
                  transition={{ duration: 0.55, delay: index * 0.1, ease: "easeOut" }}
                  className="group rounded-2xl border border-[#334155] bg-gradient-to-br from-[#101a2d]/92 to-[#0f172a]/92 p-5 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-[#60a5fa]/60 hover:shadow-[0_18px_48px_rgba(37,99,235,0.25)]"
                >
                  <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl" style={{ backgroundColor: `${color}24` }}>
                      <Icon size={20} style={{ color }} />
                    </div>
                    <h3 className="text-lg font-semibold text-white">{pillar.title}</h3>
                    <ArrowUpRight size={16} className="ml-auto text-[#64748b] transition-colors group-hover:text-[#93c5fd]" />
                  </div>
                  <p className="text-sm leading-relaxed text-[#cbd5e1]">{pillar.detail}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.45 }}
          transition={{ duration: 0.75, ease: "easeOut", delay: 0.2 }}
          className="mt-8 grid gap-4 sm:grid-cols-3"
        >
          {RESULT_VALUES.map((val, i) => (
            <div key={i} className="rounded-xl border border-[#334155]/75 bg-[#0f172a]/80 px-5 py-4 text-center">
              <p className="text-3xl font-bold text-[#67e8f9]">{val}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[#94a3b8]">{t.metrics[i]}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
