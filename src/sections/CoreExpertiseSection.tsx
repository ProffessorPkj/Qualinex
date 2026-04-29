"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  Bot,
  Gauge,
  GitBranch,
  FlaskConical,
  Layers,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { translations } from "../lib/i18n";

type ExpertiseItem = {
  category: string;
  icon: LucideIcon;
  iconColor: string;
  highlights: string[];
};

const EXPERTISE: ExpertiseItem[] = [
  {
    category: "Automation & Functional Testing",
    icon: FlaskConical,
    iconColor: "#60a5fa",
    highlights: [
      "Playwright, Selenium, Appium",
      "TestNG, Cucumber",
      "Scalable UI & API automation frameworks",
    ],
  },
  {
    category: "API & Microservices Testing",
    icon: Layers,
    iconColor: "#22d3ee",
    highlights: [
      "REST Assured, Postman",
      "Contract validation",
      "Microservices data integrity testing",
    ],
  },
  {
    category: "AI & GenAI Testing",
    icon: Bot,
    iconColor: "#a78bfa",
    highlights: [
      "Multi-agent AI testing MVP frameworks",
      "LLM validation & prompt engineering",
      "Bias and fairness evaluation",
      "Prompt injection and jailbreak prevention testing",
      "Hallucination detection",
      "AI output consistency & accuracy testing",
      "RAG-based AI workflow validation and web injection checks",
    ],
  },
  {
    category: "CI/CD & Cloud",
    icon: GitBranch,
    iconColor: "#34d399",
    highlights: [
      "Jenkins, GitLab CI/CD, Azure DevOps",
      "Docker & Kubernetes",
      "AWS-based test execution",
    ],
  },
  {
    category: "Performance & Observability",
    icon: Gauge,
    iconColor: "#f59e0b",
    highlights: [
      "JMeter, BlazeMeter",
      "Datadog, Prometheus",
    ],
  },
  {
    category: "Compliance & Quality",
    icon: ShieldCheck,
    iconColor: "#fb7185",
    highlights: [
      "Accessibility (WCAG)",
      "Banking compliance (AML, KYC)",
      "Defect lifecycle management (Jira)",
    ],
  },
];

export default function CoreExpertiseSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const scrollFrameRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const { language } = useLanguage();
  const t = translations[language].expertise;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start center", "end center"],
  });

  const bgShift = useTransform(scrollYProgress, [0, 1], [0, 120]);

  const handleTrackScroll = () => {
    const scroller = trackRef.current;
    if (!scroller) return;

    if (scrollFrameRef.current !== null) {
      cancelAnimationFrame(scrollFrameRef.current);
    }

    scrollFrameRef.current = requestAnimationFrame(() => {
      // Ensure edge positions always map to first/last card.
      if (scroller.scrollLeft <= 2) {
        setActiveIndex((current) => (current === 0 ? current : 0));
        return;
      }
      if (scroller.scrollLeft + scroller.clientWidth >= scroller.scrollWidth - 2) {
        const last = EXPERTISE.length - 1;
        setActiveIndex((current) => (current === last ? current : last));
        return;
      }

      const viewportCenter = scroller.scrollLeft + scroller.clientWidth / 2;

      let nextIndex = 0;
      let minDistance = Number.POSITIVE_INFINITY;

      cardRefs.current.forEach((card, idx) => {
        if (!card) return;
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const distance = Math.abs(cardCenter - viewportCenter);
        if (distance < minDistance) {
          minDistance = distance;
          nextIndex = idx;
        }
      });

      setActiveIndex((current) => (current === nextIndex ? current : nextIndex));
    });
  };

  useEffect(() => {
    handleTrackScroll();
    const onResize = () => handleTrackScroll();
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      if (scrollFrameRef.current !== null) {
        cancelAnimationFrame(scrollFrameRef.current);
      }
    };
  }, []);

  return (
    <section id="expertise" className="w-full bg-gradient-to-b from-[#1e293b] via-[#1a1f3a] to-[#0f1729] py-12 md:py-16">
      <motion.p
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.7 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="mx-auto mb-3 max-w-6xl px-6 text-left"
      >
        <span className="inline-flex items-center rounded-full border border-violet-300/40 bg-violet-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-violet-200">
          {t.badge}
        </span>
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.7 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mx-auto mb-4 max-w-6xl px-6 text-left bg-gradient-to-r from-[#f8fafc] via-[#a78bfa] to-[#60a5fa] bg-clip-text text-4xl font-bold text-transparent md:text-5xl"
      >
        {t.heading}
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.6 }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.05 }}
        className="mx-auto mb-8 max-w-6xl px-6 text-left text-base leading-relaxed text-[#cbd5e1] md:max-w-4xl"
      >
        {t.subheading}
      </motion.p>

      <div ref={sectionRef} className="mx-auto w-full max-w-6xl px-6">
        <div className="relative overflow-hidden rounded-[2rem] border border-violet-300/12 bg-[linear-gradient(140deg,rgba(109,40,217,0.08),rgba(15,23,42,0.96),rgba(30,41,59,0.98))] p-5 shadow-[0_14px_34px_rgba(15,23,42,0.24)] md:p-7">
          <motion.div
            className="absolute inset-0 opacity-12"
            style={{ x: bgShift }}
          >
            <div className="absolute -left-96 top-1/2 h-96 w-96 rounded-full bg-gradient-to-r from-violet-500 to-transparent blur-3xl" />
          </motion.div>

          <div className="relative z-10">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-300/80">Horizontal Scroll</p>
                <p className="mt-1 text-sm text-slate-400">Slide left to explore all capabilities</p>
              </div>
              <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2 py-1">
                <span className="text-xs font-semibold text-white">
                  {String(activeIndex + 1).padStart(2, "0")}
                </span>
                <span className="text-xs text-slate-500">/</span>
                <span className="text-xs text-slate-500">
                  {String(EXPERTISE.length).padStart(2, "0")}
                </span>
              </div>
            </div>

            <div ref={trackRef} onScroll={handleTrackScroll} className="overflow-x-auto scrollbar-hide scroll-smooth scroll-px-2">
              <div className="flex snap-x snap-mandatory gap-4 pb-2">
                {EXPERTISE.map((item, idx) => {
                  const Icon = item.icon;
                  const isActive = idx === activeIndex;

                  return (
                    <motion.div
                      key={item.category}
                      ref={(node) => {
                        cardRefs.current[idx] = node;
                      }}
                      whileHover={{ y: -2 }}
                      animate={{
                        y: isActive ? -4 : 0,
                        scale: isActive ? 1.01 : 0.985,
                        opacity: isActive ? 1 : 0.82,
                      }}
                      transition={{ type: "spring", stiffness: 150, damping: 24, mass: 0.9 }}
                      className={`relative flex-shrink-0 snap-center rounded-2xl border transition-all duration-500 w-[84vw] sm:w-80 ${
                        isActive
                          ? "border-violet-300/55 bg-[linear-gradient(135deg,rgba(167,139,250,0.22),rgba(15,23,42,0.95))] shadow-[0_18px_44px_rgba(15,23,42,0.3)]"
                          : "border-white/10 bg-white/5 hover:bg-white/8"
                      }`}
                    >
                      <div className="p-5 md:p-6">
                        <div className="mb-4 flex items-center gap-3">
                          <motion.div
                            animate={{
                              scale: isActive ? 1.08 : 1,
                              backgroundColor: isActive ? `${item.iconColor}33` : `${item.iconColor}1f`,
                            }}
                            transition={{ duration: 0.35, ease: "easeOut" }}
                            className="flex h-12 w-12 items-center justify-center rounded-xl"
                          >
                            <Icon size={24} style={{ color: item.iconColor }} />
                          </motion.div>
                          <motion.h3
                            animate={{
                              color: isActive ? "#ffffff" : "#cbd5e1",
                              fontSize: isActive ? "1.125rem" : "1rem",
                            }}
                            transition={{ duration: 0.35, ease: "easeOut" }}
                            className="font-semibold leading-tight"
                          >
                            {item.category}
                          </motion.h3>
                        </div>

                        {isActive && t.expertiseOutcomes && t.expertiseOutcomes[idx] && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            transition={{ duration: 0.35, ease: "easeOut" }}
                            className="mb-4 rounded-lg border border-violet-300/20 bg-violet-400/8 px-3 py-2 text-sm font-medium text-violet-200"
                          >
                            {t.expertiseOutcomes[idx].outcome}
                          </motion.div>
                        )}

                        <motion.ul
                          animate={{ opacity: isActive ? 1 : 0.72 }}
                          transition={{ duration: 0.35, ease: "easeOut" }}
                          className="space-y-2"
                        >
                          {item.highlights.map((h) => (
                            <li key={h} className="text-sm text-slate-300">
                              - {h}
                            </li>
                          ))}
                        </motion.ul>
                      </div>

                      {isActive && (
                        <motion.div
                          layoutId="active-border"
                          className="absolute inset-0 pointer-events-none rounded-2xl border-2 border-violet-300/45"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.3, ease: "easeOut" }}
                        />
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
