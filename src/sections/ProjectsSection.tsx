"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useRef, useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { translations } from "../lib/i18n";

type Project = {
  title: string;
  tag?: string;
  problem: string;
  solution: string;
  result: string;
  stack: string[];
  metrics: string[];
};

const PROJECTS: Project[] = [
  {
    title: "Playwright Automation Framework",
    problem: "Manual regression cycles slowed releases and missed critical defects for a SaaS client.",
    solution: "Built a scalable UI & API automation framework with Playwright, integrated into CI/CD pipelines for parallel execution and robust reporting.",
    result: "Improved regression efficiency by 40% and increased test coverage, enabling faster, more confident releases.",
    stack: ["Playwright", "TypeScript", "Jest", "GitHub Actions"],
    metrics: ["40% faster regression", "Increased coverage", "Zero critical bugs post-release"],
  },
  {
    title: "Selenium to Playwright Migration",
    problem: "Legacy Selenium tests were slow, flaky, and costly to maintain for a fintech platform.",
    solution: "Migrated all tests to Playwright, refactored for reliability, and optimized execution speed and stability.",
    result: "Reduced maintenance effort by 60% and improved execution speed and stability, cutting production issues.",
    stack: ["Selenium", "Playwright", "JavaScript", "Azure DevOps"],
    metrics: ["60% less maintenance", "Faster execution", "Fewer production issues"],
  },
  {
    title: "AI Multi-Agent Testing System",
    tag: "MVP Product Highlight",
    problem: "The AI platform needed a production-ready framework to test agents on bias, prompt injection, hallucination risk, and jailbreak attempts across real user flows.",
    solution: "Implemented a multi-agent testing framework MVP using Python, RAG pipelines, prompt engineering, and web injection testing to simulate adversarial behavior and validate AI safety and accuracy end-to-end.",
    result: "Delivered a client-ready MVP that strengthened trust in AI releases, reduced unsafe model behavior, and created repeatable quality gates for agent deployments.",
    stack: ["Python", "RAG", "Prompt Engineering", "OpenAI API", "Web Injection Testing", "Agent Evaluation"],
    metrics: ["Bias and safety validation", "Hallucination and jailbreak prevention tests", "Client-ready MVP for AI quality assurance"],
  },
  {
    title: "AI Automated Booking System",
    tag: "Restaurant & Dental Clinic",
    problem: "Restaurant and dental clinic owners were losing bookings due to slow manual scheduling, missed calls, and no 24/7 availability.",
    solution: "Built an AI-powered automated booking system with natural language slot selection, real-time calendar sync, automated reminders, and a smart fallback for edge cases across restaurant and dental clinic contexts.",
    result: "Reduced no-shows by 35%, freed front-desk staff from repetitive scheduling, and enabled fully automated after-hours bookings.",
    stack: ["Next.js", "OpenAI API", "Twilio", "Google Calendar API", "PostgreSQL"],
    metrics: ["35% drop in no-shows", "24/7 automated bookings", "2 verticals: dining & dental"],
  },
  {
    title: "Cricket Academy App",
    tag: "Mobile Application",
    problem: "A cricket academy lacked a centralized platform for scheduling coaching sessions, tracking player progress, and communicating with parents and players.",
    solution: "Developed a cross-platform mobile app with session scheduling, attendance tracking, player performance dashboards, coach communication, and payment integration.",
    result: "Streamlined academy operations, improved player engagement, and reduced admin overhead by over 50%.",
    stack: ["React Native", "Node.js", "Firebase", "Stripe", "TypeScript"],
    metrics: ["50%+ admin time saved", "Real-time player stats", "iOS & Android"],
  },
  {
    title: "Legacy Platform Revamp",
    tag: "Full Stack Modernisation",
    problem: "An aging monolithic web platform built on outdated tech caused slow load times, poor UX, mounting maintenance costs, and blocked feature delivery.",
    solution: "Revamped the entire system with a modern tri-stack architecture: .NET 8 Web API for backend services, Next.js for the public-facing frontend, and Angular for the internal admin dashboard — all unified with a cohesive modern UI design system.",
    result: "Delivery velocity improved by 55%, page load times dropped by 70%, and the team shipped new features in days instead of weeks.",
    stack: [".NET 8", "Next.js", "Angular", "TypeScript", "SQL Server", "Azure"],
    metrics: ["70% faster load times", "55% quicker delivery", "Zero legacy debt"],
  },
];

const FLAGSHIP_TITLE = "AI Multi-Agent Testing System";

const FLAGSHIP_STEPS = [
  {
    id: "mvp",
    label: "01 Build",
    heading: "Multi-Agent AI Safety Testing MVP",
    eyebrow: "Flagship Build",
    description:
      "Production-ready framework for validating bias, prompt injection, hallucinations, and jailbreak resistance across LLM and RAG workflows.",
  },
  {
    id: "metrics",
    label: "02 Evidence",
    heading: "Metrics and validation layers appear one system at a time.",
    eyebrow: "Quality Signals",
    description:
      "Each scroll step isolates the proof: safety coverage, adversarial testing, and the operating layers behind the MVP.",
  },
  {
    id: "outcome",
    label: "03 Outcome",
    heading: "Client-ready outcome with trust and release confidence built in.",
    eyebrow: "Business Impact",
    description:
      "The final frame shifts from technical coverage to release readiness, so the value lands clearly before the user moves on.",
  },
] as const;

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [expandedProject, setExpandedProject] = useState<number | null>(null);
  const { language } = useLanguage();
  const t = translations[language].projects;
  const flagshipProject = PROJECTS.find((project) => project.title === FLAGSHIP_TITLE);
  const remainingProjects = PROJECTS.filter((project) => project.title !== FLAGSHIP_TITLE);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const nextStep = Math.max(
      0,
      Math.min(FLAGSHIP_STEPS.length - 1, Math.round(value * (FLAGSHIP_STEPS.length - 1)))
    );
    setActiveStep((currentStep) => (currentStep === nextStep ? currentStep : nextStep));
  });

  if (!flagshipProject) {
    return null;
  }

  return (
    <section id="projects" className="w-full bg-gradient-to-b from-[#1e293b] via-[#1a1f3a] to-[#0f1729] py-14 md:py-18">
      <motion.p
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.7 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="mx-auto mb-3 max-w-6xl px-6"
      >
        <span className="inline-flex items-center rounded-full border border-cyan-300/40 bg-cyan-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200">
          {t.badge}
        </span>
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.7 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mx-auto mb-4 max-w-6xl px-6 text-left bg-gradient-to-r from-[#f8fafc] via-[#60a5fa] to-[#38bdf8] bg-clip-text text-4xl font-bold text-transparent md:text-5xl"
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
      <div ref={sectionRef} className="mx-auto mb-4 h-auto w-full max-w-6xl px-6 md:mb-6 md:h-[108vh] lg:h-[114vh]">
        <div className="overflow-hidden rounded-[2rem] border border-cyan-400/18 bg-[linear-gradient(140deg,rgba(8,47,73,0.38),rgba(15,23,42,0.94),rgba(30,41,59,0.94))] shadow-[0_16px_42px_rgba(8,145,178,0.12)] md:sticky md:top-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(103,232,249,0.12),transparent_30%),linear-gradient(to_bottom,rgba(255,255,255,0.02),transparent_32%)]" />
          <div className="relative grid min-h-[50vh] gap-5 px-5 py-5 md:grid-cols-[0.82fr_1.18fr] md:px-7 md:py-5 lg:px-8">
            <div className="flex flex-col justify-between gap-6">
              <div>
                <span className="inline-flex items-center rounded-full border border-cyan-300/25 bg-cyan-400/8 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-cyan-200/90">
                  Scroll Story
                </span>
                <h3 className="mt-4 max-w-sm text-xl font-semibold tracking-tight text-white md:text-2xl">
                  One flagship proof, revealed step by step.
                </h3>
                <p className="mt-2 max-w-md text-sm leading-6 text-slate-300 md:text-[15px]">
                  MVP first, evidence second, outcome last.
                </p>
              </div>

              <div className="space-y-2.5">
                {FLAGSHIP_STEPS.map((step, index) => {
                  const isActive = index === activeStep;

                  return (
                    <div
                      key={step.id}
                      className={`rounded-2xl border px-3.5 py-3 transition-all duration-500 ${
                        isActive
                          ? "border-cyan-300/40 bg-cyan-400/10 shadow-[0_14px_34px_rgba(6,182,212,0.14)]"
                          : "border-white/8 bg-white/4"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-9 w-9 items-center justify-center rounded-full border text-xs font-semibold transition-colors duration-500 ${
                            isActive
                              ? "border-cyan-200/70 bg-cyan-300/18 text-cyan-100"
                              : "border-slate-700 bg-slate-900/70 text-slate-400"
                          }`}
                        >
                          0{index + 1}
                        </span>
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-cyan-200/80">{step.label}</p>
                          <p className={`mt-1 text-sm leading-5 transition-colors duration-500 ${isActive ? "text-white" : "text-slate-400"}`}>
                            {step.heading}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="relative flex min-h-[24rem] items-stretch">
              <AnimatePresence mode="wait">
                {activeStep === 0 && (
                  <motion.div
                    key="mvp"
                    initial={{ opacity: 0, y: 28, scale: 0.985 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -24, scale: 0.985 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="relative flex w-full flex-col justify-between rounded-[1.75rem] border border-white/10 bg-[linear-gradient(155deg,rgba(14,116,144,0.12),rgba(15,23,42,0.95),rgba(30,41,59,0.94))] p-5 shadow-[0_16px_36px_rgba(15,23,42,0.24)] md:p-6"
                  >
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200/80">{FLAGSHIP_STEPS[0].eyebrow}</p>
                      <h4 className="mt-3 max-w-xl bg-gradient-to-r from-cyan-100 via-sky-200 to-violet-200 bg-clip-text text-2xl font-bold text-transparent md:text-3xl">
                        {FLAGSHIP_STEPS[0].heading}
                      </h4>
                      <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 md:text-[15px]">
                        {flagshipProject.problem}
                      </p>
                    </div>

                    <div className="grid gap-3 lg:grid-cols-[1.15fr_0.85fr]">
                      <div className="rounded-2xl border border-cyan-300/20 bg-cyan-400/8 p-4">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-100/80">System Approach</p>
                        <p className="mt-2 text-sm leading-6 text-slate-200 md:text-[15px]">
                          {flagshipProject.solution}
                        </p>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-300">Core Stack</p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {flagshipProject.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full border border-slate-600/80 bg-slate-950/45 px-3 py-1 text-xs font-semibold text-cyan-100/90"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeStep === 1 && (
                  <motion.div
                    key="metrics"
                    initial={{ opacity: 0, y: 28, scale: 0.985 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -24, scale: 0.985 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="relative flex w-full flex-col justify-between rounded-[1.75rem] border border-white/10 bg-[linear-gradient(155deg,rgba(15,23,42,0.98),rgba(12,74,110,0.2),rgba(15,23,42,0.98))] p-5 shadow-[0_16px_36px_rgba(15,23,42,0.24)] md:p-6"
                  >
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200/80">{FLAGSHIP_STEPS[1].eyebrow}</p>
                      <h4 className="mt-3 max-w-xl text-2xl font-bold tracking-tight text-white md:text-3xl">
                        {FLAGSHIP_STEPS[1].heading}
                      </h4>
                      <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 md:text-[15px]">
                        {FLAGSHIP_STEPS[1].description}
                      </p>
                    </div>

                    <div className="grid gap-3 md:grid-cols-3">
                      {flagshipProject.metrics.map((metric, index) => (
                        <motion.div
                          key={metric}
                          initial={{ opacity: 0, y: 18 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.12 + index * 0.08, duration: 0.4, ease: "easeOut" }}
                          className="rounded-2xl border border-cyan-300/15 bg-white/5 p-4"
                        >
                          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-200/75">Proof 0{index + 1}</p>
                          <p className="mt-2 text-sm font-semibold leading-6 text-white md:text-[15px]">{metric}</p>
                        </motion.div>
                      ))}
                    </div>

                    <div className="grid gap-3 md:grid-cols-2">
                      {[
                        "Bias evaluation across real prompts",
                        "Prompt injection simulation",
                        "Hallucination risk coverage",
                        "Jailbreak resistance checks",
                      ].map((item, index) => (
                        <motion.div
                          key={item}
                          initial={{ opacity: 0, x: -16 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.22 + index * 0.06, duration: 0.38, ease: "easeOut" }}
                          className="rounded-2xl border border-white/8 bg-slate-950/35 px-4 py-2.5 text-sm text-slate-200"
                        >
                          {item}
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeStep === 2 && (
                  <motion.div
                    key="outcome"
                    initial={{ opacity: 0, y: 28, scale: 0.985 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -24, scale: 0.985 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="relative flex w-full flex-col justify-between rounded-[1.75rem] border border-violet-300/18 bg-[linear-gradient(155deg,rgba(46,16,101,0.14),rgba(15,23,42,0.94),rgba(12,74,110,0.14))] p-5 shadow-[0_16px_36px_rgba(15,23,42,0.24)] md:p-6"
                  >
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-200/80">{FLAGSHIP_STEPS[2].eyebrow}</p>
                      <h4 className="mt-3 max-w-xl text-2xl font-bold tracking-tight text-white md:text-3xl">
                        {FLAGSHIP_STEPS[2].heading}
                      </h4>
                    </div>

                    <div className="rounded-[1.5rem] border border-violet-300/20 bg-[linear-gradient(135deg,rgba(167,139,250,0.14),rgba(15,23,42,0.35))] p-5 md:p-6">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-violet-100/80">Release Result</p>
                      <p className="mt-3 text-base font-semibold leading-7 text-white md:text-xl md:leading-9">
                        {flagshipProject.result}
                      </p>
                    </div>

                    <div className="grid gap-3 md:grid-cols-[0.9fr_1.1fr]">
                      <div className="rounded-2xl border border-white/8 bg-white/5 p-4">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-300">Story Flow</p>
                        <p className="mt-2 text-sm leading-6 text-slate-200">
                          System, proof, then outcome.
                        </p>
                      </div>
                      <div className="rounded-2xl border border-cyan-300/15 bg-cyan-400/8 p-4">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-100/80">Operating outcome</p>
                        <div className="mt-2 space-y-2 text-sm text-slate-100">
                          <p>Repeatable AI quality gates before release.</p>
                          <p>Safer deployment posture across agent workflows.</p>
                          <p>Sharper client confidence in production readiness.</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
      <div className="card-grid mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 px-6 md:grid-cols-2 lg:grid-cols-3">
        {remainingProjects.map((project, idx) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.7, delay: idx * 0.1, ease: "easeOut" }}
            className="card-focus group flex h-full flex-col rounded-xl border border-[#334155] bg-[#111b2f]/92 p-5 shadow-[0_12px_28px_rgba(15,23,42,0.24)] transition-all duration-300 hover:border-[#475569] hover:shadow-[0_16px_34px_rgba(15,23,42,0.28)]"
          >
            <div className="mb-3 flex items-start justify-between gap-2">
              <h3 className="text-xl font-semibold text-white group-hover:text-[#60a5fa] transition-colors">
                {project.title}
              </h3>
              {project.tag && (
                <span className="shrink-0 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-cyan-300">
                  {project.tag}
                </span>
              )}
            </div>
            <p className="mb-3 text-sm leading-6 text-slate-300">
              <span className="font-semibold text-violet-200">{t.resultLabel}:</span> {project.result}
            </p>

            <button
              type="button"
              onClick={() => setExpandedProject((current) => (current === idx ? null : idx))}
              className="mb-3 inline-flex w-fit rounded-full border border-slate-600/80 bg-slate-900/50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-200 transition-colors hover:border-cyan-300/50 hover:text-cyan-200"
            >
              {expandedProject === idx ? "Hide Details" : "View Details"}
            </button>

            <AnimatePresence initial={false}>
              {expandedProject === idx && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="overflow-hidden"
                >
                  <div className="mb-2 text-sm text-[#cbd5e1]">
                    <span className="font-semibold text-[#60a5fa]">{t.problemLabel}:</span> {project.problem}
                  </div>
                  <div className="mb-2 text-sm text-[#cbd5e1]">
                    <span className="font-semibold text-[#06b6d4]">{t.solutionLabel}:</span> {project.solution}
                  </div>
                  <div className="mt-3 mb-3 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[#334155] bg-slate-900/65 px-3 py-1 text-xs font-semibold text-[#60a5fa]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <ul className="space-y-1">
                    {project.metrics.map((m) => (
                      <li key={m} className="text-xs text-[#cbd5e1]">
                        ✓ {m}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
