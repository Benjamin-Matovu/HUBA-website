import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Video,
  Image as ImageIcon,
  BookOpen,
  Lightbulb,
  ChevronDown,
  X,
  CheckCircle2,
} from 'lucide-react';
import { USAGE_STEPS, FAQS } from '../data/logData';

interface VideoTutorial {
  id: string;
  title: string;
  duration: string;
  category: string;
  summary: string;
  highlights: string[];
  gradient: string;
}

const VIDEO_TUTORIALS: VideoTutorial[] = [
  {
    id: 'vid-1',
    title: 'Account Setup & Installing the APK',
    duration: '1:15',
    category: 'Getting Started',
    summary:
      'Create your HUBA account on the website, download the Android APK, install it safely, and sign in with the exact same account.',
    highlights: [
      'Sign up once on the website',
      'Download HUBA-v1.0.apk directly',
      'Allow Install unknown apps & open HUBA',
    ],
    gradient: 'from-[#040E26] via-[#0A2463] to-[#2563EB]',
  },
  {
    id: 'vid-2',
    title: 'Logging Expenses & Deposits in 2 Seconds',
    duration: '0:58',
    category: 'Daily Workflow',
    summary:
      'See how fast it is to record a deposit, withdrawal, or transfer using the quick pill buttons and floating + button.',
    highlights: [
      'Tap Deposit, Withdraw, or +',
      'Enter UGX amount & category',
      'Balance and recent feed update instantly',
    ],
    gradient: 'from-[#0F172A] via-[#1E3A8A] to-[#0EA5E9]',
  },
  {
    id: 'vid-3',
    title: 'Tracking Subscriptions & Monthly Insights',
    duration: '1:42',
    category: 'Analytics',
    summary:
      'Group recurring bills like Netflix, Wi-Fi, and memberships so nothing catches you off guard, and review your monthly Insights.',
    highlights: [
      'Tag recurring items as Subscriptions',
      'Open Insights from the top pill',
      'Track month-over-month percentage growth',
    ],
    gradient: 'from-[#091124] via-[#1D4ED8] to-[#4F46E5]',
  },
];

export const HowToUsePage: React.FC = () => {
  const [activeVideo, setActiveVideo] = useState<VideoTutorial | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-6xl space-y-16">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-[#2563EB]">
            <BookOpen className="h-3.5 w-3.5" />
            Features · How to Use
          </span>
          <h1 className="mt-2 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0D1117] dark:text-white sm:text-5xl">
            Videos, Screenshots{' '}
            <span className="text-slate-400 dark:text-slate-500">&amp; Step-by-Step Guide.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Everything you need to install HUBA, understand every screen, and build a calm daily
            expense-logging habit in minutes.
          </p>
        </motion.div>

        {/* 1. VIDEO WALKTHROUGHS */}
        <section>
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Video className="h-5 w-5 text-[#2563EB]" />
              <h2 className="font-display text-3xl font-black text-[#0D1117] dark:text-white">
                Video Walkthroughs
              </h2>
            </div>
            <span className="font-mono text-xs text-slate-400">3 SHORT CLIPS</span>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {VIDEO_TUTORIALS.map((vid, idx) => (
              <motion.div
                key={vid.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
                onClick={() => setActiveVideo(vid)}
                className="group cursor-pointer overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm transition-shadow hover:shadow-card dark:border-slate-800 dark:bg-[#091124]"
              >
                {/* Video Thumbnail Stage */}
                <div
                  className={`relative flex h-44 flex-col justify-between bg-gradient-to-br ${vid.gradient} p-5 text-white`}
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-semibold backdrop-blur-md">
                      {vid.category}
                    </span>
                    <span className="rounded-md bg-black/40 px-2 py-0.5 font-mono text-[11px] font-semibold">
                      {vid.duration}
                    </span>
                  </div>

                  {/* Center Play Button */}
                  <div className="flex items-center justify-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/20 ring-1 ring-white/40 backdrop-blur-md transition-transform duration-300 group-hover:scale-110 group-hover:bg-white/30">
                      <Play className="ml-0.5 h-6 w-6 fill-white text-white" />
                    </span>
                  </div>

                  <span className="font-mono text-[10px] uppercase tracking-wider text-blue-100/80">
                    Tap to preview walkthrough
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="text-base font-bold text-[#0D1117] dark:text-white">
                    {vid.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {vid.summary}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 2. REAL APP SCREENSHOTS */}
        <section>
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ImageIcon className="h-5 w-5 text-[#2563EB]" />
              <h2 className="font-display text-3xl font-black text-[#0D1117] dark:text-white">
                Real App Screenshots
              </h2>
            </div>
            <span className="font-mono text-xs text-slate-400">DARK &amp; LIGHT MODE</span>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {/* Dark Mode Real Screenshot */}
            <div className="flex flex-col items-center rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#091124] sm:p-8">
              <div className="w-[260px] overflow-hidden rounded-[34px] border-[6px] border-[#0A0D12] bg-[#0A0D12] shadow-tactile sm:w-[280px]">
                <img
                  src="/screenshots/log-dark.jpg"
                  alt="HUBA mobile app Dark Mode home screen"
                  className="h-auto w-full object-cover"
                />
              </div>
              <div className="mt-6 text-center">
                <span className="rounded-full bg-slate-900 px-3 py-1 font-mono text-[10px] font-semibold uppercase text-blue-300">
                  Dark Mode
                </span>
                <h3 className="mt-3 text-lg font-bold text-[#0D1117] dark:text-white">
                  Midnight Navy &amp; Obsidian Home
                </h3>
                <p className="mt-1 max-w-sm text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  See your total UGX balance, stacked HUBA wallet card, Deposit/Withdraw shortcuts,
                  and recent subscriptions in crisp high-contrast dark mode.
                </p>
              </div>
            </div>

            {/* Light Mode Real Screenshot */}
            <div className="flex flex-col items-center rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#091124] sm:p-8">
              <div className="w-[260px] overflow-hidden rounded-[34px] border-[6px] border-[#0A0D12] bg-[#0A0D12] shadow-tactile sm:w-[280px]">
                <img
                  src="/screenshots/log-light.jpg"
                  alt="HUBA mobile app Light Mode home screen"
                  className="h-auto w-full object-cover"
                />
              </div>
              <div className="mt-6 text-center">
                <span className="rounded-full bg-blue-50 px-3 py-1 font-mono text-[10px] font-semibold uppercase text-[#2563EB] dark:bg-blue-950/60 dark:text-blue-300">
                  Light Mode
                </span>
                <h3 className="mt-3 text-lg font-bold text-[#0D1117] dark:text-white">
                  Clean Daylight Interface
                </h3>
                <p className="mt-1 max-w-sm text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  Bright white transaction cards paired with HUBA’s signature royal-blue balance
                  header and floating pill navigation bar.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. STEP-BY-STEP INSTRUCTIONS */}
        <section>
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-display text-3xl font-black text-[#0D1117] dark:text-white">
              Step-by-Step Instructions
            </h2>
            <span className="font-mono text-xs text-slate-400">4 EASY STEPS</span>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {USAGE_STEPS.map((step, index) => (
              <motion.div
                key={step.code}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#091124]"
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
        </section>

        {/* 4. QUICK FAQ */}
        <section className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#091124] sm:p-8">
          <h2 className="mb-5 font-display text-3xl font-black text-[#0D1117] dark:text-white">
            Frequently Asked Questions
          </h2>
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
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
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
        </section>
      </div>

      {/* Video Walkthrough Preview Modal */}
      <AnimatePresence>
        {activeVideo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveVideo(null)}
              className="absolute inset-0 bg-[#040E26]/75 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#091124]"
            >
              <div
                className={`relative flex h-56 flex-col items-center justify-center bg-gradient-to-br ${activeVideo.gradient} p-6 text-center text-white`}
              >
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  aria-label="Close video preview"
                  className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/15 hover:bg-white/25"
                >
                  <X className="h-4 w-4" />
                </button>
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 ring-2 ring-white/40">
                  <Play className="ml-0.5 h-7 w-7 fill-white text-white" />
                </span>
                <p className="mt-4 font-display text-2xl font-black">{activeVideo.title}</p>
                <p className="mt-1 font-mono text-xs text-blue-100">
                  Video placeholder ({activeVideo.duration}) — drop your screen recording in{' '}
                  <code>public/videos/</code>
                </p>
              </div>
              <div className="p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                  Covered in this walkthrough
                </p>
                <ul className="mt-3 space-y-2">
                  {activeVideo.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
