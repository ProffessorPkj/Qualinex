'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/lib/i18n';

export default function FAQSection() {
  const { language } = useLanguage();
  const t = translations[language].faq;
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="w-full bg-gradient-to-b from-[#1e293b] via-[#0f1729] to-[#0a0f1f] py-18 md:py-24">
      <motion.p
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.7 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="mx-auto mb-3 max-w-4xl px-6 text-left"
      >
        <span className="inline-flex items-center rounded-full border border-amber-300/40 bg-amber-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-amber-200">
          {t.badge}
        </span>
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.7 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="mx-auto mb-3 max-w-4xl px-6 text-left bg-gradient-to-r from-[#f8fafc] via-[#fbbf24] to-[#f97316] bg-clip-text text-4xl font-bold text-transparent md:text-5xl"
      >
        {t.heading}
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.7 }}
        transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
        className="mx-auto mb-12 max-w-4xl px-6 text-left text-base leading-relaxed text-[#cbd5e1]"
      >
        {t.subheading}
      </motion.p>

      <div className="mx-auto max-w-4xl px-6 space-y-4">
        {t.faqs.map((faq, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.4 }}
            transition={{ duration: 0.5, delay: idx * 0.06, ease: 'easeOut' }}
          >
            <motion.button
              onClick={() => setActiveIndex(activeIndex === idx ? null : idx)}
              className="w-full group"
            >
              <div
                className={`w-full rounded-xl border transition-all duration-300 p-5 md:p-6 text-left ${
                  activeIndex === idx
                    ? 'border-amber-300/50 bg-gradient-to-r from-amber-400/10 via-transparent to-orange-400/5 shadow-[0_8px_32px_rgba(251,191,36,0.12)]'
                    : 'border-slate-600/40 bg-slate-900/30 hover:border-slate-500/60 hover:bg-slate-900/50'
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <motion.h3
                    animate={{
                      color: activeIndex === idx ? '#fbbf24' : '#cbd5e1',
                    }}
                    transition={{ duration: 0.3 }}
                    className="text-lg font-semibold leading-snug text-left"
                  >
                    {faq.question}
                  </motion.h3>
                  <motion.div
                    animate={{
                      rotate: activeIndex === idx ? 180 : 0,
                      color: activeIndex === idx ? '#fbbf24' : '#94a3b8',
                    }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0"
                  >
                    <ChevronDown size={24} />
                  </motion.div>
                </div>
              </div>
            </motion.button>

            <AnimatePresence>
              {activeIndex === idx && (
                <motion.div
                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                  animate={{ opacity: 1, height: 'auto', marginTop: 16 }}
                  exit={{ opacity: 0, height: 0, marginTop: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="rounded-xl border border-amber-300/20 bg-amber-400/5 p-5 md:p-6 text-slate-300 leading-relaxed">
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
