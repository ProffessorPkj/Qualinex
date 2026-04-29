"use client";

import { motion } from "framer-motion";
import { Button } from "../components/Button";
import MouseSpotlightLayer from "../components/MouseSpotlightLayer";
import { useLanguage } from "../contexts/LanguageContext";
import { translations } from "../lib/i18n";

const SERVICES = [
  {
    title: "Test Automation Framework Development",
    included: [
      "Playwright / Selenium automation setup",
      "UI + API test coverage",
      "Parallel execution & reporting",
      "CI/CD integration",
    ],
    for: "Ideal for startups & teams scaling fast",
    value: [
      "Faster releases",
      "Reduced regression time",
    ],
  },
  {
    title: "API & Microservices Testing",
    included: [
      "REST API automation",
      "Microservices validation",
      "Data integrity & contract testing",
      "Postman & REST Assured frameworks",
    ],
    for: "Built for modern backend systems",
    value: [
      "Catch backend issues early",
      "Improved reliability",
    ],
  },
  {
    title: "AI / LLM Testing & Validation",
    included: [
      "LLM prompt validation & benchmarking",
      "Hallucination detection & mitigation",
      "RAG workflow & retrieval testing",
      "GenAI output consistency assurance",
    ],
    for: "For AI-driven products & platforms",
    value: [
      "Reliable AI systems",
      "Production-ready models",
    ],
  },
  {
    title: "Performance & Load Testing",
    included: [
      "JMeter / BlazeMeter load scenarios",
      "Bottleneck identification",
      "Scalability assessment",
      "Real-world user behavior simulation",
    ],
    for: "Optimize before launch day",
    value: [
      "Better user experience",
      "Cost efficiency",
    ],
  },
  {
    title: "CI/CD Pipeline Automation",
    included: [
      "Jenkins / GitLab CI/CD setup",
      "Automated test execution & reporting",
      "Test infrastructure as code",
      "Continuous quality monitoring",
    ],
    for: "Ship with continuous confidence",
    value: [
      "Faster feedback",
      "Higher deployment frequency",
    ],
  },
];

export default function ServicesSection() {
  const { language } = useLanguage();
  const t = translations[language].services;

  return (
    <section id="services" className="w-full bg-gradient-to-b from-[#0f1729] via-[#1a1f3a] to-[#1e293b] py-12 md:py-14">
      <motion.p
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.7 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="mx-auto mb-3 max-w-6xl px-6 text-left"
      >
        <span className="inline-flex items-center rounded-full border border-sky-300/40 bg-sky-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-sky-200">
          {t.badge}
        </span>
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.7 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mx-auto mb-7 max-w-6xl px-6 text-left bg-gradient-to-r from-[#f8fafc] via-[#60a5fa] to-[#06b6d4] bg-clip-text text-4xl font-bold text-transparent md:text-5xl"
      >
        {t.heading}
      </motion.h2>
      <MouseSpotlightLayer className="mx-auto w-full max-w-6xl px-6">
        <div className="card-grid grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 0.65, delay: idx * 0.12, ease: "easeOut" }}
              whileHover={{ y: -8 }}
              className="h-full group"
            >
              <motion.div
                className="card-focus relative flex h-full flex-col rounded-xl border border-[#334155] bg-gradient-to-br from-[#1e293b] to-[#0f172a] p-6 shadow-lg transition-all duration-500 overflow-hidden"
                whileHover={{
                  boxShadow: "0 24px 60px rgba(37,99,235,0.32), inset 0 0 20px rgba(59,130,246,0.12)",
                  borderColor: "rgba(59,130,246,0.5)",
                }}
              >
                <motion.div
                  className="absolute inset-0 pointer-events-none"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 via-transparent to-transparent" />
                </motion.div>

                <div className="relative z-10">
                  <motion.div
                    className="mb-4 text-5xl font-black leading-none text-indigo-500/30 transition-colors duration-300"
                    whileHover={{ color: "rgba(129, 140, 248, 0.5)" }}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </motion.div>
                  <motion.h3
                    className="mb-3 text-xl font-semibold text-white transition-colors"
                    whileHover={{ color: "#60a5fa" }}
                  >
                    {service.title}
                  </motion.h3>
                  {t.serviceOutcomes && t.serviceOutcomes[idx] && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      whileHover={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      className="mb-4 rounded-lg border border-cyan-300/20 bg-cyan-400/8 px-3 py-2.5 text-sm font-medium text-cyan-200"
                    >
                      ⚡ {t.serviceOutcomes[idx].outcome}
                    </motion.div>
                  )}
                  {t.serviceOutcomes && t.serviceOutcomes[idx] && (
                    <div className="mb-4 inline-flex items-center rounded-full border border-slate-600/60 bg-slate-900/40 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                      Best for: {t.serviceOutcomes[idx].bestFor}
                    </div>
                  )}
                  <ul className="mb-4 space-y-2">
                    {service.included.map((item, i) => (
                      <motion.li
                        key={item}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: false, amount: 0.5 }}
                        transition={{ delay: idx * 0.12 + i * 0.05, duration: 0.4 }}
                        className="text-sm text-[#cbd5e1] transition-colors duration-300"
                        whileHover={{ color: "#e0e7ff" }}
                      >
                        <motion.span
                          className="text-cyan-400 inline-block"
                          whileHover={{ x: 4 }}
                          transition={{ duration: 0.2 }}
                        >
                          →
                        </motion.span>{" "}
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                  <div className="mb-3 text-sm italic text-[#a5b4fc]">
                    {service.for}
                  </div>
                  <ul className="mb-4 space-y-1">
                    {service.value.map((v) => (
                      <li key={v} className="text-sm font-semibold text-emerald-300">
                        ✓ {v}
                      </li>
                    ))}
                  </ul>
                  <Button
                    as="a"
                    href="#contact"
                    primary
                    className="mt-auto w-full bg-transparent text-cyan-400 shadow-none hover:bg-cyan-400/10 hover:text-cyan-300 group/btn"
                  >
                    <span className="inline-flex items-center gap-2">
                      {t.cta}
                      <motion.span
                        className="inline-block"
                        whileHover={{ x: 6 }}
                        transition={{ duration: 0.2, type: "spring", stiffness: 300 }}
                      >
                        →
                      </motion.span>
                    </span>
                  </Button>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </MouseSpotlightLayer>
    </section>
  );
}
