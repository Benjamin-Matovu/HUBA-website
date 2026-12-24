import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, ShieldCheck } from 'lucide-react';
import { LEGAL_CONTENT } from '../data/logData';

export const LegalPage: React.FC = () => {
  const [doc, setDoc] = useState<'terms' | 'privacy'>('terms');

  const isTerms = doc === 'terms';
  const clauses = isTerms ? LEGAL_CONTENT.terms : LEGAL_CONTENT.privacy;

  return (
    <div className="px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#2563EB]">
              Legal
            </span>
            <h1 className="mt-2 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0D1117] dark:text-white sm:text-5xl">
              {isTerms ? 'Terms & Conditions' : 'Privacy Policy'}
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              {isTerms
                ? 'The rules and responsibilities for using the HUBA website and mobile application.'
                : 'How HUBA protects your financial data and handles your account information.'}
            </p>
          </div>
          <span className="font-mono text-xs text-slate-400">
            Last updated: {LEGAL_CONTENT.lastUpdated}
          </span>
        </motion.div>

        {/* Dedicated Toggle between Terms & Conditions and Privacy Policy */}
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <div className="inline-flex items-center rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm dark:border-slate-800 dark:bg-[#091124]">
            <button
              type="button"
              onClick={() => setDoc('terms')}
              className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all ${
                isTerms
                  ? 'bg-[#2563EB] text-white shadow-md shadow-blue-600/25'
                  : 'text-slate-600 hover:text-[#0D1117] dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <FileText className="h-4 w-4" />
              Terms &amp; Conditions
            </button>
            <button
              type="button"
              onClick={() => setDoc('privacy')}
              className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all ${
                !isTerms
                  ? 'bg-[#2563EB] text-white shadow-md shadow-blue-600/25'
                  : 'text-slate-600 hover:text-[#0D1117] dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <ShieldCheck className="h-4 w-4" />
              Privacy Policy
            </button>
          </div>

          {/* Physical Pill Toggle Switch */}
          <button
            type="button"
            onClick={() => setDoc(isTerms ? 'privacy' : 'terms')}
            aria-label="Switch between Terms and Privacy Policy"
            className="inline-flex items-center gap-2.5 text-xs font-semibold text-slate-500 dark:text-slate-400"
          >
            <span className={isTerms ? 'text-[#2563EB]' : ''}>Terms</span>
            <span className="relative flex h-6 w-11 items-center rounded-full bg-slate-200 p-0.5 transition-colors dark:bg-slate-800">
              <motion.span
                layout
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                className={`h-5 w-5 rounded-full bg-[#2563EB] shadow-sm ${
                  isTerms ? 'ml-0' : 'ml-5'
                }`}
              />
            </span>
            <span className={!isTerms ? 'text-[#2563EB]' : ''}>Privacy</span>
          </button>
        </div>

        {/* Legal Content Card */}
        <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#091124] sm:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={doc}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.24 }}
              className="grid gap-6 md:grid-cols-2"
            >
              {clauses.map((clause) => (
                <div
                  key={clause.heading}
                  className="rounded-2xl border border-slate-100 bg-slate-50/70 p-5 dark:border-slate-800/70 dark:bg-slate-900/40"
                >
                  <h2 className="text-sm font-bold text-[#0D1117] dark:text-white">
                    {clause.heading}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-[13px]">
                    {clause.body}
                  </p>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
