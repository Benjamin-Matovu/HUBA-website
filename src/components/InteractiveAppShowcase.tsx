import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  TrendingUp,
  ArrowUpRight,
  ArrowDownLeft,
  ArrowLeftRight,
  Home,
  Wallet,
  BarChart3,
  Plus,
  RefreshCw,
  Sun,
  Moon,
  Sparkles,
  MoreVertical,
} from 'lucide-react';
import {
  INITIAL_TRANSACTIONS,
  MONTHLY_CHART_DATA,
  Transaction,
} from '../data/logData';

interface InteractiveAppShowcaseProps {
  globalDarkMode: boolean;
}

const formatUGX = (value: number) => {
  const abs = Math.abs(value).toLocaleString('en-UG');
  return `${value < 0 ? '-' : ''}UGX ${abs}`;
};

export const InteractiveAppShowcase: React.FC<InteractiveAppShowcaseProps> = ({
  globalDarkMode,
}) => {
  const [phoneDark, setPhoneDark] = useState(true);
  const [activeTab, setActiveTab] = useState<'home' | 'insights'>('home');
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [balance, setBalance] = useState<number>(1401000);
  const [quickAddOpen, setQuickAddOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('Coffee & Lunch');
  const [newAmount, setNewAmount] = useState('18000');
  const [newType, setNewType] = useState<'expense' | 'income'>('expense');

  // Sync initial preference if user toggles page theme
  React.useEffect(() => {
    setPhoneDark(globalDarkMode);
  }, [globalDarkMode]);

  const handleQuickLog = (e: React.FormEvent) => {
    e.preventDefault();
    const numeric = parseInt(newAmount.replace(/[^0-9]/g, ''), 10);
    if (!numeric || !newTitle.trim()) return;

    const signed = newType === 'expense' ? -numeric : numeric;
    const item: Transaction = {
      id: `tx-${Date.now()}`,
      title: newTitle.trim(),
      category: newType === 'expense' ? 'Quick Log' : 'Deposit',
      time: 'Just now',
      amount: signed,
      type: newType,
    };

    setTransactions((prev) => [item, ...prev]);
    setBalance((prev) => prev + signed);
    setQuickAddOpen(false);
    setNewTitle('');
    setNewAmount('25000');
  };

  return (
    <section id="showcase" className="relative px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Swiss Editorial 3-Column Stage (Slava Kornilov inspired + real HUBA app UI) */}
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* LEFT EDITORIAL COLUMN — Clear Visual Hierarchy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-between lg:col-span-4"
          >
            <div>
              {/* Level 1: Eyebrow */}
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#2563EB]">
                Live App Walkthrough
              </p>

              {/* Level 2: Primary Headline (Montserrat Bold, clear contrast) */}
              <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.1] tracking-[-0.025em] text-[#0D1117] dark:text-white sm:text-4xl">
                Automated Expense
                <span className="mt-1 block text-slate-400 dark:text-slate-500">
                  Clarity &amp; Control
                </span>
              </h2>

              {/* Level 3: Concise Lead Copy */}
              <p className="mt-4 text-sm font-medium leading-relaxed text-slate-600 dark:text-slate-300">
                Test the real HUBA interface right here before installing.
              </p>

              {/* Level 4: Scannable Action Steps */}
              <ul className="mt-5 space-y-2.5 border-l-2 border-blue-500/30 pl-4 text-xs font-medium text-slate-600 dark:text-slate-300">
                <li>
                  <strong className="font-bold text-[#0D1117] dark:text-white">Tap +</strong> inside
                  the phone to log a test expense or deposit
                </li>
                <li>
                  <strong className="font-bold text-[#0D1117] dark:text-white">
                    Switch themes
                  </strong>{' '}
                  between Dark &amp; Light mode instantly
                </li>
                <li>
                  <strong className="font-bold text-[#0D1117] dark:text-white">
                    Open Insights
                  </strong>{' '}
                  to compare budget vs actual spend
                </li>
              </ul>
            </div>

            {/* Level 5: Primary vs Secondary CTA Hierarchy */}
            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setActiveTab((t) => (t === 'home' ? 'insights' : 'home'))}
                className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-blue-600/25 transition-colors hover:bg-[#1D4ED8]"
              >
                <BarChart3 className="h-3.5 w-3.5" />
                {activeTab === 'home' ? 'Open Insights View' : 'Back to Wallet Home'}
              </button>

              <button
                type="button"
                onClick={() => setPhoneDark((d) => !d)}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 shadow-sm transition-all hover:border-blue-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                {phoneDark ? (
                  <>
                    <Sun className="h-3.5 w-3.5 text-amber-400" />
                    Preview Light App
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5 text-[#2563EB]" />
                    Preview Dark App
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* CENTER COLUMN: Authentic Interactive HUBA Mobile App Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center lg:col-span-4"
          >
            <div className="relative w-[312px] rounded-[46px] border-[7px] border-[#0A0D12] bg-[#0A0D12] p-1 shadow-[0_32px_70px_-15px_rgba(4,14,38,0.45)] ring-1 ring-slate-700/40 sm:w-[328px]">
              {/* Phone Screen */}
              <div
                className={`relative h-[645px] overflow-hidden rounded-[39px] transition-colors duration-300 ${
                  phoneDark ? 'bg-[#04070E] text-white' : 'bg-white text-[#0F172A]'
                }`}
              >
                {/* TOP GRADIENT HEADER (Matches HUBA real app screenshot!) */}
                <div className="log-app-header relative rounded-b-[30px] px-4 pb-5 pt-3 text-white">
                  {/* Status Bar */}
                  <div className="mb-3 flex items-center justify-between px-1 text-[10px] font-semibold text-white/85">
                    <span>4:55</span>
                    <div className="h-4 w-20 rounded-full bg-black/80" />
                    <span>5G · 96%</span>
                  </div>

                  {/* App Top Bar: Avatar | Insights Pill | Menu */}
                  <div className="flex items-center justify-between">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full border border-emerald-400/70 bg-gradient-to-br from-blue-400 to-indigo-700 text-[11px] font-bold">
                      BJ
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setActiveTab((prev) => (prev === 'home' ? 'insights' : 'home'))
                      }
                      className="flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold backdrop-blur-md transition-colors hover:bg-white/20"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-blue-200" />
                      <span>{activeTab === 'home' ? 'Insights' : 'Wallet'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPhoneDark((d) => !d)}
                      aria-label="Toggle Phone Theme"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/10 transition-colors hover:bg-white/20"
                    >
                      <MoreVertical className="h-4 w-4 text-white/90" />
                    </button>
                  </div>

                  {/* Balance Display */}
                  <div className="mt-4 text-center">
                    <p className="text-[11px] font-medium text-blue-200/80">Balance</p>
                    <motion.p
                      key={balance}
                      initial={{ scale: 0.94, opacity: 0.7 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                      className="mt-0.5 text-[28px] font-bold tracking-tight text-white"
                    >
                      UGX {balance.toLocaleString('en-UG')}
                    </motion.p>
                    <div className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-white/12 px-2.5 py-0.5 text-[10px] font-medium text-blue-100 backdrop-blur-sm">
                      <TrendingUp className="h-3 w-3 text-blue-200" />
                      <span>100.00% this month</span>
                    </div>
                  </div>

                  {/* Stacked Blue Glass HUBA Cards (just like user's screenshot!) */}
                  <div className="relative mt-5 h-[96px]">
                    <div className="mx-auto h-8 w-[82%] rounded-t-2xl bg-blue-400/20" />
                    <div className="mx-auto -mt-5 h-8 w-[90%] rounded-t-2xl bg-blue-400/35" />
                    <motion.div
                      whileHover={{ y: -4 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                      className="log-blue-card relative -mt-5 flex h-[86px] w-full flex-col justify-between rounded-2xl border border-white/25 px-4 py-3 shadow-lg"
                    >
                      <div className="flex items-center justify-between text-xs text-white/90">
                        <div className="flex items-center gap-3 font-mono text-[11px]">
                          <span>•••• 9286</span>
                          <span className="text-white/75">08/32</span>
                        </div>
                        <span className="font-display text-lg font-black italic tracking-wider text-white/95">
                          HUBA
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-[10px] text-white/75">
                        <span>Primary Expense Card</span>
                        <span className="rounded-full bg-white/20 px-2 py-0.5 text-[9px] font-semibold text-white">
                          Active
                        </span>
                      </div>
                    </motion.div>
                  </div>
                </div>

                {/* BODY CONTENT: Switch between Home Transactions & Monthly Insights */}
                <div className="px-4 pt-3.5">
                  <AnimatePresence mode="wait">
                    {activeTab === 'home' ? (
                      <motion.div
                        key="home-view"
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 16 }}
                        transition={{ duration: 0.25 }}
                      >
                        {/* Deposit / Transfer / Withdraw Buttons */}
                        <div className="flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setNewType('income');
                              setNewTitle('Mobile Deposit');
                              setNewAmount('50000');
                              setQuickAddOpen(true);
                            }}
                            className={`flex flex-1 items-center justify-center gap-1.5 rounded-full py-2.5 text-[11px] font-semibold transition-colors ${
                              phoneDark
                                ? 'bg-[#172136] text-white hover:bg-[#1E2C47]'
                                : 'bg-[#F1F4F9] text-[#0F172A] hover:bg-slate-200/80'
                            }`}
                          >
                            <ArrowUpRight className="h-3.5 w-3.5" />
                            Deposit
                          </button>

                          <button
                            type="button"
                            onClick={() => setActiveTab('insights')}
                            aria-label="Transfer or Insights"
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${
                              phoneDark
                                ? 'bg-[#172136] text-white hover:bg-[#1E2C47]'
                                : 'bg-[#F1F4F9] text-[#0F172A] hover:bg-slate-200/80'
                            }`}
                          >
                            <ArrowLeftRight className="h-3.5 w-3.5" />
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setNewType('expense');
                              setNewTitle('Quick Expense');
                              setNewAmount('25000');
                              setQuickAddOpen(true);
                            }}
                            className={`flex flex-1 items-center justify-center gap-1.5 rounded-full py-2.5 text-[11px] font-semibold transition-colors ${
                              phoneDark
                                ? 'bg-[#172136] text-white hover:bg-[#1E2C47]'
                                : 'bg-[#F1F4F9] text-[#0F172A] hover:bg-slate-200/80'
                            }`}
                          >
                            <ArrowDownLeft className="h-3.5 w-3.5" />
                            Withdraw
                          </button>
                        </div>

                        {/* Recent Transactions */}
                        <div className="mt-4 flex items-center justify-between">
                          <h3 className="text-sm font-bold">Recent Transactions</h3>
                          <span className="text-[11px] font-medium text-slate-400">
                            {transactions.length} items
                          </span>
                        </div>

                        <div className="mt-2.5 max-h-[188px] space-y-2.5 overflow-y-auto pb-14 pr-1">
                          {transactions.slice(0, 4).map((tx) => (
                            <motion.div
                              key={tx.id}
                              layout
                              initial={{ opacity: 0, y: -8 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="flex items-center justify-between"
                            >
                              <div className="flex items-center gap-2.5">
                                <div
                                  className={`flex h-9 w-9 items-center justify-center rounded-full ${
                                    phoneDark ? 'bg-[#161F36]' : 'bg-[#F3F5FA]'
                                  }`}
                                >
                                  {tx.type === 'transfer' ? (
                                    <ArrowLeftRight className="h-4 w-4 text-slate-400" />
                                  ) : (
                                    <RefreshCw className="h-4 w-4 text-indigo-400" />
                                  )}
                                </div>
                                <div>
                                  <p className="text-xs font-semibold leading-tight">{tx.title}</p>
                                  <p className="text-[10px] text-slate-400">{tx.time}</p>
                                </div>
                              </div>
                              <span
                                className={`text-xs font-semibold tabular-nums ${
                                  tx.amount < 0
                                    ? 'text-rose-500'
                                    : tx.type === 'transfer'
                                      ? 'text-[#3B82F6]'
                                      : 'text-emerald-500'
                                }`}
                              >
                                {formatUGX(tx.amount)}
                              </span>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="insights-view"
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -16 }}
                        transition={{ duration: 0.25 }}
                      >
                        {/* Slava Kornilov inspired dual-bar hatched + solid cobalt chart */}
                        <div className="flex items-baseline justify-between">
                          <div>
                            <p className="text-sm font-bold">Monthly Activity</p>
                            <p className="text-[10px] text-slate-400">Budget vs Actual Spend</p>
                          </div>
                          <span className="font-mono text-xs font-bold text-[#2563EB]">
                            -14.2% spend
                          </span>
                        </div>

                        <div className="mt-4 flex h-[155px] items-end justify-between gap-2 border-b border-slate-200/70 pb-2 dark:border-slate-800">
                          {MONTHLY_CHART_DATA.map((bar, idx) => (
                            <div
                              key={bar.month}
                              className="flex flex-1 flex-col items-center gap-1.5"
                            >
                              <div className="flex h-[120px] items-end gap-1">
                                <motion.div
                                  initial={{ height: 0 }}
                                  animate={{ height: `${bar.budget}%` }}
                                  transition={{
                                    duration: 0.55,
                                    delay: idx * 0.05,
                                    ease: [0.22, 1, 0.36, 1],
                                  }}
                                  className="bar-hatched w-2.5 rounded-t-md border border-slate-300/60 dark:border-slate-700"
                                />
                                <motion.div
                                  initial={{ height: 0 }}
                                  animate={{ height: `${bar.actual}%` }}
                                  transition={{
                                    duration: 0.6,
                                    delay: 0.08 + idx * 0.05,
                                    ease: [0.22, 1, 0.36, 1],
                                  }}
                                  className="w-2.5 rounded-t-md bg-[#2563EB]"
                                />
                              </div>
                              <span className="text-[9px] font-medium text-slate-400">
                                {bar.month}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="mt-3 flex items-center justify-between text-[10px] text-slate-400">
                          <span className="flex items-center gap-1.5">
                            <span className="bar-hatched inline-block h-2.5 w-2.5 rounded-sm border border-slate-400/50" />
                            Planned Budget
                          </span>
                          <span className="flex items-center gap-1.5">
                            <span className="inline-block h-2.5 w-2.5 rounded-sm bg-[#2563EB]" />
                            Logged Spend
                          </span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Quick Log Overlay inside the Phone */}
                <AnimatePresence>
                  {quickAddOpen && (
                    <motion.div
                      initial={{ y: '100%' }}
                      animate={{ y: 0 }}
                      exit={{ y: '100%' }}
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className={`absolute inset-x-0 bottom-0 z-30 rounded-t-3xl border-t p-4 shadow-2xl ${
                        phoneDark
                          ? 'border-slate-700 bg-[#0D1528] text-white'
                          : 'border-slate-200 bg-white text-slate-900'
                      }`}
                    >
                      <div className="mb-3 flex items-center justify-between">
                        <span className="text-xs font-bold">Quick Log Transaction</span>
                        <button
                          type="button"
                          onClick={() => setQuickAddOpen(false)}
                          className="text-[11px] font-semibold text-slate-400 hover:text-[#2563EB]"
                        >
                          Close
                        </button>
                      </div>
                      <form onSubmit={handleQuickLog} className="space-y-2.5">
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => setNewType('expense')}
                            className={`rounded-lg py-1.5 text-[11px] font-semibold ${
                              newType === 'expense'
                                ? 'bg-rose-500 text-white'
                                : 'bg-slate-200/70 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                            }`}
                          >
                            Expense (-)
                          </button>
                          <button
                            type="button"
                            onClick={() => setNewType('income')}
                            className={`rounded-lg py-1.5 text-[11px] font-semibold ${
                              newType === 'income'
                                ? 'bg-emerald-500 text-white'
                                : 'bg-slate-200/70 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                            }`}
                          >
                            Deposit (+)
                          </button>
                        </div>
                        <input
                          type="text"
                          value={newTitle}
                          onChange={(e) => setNewTitle(e.target.value)}
                          placeholder="Label (e.g. Subscriptions)"
                          className={`w-full rounded-xl border px-3 py-2 text-xs outline-none focus:border-[#2563EB] ${
                            phoneDark
                              ? 'border-slate-700 bg-slate-900 text-white'
                              : 'border-slate-200 bg-slate-50 text-slate-900'
                          }`}
                        />
                        <input
                          type="number"
                          value={newAmount}
                          onChange={(e) => setNewAmount(e.target.value)}
                          placeholder="Amount in UGX"
                          className={`w-full rounded-xl border px-3 py-2 text-xs outline-none focus:border-[#2563EB] ${
                            phoneDark
                              ? 'border-slate-700 bg-slate-900 text-white'
                              : 'border-slate-200 bg-slate-50 text-slate-900'
                          }`}
                        />
                        <button
                          type="submit"
                          className="w-full rounded-xl bg-[#2563EB] py-2 text-xs font-bold text-white shadow-md hover:bg-[#1D4ED8]"
                        >
                          Save to HUBA
                        </button>
                      </form>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Floating + Action Button (Matches real HUBA app!) */}
                {activeTab === 'home' && (
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.92 }}
                    onClick={() => setQuickAddOpen(true)}
                    aria-label="Add transaction"
                    className="absolute bottom-[74px] right-4 z-20 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#2563EB] text-white shadow-lg shadow-blue-600/40 transition-colors hover:bg-[#1D4ED8]"
                  >
                    <Plus className="h-5 w-5" />
                  </motion.button>
                )}

                {/* Floating Pill Bottom Navigation (Matches real HUBA app!) */}
                <div className="absolute inset-x-3 bottom-3 z-20">
                  <div
                    className={`flex items-center justify-between rounded-full border px-2 py-1.5 shadow-lg backdrop-blur-md ${
                      phoneDark
                        ? 'border-white/10 bg-[#10182B]/90'
                        : 'border-slate-200/90 bg-white/95'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveTab('home')}
                      className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[11px] font-semibold transition-colors ${
                        activeTab === 'home'
                          ? phoneDark
                            ? 'bg-[#2A4A8A] text-white'
                            : 'bg-blue-50 text-[#2563EB]'
                          : 'text-slate-400'
                      }`}
                    >
                      <Home className="h-3.5 w-3.5" />
                      {activeTab === 'home' && <span>Home</span>}
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('home')}
                      aria-label="Wallets"
                      className="p-2 text-slate-400 transition-colors hover:text-[#2563EB]"
                    >
                      <Wallet className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('insights')}
                      aria-label="Analytics"
                      className={`flex items-center gap-1.5 rounded-full px-3 py-2 text-[11px] font-semibold transition-colors ${
                        activeTab === 'insights'
                          ? phoneDark
                            ? 'bg-[#2A4A8A] text-white'
                            : 'bg-blue-50 text-[#2563EB]'
                          : 'text-slate-400'
                      }`}
                    >
                      <BarChart3 className="h-3.5 w-3.5" />
                      {activeTab === 'insights' && <span>Insights</span>}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT EDITORIAL COLUMN — Scannable Hierarchy Cards + Animated Cluster */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="flex flex-col justify-between gap-6 lg:col-span-4"
          >
            <div className="space-y-6">
              <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-5 shadow-sm dark:border-slate-800 dark:bg-[#091124]/80">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#2563EB]">
                  Why HUBA Works
                </p>
                <h3 className="mt-1.5 text-base font-bold text-[#0D1117] dark:text-white">
                  One Calm Screen for Every Shilling
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  HUBA replaces messy notebooks and cluttered spreadsheets with one clear view of
                  your balances and spending.
                </p>
              </div>

              {/* Animated 4-circle geometric cluster */}
              <div className="flex items-center justify-center py-1">
                <motion.div
                  whileHover={{ rotate: 45 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 16 }}
                  className="grid grid-cols-2 gap-2.5"
                >
                  <span className="h-7 w-7 rounded-full bg-[#0A2463] dark:bg-blue-400" />
                  <span className="h-7 w-7 rounded-full bg-[#2563EB]" />
                  <span className="h-7 w-7 rounded-full bg-[#2563EB]" />
                  <span className="h-7 w-7 rounded-full bg-[#0D1117] dark:bg-white" />
                </motion.div>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-5 shadow-sm dark:border-slate-800 dark:bg-[#091124]/80">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#2563EB]">
                  Zero Friction
                </p>
                <h3 className="mt-1.5 text-base font-bold text-[#0D1117] dark:text-white">
                  Designed for Daily Speed
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  Log any transaction in two taps, keep recurring bills visible, and stay in
                  complete control—no bank credentials needed.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
