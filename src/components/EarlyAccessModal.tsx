import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Smartphone, Bell, CheckCircle2, Download, ShieldCheck } from 'lucide-react';

interface EarlyAccessModalProps {
  open: boolean;
  onClose: () => void;
}

const APK_DOWNLOAD_URL = '/downloads/HUBA-v1.0.apk';

export const EarlyAccessModal: React.FC<EarlyAccessModalProps> = ({ open, onClose }) => {
  const [downloaded, setDownloaded] = useState(false);
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setJoined(true);
    setEmail('');
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#040E26]/70 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#081022]"
          >
            {/* Header */}
            <div className="log-app-header relative px-6 py-6 text-white">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
              >
                <X className="h-4 w-4" />
              </button>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-blue-100">
                <Smartphone className="h-3 w-3" />
                Android Direct Build · v1.0.0
              </span>
              <h3 className="mt-3 font-display text-3xl font-black tracking-tight">
                Download HUBA APK
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-blue-100/90">
                Install HUBA directly on your Android phone right now while we prepare for Google
                Play &amp; App Store release.
              </p>
            </div>

            <div className="space-y-5 p-6">
              {/* Primary Direct APK Download Button */}
              <div>
                <a
                  href={APK_DOWNLOAD_URL}
                  download="HUBA-v1.0.apk"
                  onClick={() => setDownloaded(true)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition-all hover:bg-[#1D4ED8] active:scale-[0.98]"
                >
                  <Download className="h-4 w-4" />
                  Download HUBA-v1.0.apk
                </a>

                <div className="mt-3 flex items-center justify-center gap-4 text-[11px] text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                    Android 8.0+
                  </span>
                  <span>·</span>
                  <span>Free Pre-Store Release</span>
                </div>

                {downloaded && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-3 rounded-xl border border-blue-200 bg-blue-50 p-3 text-xs text-[#0A2463] dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-200"
                  >
                    <p className="font-bold">Download started!</p>
                    <p className="mt-0.5 text-[11px] leading-relaxed">
                      Open the downloaded APK file and allow <strong>Install unknown apps</strong>{' '}
                      if Android prompts you.
                    </p>
                  </motion.div>
                )}
              </div>

              {/* Quick 3-step install note */}
              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4 text-xs dark:border-slate-800 dark:bg-slate-900/60">
                <p className="font-bold text-[#0D1117] dark:text-white">How to install the APK:</p>
                <ol className="mt-2 list-decimal space-y-1 pl-4 text-[11px] text-slate-600 dark:text-slate-300">
                  <li>Tap <strong>Download HUBA-v1.0.apk</strong> above.</li>
                  <li>Open the file from your browser downloads or Files app.</li>
                  <li>Allow install from this source, tap <strong>Install</strong>, and start logging!</li>
                </ol>
              </div>

              {/* Optional Store Launch / iOS Notification */}
              <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
                <p className="mb-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
                  On iPhone or want a Play Store / App Store alert?
                </p>
                {joined ? (
                  <div className="flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    You’re on the list! We’ll email you on store launch.
                  </div>
                ) : (
                  <form onSubmit={handleJoin} className="flex gap-2">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none focus:border-[#2563EB] focus:bg-white dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#0A1020] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2563EB] dark:bg-slate-800 dark:hover:bg-[#2563EB]"
                    >
                      <Bell className="h-3.5 w-3.5" />
                      Notify Me
                    </button>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
