import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Star, LifeBuoy, ShieldCheck } from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { InteractiveAppShowcase } from '../components/InteractiveAppShowcase';
import { useRouter, RoutePath } from '../context/RouterContext';

interface HomePageProps {
  darkMode: boolean;
  onToggleDark: () => void;
}

const EXPLORE_CARDS: {
  title: string;
  desc: string;
  to: RoutePath;
  icon: React.FC<{ className?: string }>;
}[] = [
  {
    title: 'How to Use HUBA',
    desc: 'Watch walkthrough videos, inspect real app screenshots, and follow step-by-step instructions.',
    to: '/how-to-use',
    icon: BookOpen,
  },
  {
    title: 'Rate HUBA',
    desc: 'See what early users think and publish your own star rating on our community board.',
    to: '/rate',
    icon: Star,
  },
  {
    title: 'Help Center',
    desc: 'Submit inquiries, report bugs, or reach our support team directly.',
    to: '/help',
    icon: LifeBuoy,
  },
  {
    title: 'Legal & Privacy',
    desc: 'Read our plain-English Terms & Conditions and Privacy Policy side by side.',
    to: '/legal',
    icon: ShieldCheck,
  },
];

export const HomePage: React.FC<HomePageProps> = ({ darkMode, onToggleDark }) => {
  const { navigate } = useRouter();

  return (
    <div>
      <HeroSection darkMode={darkMode} onToggleDark={onToggleDark} />
      <InteractiveAppShowcase globalDarkMode={darkMode} />

      {/* Clean Quick Directory to Dedicated Pages */}
      <section className="px-4 pb-20 pt-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-9 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#2563EB]">
                Explore HUBA
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold leading-tight tracking-tight text-[#0D1117] dark:text-white sm:text-4xl">
                Jump straight to{' '}
                <span className="text-slate-400 dark:text-slate-500">what you need.</span>
              </h2>
            </div>
            <p className="max-w-xs text-xs font-medium leading-relaxed text-slate-500 dark:text-slate-400">
              Every guide, rating board, support desk, and policy lives on its own focused page.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {EXPLORE_CARDS.map((card, i) => {
              const Icon = card.icon;
              return (
                <motion.button
                  key={card.to}
                  type="button"
                  onClick={() => navigate(card.to)}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  whileHover={{ y: -4 }}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 text-left shadow-sm transition-shadow hover:border-blue-300 hover:shadow-card dark:border-slate-800 dark:bg-[#091124] dark:hover:border-blue-600/60"
                >
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB] dark:bg-blue-950/60 dark:text-blue-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-base font-bold text-[#0D1117] dark:text-white">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {card.desc}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#2563EB]">
                    Open page
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
