import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Star, ArrowRight } from 'lucide-react';
import { FEATURES } from '../data/logData';
import { useRouter } from '../context/RouterContext';

export const FeaturesPage: React.FC = () => {
  const { navigate } = useRouter();

  return (
    <div className="px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#2563EB]">
              Features
            </span>
            <h1 className="mt-2 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0D1117] dark:text-white sm:text-5xl">
              Everything you need.{' '}
              <span className="text-slate-400 dark:text-slate-500">Nothing you don’t.</span>
            </h1>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => navigate('/how-to-use')}
              className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-blue-600/25 hover:bg-[#1D4ED8]"
            >
              <BookOpen className="h-4 w-4" />
              How to Use
            </button>
            <button
              type="button"
              onClick={() => navigate('/rate')}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-xs font-bold text-slate-800 hover:border-blue-400 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            >
              <Star className="h-4 w-4 text-amber-400" />
              Rate HUBA
            </button>
          </div>
        </motion.div>

        {/* 6 Clean Feature Cards — no 0001 codes, no colored dots, smooth hover lift kept! */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feat, i) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-shadow hover:border-blue-300/80 hover:shadow-card dark:border-slate-800 dark:bg-[#091124] dark:hover:border-blue-600/50"
            >
              <h2 className="text-lg font-bold text-[#0D1117] dark:text-white">{feat.title}</h2>
              <p className="mt-0.5 text-xs font-semibold text-[#2563EB] dark:text-blue-400">
                {feat.subtitle}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {feat.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom Sub-page Links */}
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <button
            type="button"
            onClick={() => navigate('/how-to-use')}
            className="group flex items-center justify-between rounded-3xl border border-slate-200 bg-white p-6 text-left shadow-sm transition-all hover:border-blue-400 hover:shadow-card dark:border-slate-800 dark:bg-[#091124]"
          >
            <div>
              <p className="font-mono text-xs font-semibold uppercase text-[#2563EB]">
                Next under Features
              </p>
              <h3 className="mt-1 text-xl font-bold text-[#0D1117] dark:text-white">
                How to Use HUBA
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Watch video walkthroughs, inspect real app screenshots, and read step-by-step setup
                instructions.
              </p>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-[#2563EB] transition-transform group-hover:translate-x-1" />
          </button>

          <button
            type="button"
            onClick={() => navigate('/rate')}
            className="group flex items-center justify-between rounded-3xl border border-slate-200 bg-white p-6 text-left shadow-sm transition-all hover:border-blue-400 hover:shadow-card dark:border-slate-800 dark:bg-[#091124]"
          >
            <div>
              <p className="font-mono text-xs font-semibold uppercase text-[#2563EB]">Community</p>
              <h3 className="mt-1 text-xl font-bold text-[#0D1117] dark:text-white">Rate HUBA</h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Already using HUBA? Share your star rating and help shape upcoming releases.
              </p>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-[#2563EB] transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </div>
  );
};
