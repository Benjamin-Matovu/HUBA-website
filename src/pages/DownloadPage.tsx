import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ShieldCheck, BookOpen } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useRouter } from '../context/RouterContext';

const APK_DOWNLOAD_URL = '/downloads/HUBA-v1.0.apk';

export const DownloadPage: React.FC = () => {
  const { user } = useAuth();
  const { navigate } = useRouter();
  const [downloaded, setDownloaded] = useState(false);

  return (
    <div className="px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="overflow-hidden rounded-[28px] border border-slate-200/90 bg-white shadow-tactile dark:border-slate-800 dark:bg-[#091124]"
        >
          {/* Top Navy-Cobalt Header */}
          <div className="log-app-header px-6 py-10 text-white sm:px-10">
            {user && (
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold text-blue-100 backdrop-blur-md">
                <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                <span>Account created for {user.email}</span>
              </div>
            )}
            <h1 className="font-display text-5xl font-black leading-[0.94] tracking-tight sm:text-6xl">
              {user ? `Welcome, ${user.name}. Download HUBA!` : 'Download HUBA for Android'}
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-blue-100/90">
              {user ? (
                <>
                  Install the Android APK below, then open HUBA on your phone and sign in using{' '}
                  <strong className="text-white">{user.email}</strong>.
                </>
              ) : (
                'Get the direct Android APK below and start logging your expenses in seconds.'
              )}
            </p>
          </div>

          {/* Download Action + Install Steps */}
          <div className="space-y-8 p-6 sm:p-10">
            <div className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-blue-200/80 bg-blue-50/60 p-6 dark:border-blue-900/70 dark:bg-blue-950/30 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#0A2463] text-[#3DDC84] shadow-md">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M17.523 15.341a.999.999 0 1 1 0-1.998.999.999 0 0 1 0 1.998m-11.046 0a.999.999 0 1 1 0-1.998.999.999 0 0 1 0 1.998m11.405-6.02 1.997-3.46a.416.416 0 0 0-.152-.567.416.416 0 0 0-.568.152L17.136 8.95C15.612 8.257 13.867 7.868 12 7.868s-3.612.389-5.136 1.082L4.841 5.446a.416.416 0 0 0-.568-.152.416.416 0 0 0-.152.567l1.997 3.46C2.688 11.186.343 14.658 0 18.761h24c-.344-4.103-2.688-7.575-6.118-9.44" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-lg font-bold text-[#0D1117] dark:text-white">
                    HUBA for Android (v1.0.0)
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    Direct APK · Android 8.0+ · Free download
                  </p>
                </div>
              </div>

              <a
                href={APK_DOWNLOAD_URL}
                download="HUBA-v1.0.apk"
                onClick={() => setDownloaded(true)}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#2563EB] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition-all hover:bg-[#1D4ED8] sm:w-auto"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="text-[#3DDC84]">
                  <path d="M17.523 15.341a.999.999 0 1 1 0-1.998.999.999 0 0 1 0 1.998m-11.046 0a.999.999 0 1 1 0-1.998.999.999 0 0 1 0 1.998m11.405-6.02 1.997-3.46a.416.416 0 0 0-.152-.567.416.416 0 0 0-.568.152L17.136 8.95C15.612 8.257 13.867 7.868 12 7.868s-3.612.389-5.136 1.082L4.841 5.446a.416.416 0 0 0-.568-.152.416.416 0 0 0-.152.567l1.997 3.46C2.688 11.186.343 14.658 0 18.761h24c-.344-4.103-2.688-7.575-6.118-9.44" />
                </svg>
                Download Android APK
              </a>
            </div>

            {downloaded && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <div>
                  <p className="font-bold">Download started!</p>
                  <p className="mt-0.5">
                    Tap the downloaded file on your phone, allow <strong>Install unknown apps</strong>
                    , then open HUBA{user ? ` and sign in with ${user.email}` : ''}.
                  </p>
                </div>
              </motion.div>
            )}

            {/* 3 Simple Steps */}
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                {
                  step: '01',
                  title: 'Download APK',
                  desc: 'Tap Download Android APK above to save HUBA-v1.0.apk to your phone.',
                },
                {
                  step: '02',
                  title: 'Install Safely',
                  desc: 'Open the file from Downloads and allow installing from your browser.',
                },
                {
                  step: '03',
                  title: 'Sign In & Log',
                  desc: user
                    ? `Open HUBA and sign in with ${user.email} to start tracking expenses.`
                    : 'Open HUBA and sign in with the account you created on our Sign Up page.',
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-slate-100 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-900/50"
                >
                  <span className="font-mono text-xs font-bold text-[#2563EB]">{item.step}</span>
                  <h3 className="mt-2 text-sm font-bold text-[#0D1117] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
                Verified direct build from the HUBA team
              </span>
              <button
                type="button"
                onClick={() => navigate('/how-to-use')}
                className="inline-flex items-center gap-1.5 font-semibold text-[#2563EB] hover:underline"
              >
                <BookOpen className="h-3.5 w-3.5" />
                View Video &amp; Screenshot Guide
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
