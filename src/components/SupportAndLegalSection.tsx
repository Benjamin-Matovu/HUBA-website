import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Phone,
  Clock,
  Send,
  CheckCircle2,
  ShieldCheck,
  FileText,
  Headphones,
} from 'lucide-react';
import { LEGAL_CONTENT } from '../data/logData';

const INQUIRY_TOPICS = [
  'General Question',
  'APK Installation Help',
  'Bug Report',
  'Feature Request',
  'Store Launch & Partnerships',
];

export const SupportAndLegalSection: React.FC = () => {
  const [topic, setTopic] = useState(INQUIRY_TOPICS[0]);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sentTicket, setSentTicket] = useState<string | null>(null);

  const [legalTab, setLegalTab] = useState<'terms' | 'privacy'>('terms');

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !message.trim()) return;
    const ticketId = `HUBA-${Math.floor(10000 + Math.random() * 90000)}`;
    setSentTicket(ticketId);
    setFullName('');
    setEmail('');
    setMessage('');
  };

  return (
    <>
      {/* CUSTOMER CARE & INQUIRIES */}
      <section
        id="support"
        className="relative border-t border-slate-200/80 bg-white/75 px-4 py-16 dark:border-slate-800/80 dark:bg-[#050A17]/80 sm:px-6 lg:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left: Direct Support Channels */}
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-[#2563EB]">
                <Headphones className="h-3.5 w-3.5" />
                {'{0005}'} · Customer Care
              </span>
              <h2 className="mt-2 font-display text-4xl font-black tracking-tight text-[#0D1117] dark:text-white sm:text-5xl">
                Questions or feedback?{' '}
                <span className="text-slate-400 dark:text-slate-500">We’re right here.</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Need help installing the preview build, spotted a bug, or want to suggest a feature
                for HUBA? Reach our customer care team directly.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-3.5 rounded-2xl border border-slate-200/90 bg-white p-4 dark:border-slate-800 dark:bg-[#091124]">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB] dark:bg-blue-950/60 dark:text-blue-300">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Support Email
                    </p>
                    <a
                      href="mailto:support@hubafinance.app"
                      className="text-sm font-bold text-[#0D1117] hover:text-[#2563EB] dark:text-white"
                    >
                      support@hubafinance.app
                    </a>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      For account help, bugs &amp; inquiries
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl border border-slate-200/90 bg-white p-4 dark:border-slate-800 dark:bg-[#091124]">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-300">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      WhatsApp &amp; Care Desk
                    </p>
                    <p className="text-sm font-bold text-[#0D1117] dark:text-white">
                      +256 700 123 456
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Placeholder line — update with your active number
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl border border-slate-200/90 bg-white p-4 dark:border-slate-800 dark:bg-[#091124]">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Response Window
                    </p>
                    <p className="text-sm font-bold text-[#0D1117] dark:text-white">
                      Mon – Sat · Under 24 Hours
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      East Africa Time (EAT, UTC+3)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-[#091124] sm:p-8">
                <h3 className="text-xl font-bold text-[#0D1117] dark:text-white">
                  Submit an Inquiry
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Choose a topic and tell us how we can help.
                </p>

                <form onSubmit={handleInquiry} className="mt-5 space-y-4">
                  {/* Topic Selector */}
                  <div>
                    <label className="mb-2 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                      Inquiry Topic
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {INQUIRY_TOPICS.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setTopic(t)}
                          className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                            topic === t
                              ? 'bg-[#2563EB] text-white shadow-sm'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Alex Mukasa"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[#2563EB] focus:bg-white dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[#2563EB] focus:bg-white dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe your question, device model (if reporting a bug), or suggestion..."
                      className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[#2563EB] focus:bg-white dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.015 }}
                    whileTap={{ scale: 0.985 }}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-colors hover:bg-[#1D4ED8]"
                  >
                    <Send className="h-4 w-4" />
                    Send to HUBA Customer Care
                  </motion.button>

                  <AnimatePresence>
                    {sentTicket && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex items-start gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        <div>
                          <p className="font-bold">Inquiry received · Ticket #{sentTicket}</p>
                          <p className="mt-0.5">
                            Thanks for reaching out about <strong>{topic}</strong>. Our care team
                            will reply to your email shortly.
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TERMS & CONDITIONS + PRIVACY POLICY HUB */}
      <section id="legal" className="relative px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#2563EB]">
                {'{0006}'} · Transparency &amp; Policies
              </span>
              <h2 className="mt-2 font-display text-4xl font-black tracking-tight text-[#0D1117] dark:text-white sm:text-5xl">
                Terms &amp; Privacy{' '}
                <span className="text-slate-400 dark:text-slate-500">in plain English.</span>
              </h2>
            </div>
            <span className="font-mono text-xs text-slate-400">
              Last updated: {LEGAL_CONTENT.lastUpdated}
            </span>
          </div>

          {/* Segmented Tab Switcher */}
          <div className="mt-8 inline-flex rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm dark:border-slate-800 dark:bg-[#091124]">
            <button
              type="button"
              onClick={() => setLegalTab('terms')}
              className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all ${
                legalTab === 'terms'
                  ? 'bg-[#0A2463] text-white shadow-sm dark:bg-[#2563EB]'
                  : 'text-slate-600 hover:text-[#0D1117] dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <FileText className="h-4 w-4" />
              Terms &amp; Conditions
            </button>
            <button
              type="button"
              onClick={() => setLegalTab('privacy')}
              className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all ${
                legalTab === 'privacy'
                  ? 'bg-[#0A2463] text-white shadow-sm dark:bg-[#2563EB]'
                  : 'text-slate-600 hover:text-[#0D1117] dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <ShieldCheck className="h-4 w-4" />
              Privacy Policy
            </button>
          </div>

          {/* Animated Legal Document Card */}
          <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#091124] sm:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={legalTab}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="grid gap-6 md:grid-cols-2"
              >
                {(legalTab === 'terms' ? LEGAL_CONTENT.terms : LEGAL_CONTENT.privacy).map(
                  (clause) => (
                    <div
                      key={clause.heading}
                      className="rounded-2xl border border-slate-100 bg-slate-50/70 p-5 dark:border-slate-800/70 dark:bg-slate-900/40"
                    >
                      <h3 className="text-sm font-bold text-[#0D1117] dark:text-white">
                        {clause.heading}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-[13px]">
                        {clause.body}
                      </p>
                    </div>
                  ),
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </>
  );
};
