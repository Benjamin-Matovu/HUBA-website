import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  Sun,
  Moon,
  ChevronDown,
  Download,
  LogOut,
  Sparkles,
  BookOpen,
  Star,
} from 'lucide-react';
import { useRouter, RoutePath } from '../context/RouterContext';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  darkMode: boolean;
  onToggleDark: () => void;
}

const FEATURE_DROPDOWN_ITEMS: {
  label: string;
  desc: string;
  to: RoutePath;
  icon: React.FC<{ className?: string }>;
}[] = [
  {
    label: 'All Features',
    desc: 'Explore everything HUBA can do',
    to: '/features',
    icon: Sparkles,
  },
  {
    label: 'How to Use',
    desc: 'Videos, real screenshots & guides',
    to: '/how-to-use',
    icon: BookOpen,
  },
  {
    label: 'Rate HUBA',
    desc: 'Share feedback & community reviews',
    to: '/rate',
    icon: Star,
  },
];

export const Navbar: React.FC<NavbarProps> = ({ darkMode, onToggleDark }) => {
  const { path, navigate } = useRouter();
  const { user, signOut } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [featuresOpen, setFeaturesOpen] = useState(false);
  const [mobileFeaturesOpen, setMobileFeaturesOpen] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setFeaturesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (!mobileOpen && !featuresOpen) return;
    const startY = window.scrollY;
    const handleScroll = () => {
      if (Math.abs(window.scrollY - startY) > 12) {
        setMobileOpen(false);
        setFeaturesOpen(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mobileOpen, featuresOpen]);

  const go = (to: RoutePath) => {
    navigate(to);
    setMobileOpen(false);
    setFeaturesOpen(false);
  };

  const isFeaturesActive =
    path === '/features' || path === '/how-to-use' || path === '/rate';

  return (
    <header className="sticky top-0 z-50 px-4 pt-3.5 sm:px-6 lg:px-8">
      {/* Liquid Frosted Glass Pill Navbar */}
      <motion.nav
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto flex max-w-5xl items-center justify-between rounded-full border border-white/70 bg-white/70 px-4 py-2 shadow-[0_12px_36px_-8px_rgba(10,36,99,0.16),inset_0_1px_1px_rgba(255,255,255,0.85)] backdrop-blur-2xl transition-colors dark:border-white/15 dark:bg-[#070E20]/70 dark:shadow-[0_12px_36px_-8px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.1)] sm:px-6"
      >
        {/* Brand logo */}
        <button
          type="button"
          onClick={() => go('/')}
          className="group flex items-center gap-2.5 text-left"
        >
          <motion.span
            whileHover={{ rotate: 12, scale: 1.08 }}
            transition={{ type: 'spring', stiffness: 420, damping: 18 }}
            className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#2563EB] to-[#0A2463] shadow-md shadow-blue-600/25"
          >
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
              <path d="M2 3L14 6.5L7.5 14L2 3Z" fill="white" />
            </svg>
          </motion.span>
          <span className="font-display text-2xl font-black italic tracking-tight text-[#0D1117] dark:text-white">
            HUBA
          </span>
        </button>

        {/* Desktop Nav Links */}
        <div className="hidden items-center gap-6 md:flex">
          <button
            type="button"
            onClick={() => go('/about')}
            className={`text-[13px] font-semibold transition-colors ${
              path === '/about'
                ? 'text-[#2563EB]'
                : 'text-slate-600 hover:text-[#0D1117] dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            About Us
          </button>

          {/* Features Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setFeaturesOpen(true)}
            onMouseLeave={() => setFeaturesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setFeaturesOpen((o) => !o)}
              className={`flex items-center gap-1 py-1 text-[13px] font-semibold transition-colors ${
                isFeaturesActive
                  ? 'text-[#2563EB]'
                  : 'text-slate-600 hover:text-[#0D1117] dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <span>Features</span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-[#2563EB] transition-transform duration-200 ${
                  featuresOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {featuresOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.96 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-1/2 top-full z-50 mt-3 w-64 -translate-x-1/2 rounded-3xl border border-white/70 bg-white/90 p-2 shadow-xl backdrop-blur-2xl dark:border-slate-800 dark:bg-[#091124]/95"
                >
                  {FEATURE_DROPDOWN_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const active = path === item.to;
                    return (
                      <button
                        key={item.to}
                        type="button"
                        onClick={() => go(item.to)}
                        className={`flex w-full items-start gap-3 rounded-2xl p-2.5 text-left transition-colors ${
                          active
                            ? 'bg-blue-50 text-[#2563EB] dark:bg-blue-950/60 dark:text-blue-300'
                            : 'hover:bg-slate-50 dark:hover:bg-slate-800/70'
                        }`}
                      >
                        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB] dark:bg-blue-950/70 dark:text-blue-300">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-[#0D1117] dark:text-white">
                            {item.label}
                          </p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            {item.desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={() => go('/help')}
            className={`text-[13px] font-semibold transition-colors ${
              path === '/help'
                ? 'text-[#2563EB]'
                : 'text-slate-600 hover:text-[#0D1117] dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            Help Center
          </button>

          <button
            type="button"
            onClick={() => go('/legal')}
            className={`text-[13px] font-semibold transition-colors ${
              path === '/legal'
                ? 'text-[#2563EB]'
                : 'text-slate-600 hover:text-[#0D1117] dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            Legal
          </button>
        </div>

        {/* Right Controls: Theme Toggle + Sign Up Pill (No Sign In!) */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleDark}
            aria-label="Toggle Light and Dark Theme"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/80 bg-white/70 text-slate-700 transition-all hover:border-blue-300 hover:text-[#2563EB] dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-blue-500/60"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={darkMode ? 'dark' : 'light'}
                initial={{ rotate: -45, opacity: 0, scale: 0.7 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 45, opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.18 }}
              >
                {darkMode ? (
                  <Sun className="h-4 w-4 text-amber-400" />
                ) : (
                  <Moon className="h-4 w-4 text-[#0A2463]" />
                )}
              </motion.span>
            </AnimatePresence>
          </button>

          {user ? (
            <div className="hidden items-center gap-2 sm:flex">
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => go('/download')}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB] px-4 py-2 text-[13px] font-semibold text-white shadow-md shadow-blue-600/25 transition-colors hover:bg-[#1D4ED8]"
              >
                <Download className="h-3.5 w-3.5" />
                Download APK
              </motion.button>
              <button
                type="button"
                onClick={() => {
                  signOut();
                  go('/');
                }}
                title={`Signed up as ${user.email} — Click to clear session`}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/70 px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-rose-300 hover:text-rose-600 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#2563EB] text-[10px] font-bold text-white">
                  {user.name.slice(0, 1).toUpperCase()}
                </span>
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => go('/auth')}
              className="hidden items-center gap-1.5 rounded-full bg-[#2563EB] px-5 py-2 text-[13px] font-semibold text-white shadow-md shadow-blue-600/25 transition-colors hover:bg-[#1D4ED8] sm:inline-flex"
            >
              Sign Up
            </motion.button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/80 bg-white/80 text-slate-700 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200 md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="mx-auto mt-2 max-w-5xl rounded-3xl border border-white/70 bg-white/90 p-4 shadow-xl backdrop-blur-2xl dark:border-slate-800 dark:bg-[#070D1D]/95 md:hidden"
          >
            <div className="flex flex-col gap-1">
              <button
                type="button"
                onClick={() => go('/about')}
                className={`rounded-2xl px-3.5 py-2.5 text-left text-sm font-semibold ${
                  path === '/about'
                    ? 'bg-blue-50 text-[#2563EB] dark:bg-blue-950/60 dark:text-blue-300'
                    : 'text-slate-700 dark:text-slate-200'
                }`}
              >
                About Us
              </button>

              {/* Mobile Features Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => setMobileFeaturesOpen((o) => !o)}
                  className="flex w-full items-center justify-between rounded-2xl px-3.5 py-2.5 text-left text-sm font-semibold text-slate-700 dark:text-slate-200"
                >
                  <span>Features</span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#2563EB] transition-transform ${
                      mobileFeaturesOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileFeaturesOpen && (
                  <div className="ml-3 flex flex-col gap-1 border-l border-slate-200 pl-3 dark:border-slate-800">
                    {FEATURE_DROPDOWN_ITEMS.map((item) => (
                      <button
                        key={item.to}
                        type="button"
                        onClick={() => go(item.to)}
                        className={`rounded-xl px-3 py-2 text-left text-sm font-medium ${
                          path === item.to
                            ? 'bg-blue-50 text-[#2563EB] dark:bg-blue-950/60 dark:text-blue-300'
                            : 'text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => go('/help')}
                className={`rounded-2xl px-3.5 py-2.5 text-left text-sm font-semibold ${
                  path === '/help'
                    ? 'bg-blue-50 text-[#2563EB] dark:bg-blue-950/60 dark:text-blue-300'
                    : 'text-slate-700 dark:text-slate-200'
                }`}
              >
                Help Center
              </button>

              <button
                type="button"
                onClick={() => go('/legal')}
                className={`rounded-2xl px-3.5 py-2.5 text-left text-sm font-semibold ${
                  path === '/legal'
                    ? 'bg-blue-50 text-[#2563EB] dark:bg-blue-950/60 dark:text-blue-300'
                    : 'text-slate-700 dark:text-slate-200'
                }`}
              >
                Legal
              </button>

              <div className="mt-3 border-t border-slate-100 pt-3 dark:border-slate-800">
                {user ? (
                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={() => go('/download')}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white shadow-md"
                    >
                      <Download className="h-4 w-4" />
                      Download APK
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        signOut();
                        go('/');
                      }}
                      className="w-full rounded-full border border-slate-200 py-2 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:text-slate-300"
                    >
                      Clear Session ({user.email})
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => go('/auth')}
                    className="w-full rounded-full bg-[#2563EB] py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-600/25"
                  >
                    Sign Up
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
