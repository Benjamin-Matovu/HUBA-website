import React from 'react';
import { motion } from 'framer-motion';
import { HeartHandshake, Shield, Sparkles, Target, Download, ArrowRight } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { useAuth } from '../context/AuthContext';

const PILLARS = [
  {
    icon: Sparkles,
    title: 'Simplicity Over Clutter',
    desc: 'Most finance apps overwhelm you with graphs, ads, and bank-linking popups. HUBA focuses on one calm balance screen and 2-second logging.',
  },
  {
    icon: Shield,
    title: 'Private by Default',
    desc: 'We never ask for your bank passwords or Mobile Money PINs. You stay 100% in control of what you log and how you organize it.',
  },
  {
    icon: Target,
    title: 'Built for Real Everyday Money',
    desc: 'Whether you budget in UGX, KES, USD, or EUR—cash, bank, or mobile money—HUBA adapts to how you actually spend every day.',
  },
  {
    icon: HeartHandshake,
    title: 'Community-Driven Roadmap',
    desc: 'Because we are releasing directly to early users first, every rating and support message shapes what we build next.',
  },
];

export const AboutPage: React.FC = () => {
  const { navigate } = useRouter();
  const { user } = useAuth();

  return (
    <div className="px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-6xl">
        {/* Hero Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="log-app-header relative overflow-hidden rounded-[28px] p-8 text-white shadow-tactile sm:p-12 lg:p-16"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-200">
            About HUBA
          </span>
          <h1 className="mt-3 max-w-3xl font-display text-3xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl">
            Personal finance shouldn’t feel like accounting.
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-blue-100/90 sm:text-base">
            We built HUBA because keeping track of daily expenses, recurring subscriptions, and
            wallet balances shouldn’t require complicated spreadsheets or handing over your banking
            passwords. Crafted from the ground up for speed and calm clarity, HUBA puts every
            shilling in plain sight.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigate(user ? '/download' : '/auth')}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#0A2463] shadow-md transition-transform hover:scale-[1.02]"
            >
              <Download className="h-4 w-4" />
              {user ? 'Download HUBA APK' : 'Create Account & Download'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/how-to-use')}
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20"
            >
              See How It Works
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </motion.div>

        {/* Story + Stats */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="rounded-3xl border border-slate-200/90 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-[#091124] lg:col-span-7 sm:p-9">
            <h2 className="font-display text-3xl font-black text-[#0D1117] dark:text-white sm:text-4xl">
              Why we launched on the web first
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              HUBA is built by an independent team passionate about crafting fast, thoughtful mobile
              tools. While we prepare our official Google Play Store and Apple App Store releases,
              we didn’t want to keep the app locked away on a shelf.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              This website is HUBA’s official home—where you can learn how the app works, create your
              HUBA account, download the Android APK directly, rate your experience, and talk
              straight to the people building it.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-5">
            {[
              { value: '2 sec', label: 'Average time to log an expense' },
              { value: '100%', label: 'Private — no bank PINs ever' },
              { value: '2 Modes', label: 'Adaptive Light & Dark UI' },
              { value: 'Free', label: 'Core logging & monthly insights' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#091124]"
              >
                <span className="font-display text-4xl font-black text-[#2563EB]">
                  {stat.value}
                </span>
                <span className="mt-2 text-xs font-medium text-slate-600 dark:text-slate-400">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Core Pillars */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#091124]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB] dark:bg-blue-950/60 dark:text-blue-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-[#0D1117] dark:text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {pillar.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
