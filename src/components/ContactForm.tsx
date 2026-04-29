"use client";
import { useState } from "react";
import { Button } from "./Button";
import { useLanguage } from "../contexts/LanguageContext";
import { translations } from "../lib/i18n";

export function ContactForm() {
  const { language } = useLanguage();
  const t = translations[language].contact;
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    timeline: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setResponse(null);
    setIsError(false);
    try {
      const res = await fetch("/api/lead-agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setIsError(true);
        setResponse(data.error || "Sorry, there was a problem. Please try again later.");
      } else {
        setResponse(data.message || "Thank you! We'll be in touch soon.");
        setForm({ name: "", email: "", company: "", service: "", timeline: "", message: "" });
      }
    } catch {
      setIsError(true);
      setResponse("Sorry, there was a problem. Please try again later.");
    }
    setLoading(false);
  }

  return (
    <form
      className="mx-auto flex w-full flex-col gap-4 rounded-2xl border border-cyan-300/20 bg-[linear-gradient(160deg,rgba(15,23,42,0.9),rgba(30,41,59,0.92))] p-5 shadow-[0_18px_50px_rgba(2,8,23,0.45)] backdrop-blur md:p-7"
      onSubmit={handleSubmit}
    >
      <div className="mb-1">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-200/80">Project Intake</p>
        <p className="mt-1 text-sm text-slate-300">Share your scope and get a response within 24 hours.</p>
      </div>
      <input
        type="text"
        name="name"
        required
        placeholder="Your Name"
        className="rounded-xl border border-slate-600/70 bg-slate-950/55 px-4 py-3 text-slate-100 placeholder:text-slate-400/90 focus:border-cyan-300/70 focus:outline-none focus:ring-2 focus:ring-cyan-500/45"
        value={form.name}
        onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
      />
      <input
        type="email"
        name="email"
        required
        placeholder="Your Email"
        className="rounded-xl border border-slate-600/70 bg-slate-950/55 px-4 py-3 text-slate-100 placeholder:text-slate-400/90 focus:border-cyan-300/70 focus:outline-none focus:ring-2 focus:ring-cyan-500/45"
        value={form.email}
        onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
      />
      <input
        type="text"
        name="company"
        placeholder="Company (Optional)"
        className="rounded-xl border border-slate-600/70 bg-slate-950/55 px-4 py-3 text-slate-100 placeholder:text-slate-400/90 focus:border-cyan-300/70 focus:outline-none focus:ring-2 focus:ring-cyan-500/45"
        value={form.company}
        onChange={e => setForm(f => ({ ...f, company: e.target.value }))}
      />
      <select
        name="service"
        required
        className="rounded-xl border border-slate-600/70 bg-slate-950/55 px-4 py-3 text-slate-100 focus:border-cyan-300/70 focus:outline-none focus:ring-2 focus:ring-cyan-500/45"
        value={form.service}
        onChange={e => setForm(f => ({ ...f, service: e.target.value }))}
      >
        <option value="">Select Service Needed</option>
        <option value="QA Automation Framework">QA Automation Framework</option>
        <option value="API and Microservices Testing">API and Microservices Testing</option>
        <option value="AI or LLM Testing">AI or LLM Testing</option>
        <option value="Performance and Load Testing">Performance and Load Testing</option>
        <option value="CI or CD Pipeline Automation">CI or CD Pipeline Automation</option>
        <option value="General Consultation">General Consultation</option>
      </select>
      <select
        name="timeline"
        className="rounded-xl border border-slate-600/70 bg-slate-950/55 px-4 py-3 text-slate-100 focus:border-cyan-300/70 focus:outline-none focus:ring-2 focus:ring-cyan-500/45"
        value={form.timeline}
        onChange={e => setForm(f => ({ ...f, timeline: e.target.value }))}
      >
        <option value="">Preferred Timeline (Optional)</option>
        <option value="Immediate">Immediate</option>
        <option value="Within 2 weeks">Within 2 weeks</option>
        <option value="This month">This month</option>
        <option value="Next quarter">Next quarter</option>
      </select>
      <textarea
        name="message"
        required
        placeholder="How can I help you?"
        rows={4}
        className="rounded-xl border border-slate-600/70 bg-slate-950/55 px-4 py-3 text-slate-100 placeholder:text-slate-400/90 focus:border-cyan-300/70 focus:outline-none focus:ring-2 focus:ring-cyan-500/45"
        value={form.message}
        onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
      />
      <Button
        as="button"
        type="submit"
        primary
        className="mt-2 w-full border border-cyan-300/35 bg-gradient-to-r from-sky-500/80 to-cyan-500/80 text-white shadow-[0_10px_24px_rgba(6,182,212,0.28)] hover:from-sky-500 hover:to-cyan-400"
        disabled={loading}
      >
        {loading ? "Sending..." : t.formButton}
      </Button>
      <p className="text-center text-xs text-slate-400">
        ⚡ Expect a response within 24 hours | Your information is secure and never shared
      </p>
      {response && (
        <div className={`mt-2 rounded-lg border px-3 py-2 text-sm ${isError ? "border-red-400/30 bg-red-500/8 text-red-200" : "border-emerald-400/30 bg-emerald-500/8 text-emerald-200"}`}>
          {response}
        </div>
      )}
    </form>
  );
}