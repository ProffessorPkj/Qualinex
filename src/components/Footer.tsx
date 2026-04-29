
"use client";
import { motion } from "framer-motion";
import BrandLogo from "./BrandLogo";
import { useLanguage } from "../contexts/LanguageContext";
import { translations } from "../lib/i18n";

export default function Footer() {
  const { language } = useLanguage();
  const t = translations[language].footer;
  const nav = translations[language].nav;
  const year = new Date().getFullYear();

  const FOOTER_LINKS = [
    { label: nav.about, href: "#about" },
    { label: nav.services, href: "#expertise" },
    { label: nav.projects, href: "#projects" },
    { label: nav.contact, href: "#contact" },
  ];

  return (
    <footer className="relative mt-auto w-full border-t border-sky-500/20 bg-[radial-gradient(circle_at_15%_20%,rgba(56,189,248,0.14),transparent_40%),radial-gradient(circle_at_85%_80%,rgba(34,211,238,0.1),transparent_44%),linear-gradient(120deg,#050c1f_0%,#0a1731_50%,#091227_100%)] px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="mx-auto grid w-full max-w-6xl gap-8 md:grid-cols-[1.2fr,1fr]"
      >
        <div>
          <BrandLogo className="mb-4" />
          <p className="max-w-lg text-sm leading-relaxed text-slate-300">{t.tagline}</p>
          <p className="mt-4 text-xs uppercase tracking-[0.14em] text-cyan-300/85">{t.availability}</p>
        </div>

        <div className="md:justify-self-end">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">{t.navLabel}</p>
          <div className="flex flex-wrap gap-2">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full border border-slate-700/80 bg-slate-900/60 px-3 py-1.5 text-sm text-slate-300 transition-colors hover:border-cyan-300/50 hover:text-cyan-200"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="md:col-span-2 border-t border-slate-700/70 pt-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
              {t.credentialsHeading}
            </p>
            <div className="flex flex-wrap gap-2">
              {t.badges?.map((badge) => (
                <motion.span
                  key={badge}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3 }}
                  className="inline-flex items-center rounded-full border border-emerald-300/40 bg-emerald-400/8 px-3 py-1.5 text-xs font-semibold text-emerald-200"
                >
                  ✓ {badge}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="md:col-span-2 md:border-t md:border-slate-700/70 md:pt-5">
          <p className="text-xs text-slate-400">
            Copyright {year} Qualinex AI Quality Labs. {t.copyright}
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
