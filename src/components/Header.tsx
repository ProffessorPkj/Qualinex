"use client";

import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import BrandLogo from "./BrandLogo";
import LanguageSwitcher from "./LanguageSwitcher";
import { useLanguage } from "../contexts/LanguageContext";
import { translations } from "../lib/i18n";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { language } = useLanguage();
  const t = translations[language].nav;

  const NAV_LINKS = [
    { label: t.about, href: "#about" },
    { label: t.services, href: "#services" },
    { label: t.projects, href: "#projects" },
    { label: language === "de" ? "Expertise" : "Expertise", href: "#expertise" },
    { label: "FAQ", href: "#faq" },
    { label: t.contact, href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-sky-500/20 bg-slate-950/70 backdrop-blur-xl">
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between px-4 sm:px-6"
      >
        <a href="#" aria-label="Go to top" className="shrink-0">
          <BrandLogo />
        </a>

        <nav className="hidden items-center gap-1 rounded-full border border-slate-700/80 bg-slate-900/70 px-2 py-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:text-cyan-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <a
            href="#contact"
            className="hidden rounded-full border border-cyan-300/40 bg-gradient-to-r from-sky-500/20 to-cyan-400/20 px-4 py-2 text-sm font-semibold text-cyan-100 shadow-[0_8px_20px_rgba(8,145,178,0.28)] transition-transform hover:scale-[1.02] sm:inline-flex"
          >
            {t.cta}
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/70 text-slate-200 lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </motion.div>

      {mobileOpen && (
        <div className="border-t border-slate-800/80 bg-slate-950/95 px-4 pb-4 pt-3 lg:hidden">
          <nav className="grid gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-800 hover:text-cyan-300"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#process"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-800 hover:text-cyan-300"
            >
              {language === "de" ? "Prozess" : "Process"}
            </a>
          </nav>
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="mt-3 inline-flex w-full items-center justify-center rounded-lg border border-cyan-300/40 bg-gradient-to-r from-sky-500/20 to-cyan-400/20 px-4 py-2.5 text-sm font-semibold text-cyan-100"
          >
            {t.cta}
          </a>
        </div>
      )}
    </header>
  );
}
