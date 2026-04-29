"use client";

import dynamic from "next/dynamic";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Button } from "../components/Button";
import { LucideArrowRight, LucideArrowDown } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { translations } from "../lib/i18n";

const HeroNeuralNetwork = dynamic(() => import("../components/hero/HeroNeuralNetwork"), {
  ssr: false,
});

function AnimatedNumber({
  value,
  decimals = 0,
  suffix = "",
}: {
  value: number;
  decimals?: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-20% 0px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 1200;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [showDetails, setShowDetails] = useState(false);
  const { language } = useLanguage();
  const t = translations[language].hero;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const parallaxA = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const parallaxB = useTransform(scrollYProgress, [0, 1], [0, -55]);
  const parallaxC = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.9]);
  const contentScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);
  const networkScrollY = useTransform(scrollYProgress, [0, 1], [0, -65]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-gradient-to-b from-[#0f1729] via-[#1a1f3a] to-[#1e293b]"
    >
      <motion.div className="pointer-events-none absolute inset-0" style={{ y: parallaxA }}>
        <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.45),transparent)] blur-3xl" />
      </motion.div>
      <motion.div className="pointer-events-none absolute inset-0" style={{ y: parallaxB }}>
        <div className="absolute right-6 top-28 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.35),transparent)] blur-3xl" />
      </motion.div>
      <motion.div className="pointer-events-none absolute inset-0" style={{ y: parallaxC }}>
        <div className="absolute left-[42%] top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.22),transparent)] blur-3xl" />
        <div className="absolute bottom-32 left-1/3 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.25),transparent)] blur-3xl" />
      </motion.div>

      <motion.div className="pointer-events-none absolute inset-0 opacity-40" style={{ y: parallaxB }}>
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(125,211,252,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(125,211,252,0.07) 1px, transparent 1px)",
            backgroundSize: "54px 54px",
            maskImage: "radial-gradient(circle at 50% 45%, black, transparent 78%)",
          }}
        />
      </motion.div>

      <div className="relative z-20 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 px-6 py-12 md:grid-cols-2 md:gap-10 md:py-16 lg:py-18">

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          style={{ y: contentY, opacity: contentOpacity, scale: contentScale }}
          className="flex origin-top-left flex-col items-start text-left"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05, duration: 0.7 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-300/35 bg-cyan-500/10 px-3 py-1.5 text-xs font-semibold text-cyan-200 shadow-[0_8px_24px_rgba(8,145,178,0.2)]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_6px_rgba(34,211,238,0.8)]" />
            {t.badge}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.9, ease: "easeOut" }}
            className="mb-4 bg-gradient-to-r from-[#60a5fa] via-[#06b6d4] to-[#a78bfa] bg-clip-text text-3xl font-bold tracking-tight text-transparent lg:text-4xl xl:text-5xl"
          >
            {t.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.9, ease: "easeOut" }}
            className="mb-3 text-base font-semibold text-[#e0e7ff] md:text-lg"
          >
            {t.subheadline}
          </motion.p>

          <motion.ul
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.26, duration: 0.9, ease: "easeOut" }}
            className="mb-4 space-y-2 text-sm text-[#cbd5e1] md:text-base"
          >
            <li>• Catch release risks before production incidents.</li>
            <li>• Validate AI behavior under adversarial real-world scenarios.</li>
            <li>• Build repeatable quality gates that scale with product growth.</li>
          </motion.ul>

          <motion.button
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7, ease: "easeOut" }}
            type="button"
            onClick={() => setShowDetails((prev) => !prev)}
            className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300/90 transition-colors hover:text-cyan-200"
          >
            {showDetails ? "Hide Full Scope" : "See Full Scope"}
          </motion.button>

          {showDetails && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="mb-6 text-sm leading-relaxed text-[#94a3b8] md:text-base"
            >
              {t.description}
            </motion.p>
          )}

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.32, duration: 0.7 }}
            className="mb-6 flex flex-wrap gap-2"
          >
            <span className="rounded-full border border-[#334155] bg-gradient-to-r from-[#1e293b] to-[#0f172a] px-3 py-1 text-xs font-semibold text-[#60a5fa]">
              <AnimatedNumber value={8.5} decimals={1} suffix="+" /> {t.experience}
            </span>
            <span className="rounded-full border border-[#334155] bg-gradient-to-r from-[#1e293b] to-[#0f172a] px-3 py-1 text-xs font-semibold text-[#06b6d4]">
              <AnimatedNumber value={50} suffix="%" /> {t.testingEffort}
            </span>
            <span className="rounded-full border border-[#334155] bg-gradient-to-r from-[#1e293b] to-[#0f172a] px-3 py-1 text-xs font-semibold text-[#a78bfa]">
              <AnimatedNumber value={1000} suffix="+" /> {t.promptTests}
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <Button as="a" href="#contact" primary>
              {t.cta1} <LucideArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button as="a" href="#projects" secondary>
              {t.cta2} <LucideArrowDown className="ml-2 h-4 w-4" />
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 36, y: 14 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ delay: 0.3, duration: 1.1, ease: "easeOut" }}
          style={{ y: networkScrollY }}
          className="relative flex flex-col items-center justify-center"
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="w-full"
          >
            <div className="pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(ellipse_at_50%_50%,rgba(99,102,241,0.1),transparent_70%)]" />
            <div className="relative h-[320px] w-full overflow-hidden rounded-2xl border border-slate-700/30 bg-slate-900/20 backdrop-blur-sm md:h-[420px]">
              <HeroNeuralNetwork />
              <div className="pointer-events-none absolute inset-0 flex flex-col justify-around py-5 pl-3">
                {[
                  { label: "Data Ingestion", color: "text-cyan-300",    border: "border-cyan-500/40",    bg: "bg-cyan-500/10" },
                  { label: "Model Layer",    color: "text-indigo-300",  border: "border-indigo-500/40",  bg: "bg-indigo-500/10" },
                  { label: "API Layer",      color: "text-emerald-300", border: "border-emerald-500/40", bg: "bg-emerald-500/10" },
                  { label: "UI Layer",       color: "text-pink-300",    border: "border-pink-500/40",    bg: "bg-pink-500/10" },
                  { label: "Output",         color: "text-amber-300",   border: "border-amber-500/40",   bg: "bg-amber-500/10" },
                ].map((item, i) => (
                  <motion.span
                    key={item.label}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + i * 0.1, duration: 0.5 }}
                    className={`inline-flex w-fit items-center gap-1.5 rounded-full border ${item.border} ${item.bg} px-2 py-0.5 text-[10px] font-semibold backdrop-blur-md ${item.color}`}
                  >
                    <span className={`h-1 w-1 rounded-full ${item.color.replace("text-", "bg-")}`} />
                    {item.label}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
          <p className="mt-2 text-center text-[10px] font-medium tracking-wide text-slate-600">
            Live AI system architecture · Data flows in real-time
          </p>
        </motion.div>

      </div>
    </section>
  );
}
