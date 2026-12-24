import React from 'react';
import { useRouter } from '../context/RouterContext';
import { useAuth } from '../context/AuthContext';

export const Footer: React.FC = () => {
  const { navigate } = useRouter();
  const { user } = useAuth();

  return (
    <footer className="border-t border-slate-200/80 bg-white px-4 py-12 dark:border-slate-800/80 dark:bg-[#040814] sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 md:flex-row md:items-center">
        <div>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex items-center gap-2.5 text-left"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#2563EB] to-[#0A2463]">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path d="M2 3L14 6.5L7.5 14L2 3Z" fill="white" />
              </svg>
            </span>
            <span className="font-display text-2xl font-black italic tracking-tight text-[#0D1117] dark:text-white">
              HUBA
            </span>
          </button>
          <p className="mt-2 max-w-xs text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            Personal expense logging &amp; financial clarity. Built with care for everyday money
            management.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600 dark:text-slate-400">
          <button type="button" onClick={() => navigate('/about')} className="hover:text-[#2563EB]">
            About Us
          </button>
          <button
            type="button"
            onClick={() => navigate('/features')}
            className="hover:text-[#2563EB]"
          >
            Features
          </button>
          <button
            type="button"
            onClick={() => navigate('/how-to-use')}
            className="hover:text-[#2563EB]"
          >
            How to Use
          </button>
          <button type="button" onClick={() => navigate('/rate')} className="hover:text-[#2563EB]">
            Rate HUBA
          </button>
          <button type="button" onClick={() => navigate('/help')} className="hover:text-[#2563EB]">
            Help Center
          </button>
          <button type="button" onClick={() => navigate('/legal')} className="hover:text-[#2563EB]">
            Legal
          </button>
          <button
            type="button"
            onClick={() => navigate(user ? '/download' : '/auth')}
            className="font-semibold text-[#2563EB] hover:underline"
          >
            {user ? 'Download APK' : 'Sign Up'}
          </button>
        </div>
      </div>

      <div className="mx-auto mt-8 flex max-w-6xl flex-col items-center justify-between gap-2 border-t border-slate-100 pt-6 text-[11px] text-slate-400 dark:border-slate-800/70 sm:flex-row">
        <p>© {new Date().getFullYear()} HUBA Finance App. All rights reserved.</p>
        <p className="font-mono">support@hubafinance.app · Kampala, UG</p>
      </div>
    </footer>
  );
};
