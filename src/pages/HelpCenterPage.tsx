import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, Clock, Send, CheckCircle2, LifeBuoy } from 'lucide-react';

const INQUIRY_TOPICS = [
  'General Question',
  'APK Installation Help',
  'Account & Sign-In Help',
  'Bug Report',
  'Feature Request',
];

export const HelpCenterPage: React.FC = () => {
  const [topic, setTopic] = useState(INQUIRY_TOPICS[0]);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sentTicket, setSentTicket] = useState<string | null>(null);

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
    <div className="px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Direct Support Channels */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-[#2563EB]">
              <LifeBuoy className="h-3.5 w-3.5" />
              Help Center
            </span>
            <h1 className="mt-2 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0D1117] dark:text-white sm:text-5xl">
              How can we help{' '}
              <span className="text-slate-400 dark:text-slate-500">you today?</span>
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Need help installing the HUBA APK, signing in with your account, or reporting a bug?
              Send us an inquiry and our team will get back to you quickly.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3.5 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-[#091124]">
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
                    Direct replies from the HUBA team
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-[#091124]">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-300">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    WhatsApp Support Desk
                  </p>
                  <p className="text-sm font-bold text-[#0D1117] dark:text-white">
                    +256 700 123 456
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Placeholder line — update with your active number
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-[#091124]">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Response Time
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
          </motion.div>

          {/* Right: Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-[#091124] sm:p-8">
              <h2 className="text-xl font-bold text-[#0D1117] dark:text-white">
                Submit an Inquiry
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Select a topic below and tell us what you need help with.
              </p>

              <form onSubmit={handleInquiry} className="mt-5 space-y-4">
                <div>
                  <label className="mb-2 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                    Topic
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
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your question, phone model (if reporting a bug), or suggestion..."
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
                  Send Message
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
                        <p className="font-bold">Ticket #{sentTicket} received</p>
                        <p className="mt-0.5">
                          Thanks for contacting HUBA Help Center about <strong>{topic}</strong>. We
                          will reply to your email shortly.
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
