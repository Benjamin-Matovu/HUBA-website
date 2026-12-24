import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Lightbulb, BookOpen } from 'lucide-react';
import { USAGE_STEPS, FAQS } from '../data/logData';

export const UsageGuideSection: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section
      id="guide"
      className="relative border-y border-slate-200/80 bg-white/70 px-4 py-16 dark:border-slate-800/80 dark:bg-[#050A17]/80 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-[#2563EB]">
              <BookOpen className="h-3.5 w-3.5" />
              {'{0003}'} · Instructions &amp; Usage
            </span>
            <h2 className="mt-2 font-display text-4xl font-black tracking-tight text-[#0D1117] dark:text-white sm:text-5xl">
              From install to clarity{' '}
              <span className="text-slate-400 dark:text-slate-500">in four simple steps.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-slate-600 dark:text-slate-400">
            No complex onboarding or bank linking. Follow these basics to get the most out of HUBA
            from day one.
          </p>
        </div>

        {/* 4 Animated Steps */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {USAGE_STEPS.map((step, index) => (
            <motion.div
              key={step.code}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -4 }}
              className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-shadow hover:shadow-card dark:border-slate-800 dark:bg-[#091124]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#0A2463] font-display text-xl font-black text-white shadow-md shadow-blue-600/25">
                    {step.code}
                  </span>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Step {step.code} / 04
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold text-[#0D1117] dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-0.5 text-xs font-semibold text-[#2563EB] dark:text-blue-400">
                  {step.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {step.description}
                </p>
              </div>

              <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-blue-50/80 p-3.5 text-xs text-[#0A2463] dark:bg-blue-950/40 dark:text-blue-200">
                <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                <span>{step.tip}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* FAQ Accordion */}
        <div className="mt-16 rounded-3xl border border-slate-200/90 bg-[#F7F8FA] p-6 dark:border-slate-800 dark:bg-[#081022] sm:p-8">
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <h3 className="font-display text-3xl font-black text-[#0D1117] dark:text-white">
              Quick Answers
            </h3>
            <span className="font-mono text-xs text-slate-400">PRE-STORE FAQ</span>
          </div>

          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="py-4 first:pt-1 last:pb-1">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="text-sm font-bold text-[#0D1117] dark:text-white sm:text-base">
                      {faq.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.22 }}
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-slate-600 shadow-sm dark:bg-slate-900 dark:text-slate-300"
                    >
                      <ChevronDown className="h-4 w-4" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
