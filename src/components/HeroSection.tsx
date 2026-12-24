import React, { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Zap, Fingerprint, Lock } from 'lucide-react';
import { HERO_WALLET_CARDS } from '../data/logData';
import { useRouter } from '../context/RouterContext';

interface HeroSectionProps {
  darkMode: boolean;
  onToggleDark: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ darkMode, onToggleDark }) => {
  const { navigate } = useRouter();
  const [activeCardId, setActiveCardId] = useState<string | null>(null);
  const [slotHovered, setSlotHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  const badgeX = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const badgeY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);
  const toggleX = useTransform(smoothX, [-0.5, 0.5], [10, -10]);
  const toggleY = useTransform(smoothY, [-0.5, 0.5], [8, -8]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      className="relative px-4 pb-16 pt-6 sm:px-6 lg:px-8 lg:pb-24 lg:pt-8"
    >
      {/* Framed Tactile Editorial Hero Stage */}
      <div className="canvas-grain relative mx-auto max-w-6xl overflow-hidden rounded-[28px] border border-slate-200/90 bg-[#F7F8FA] px-5 pb-12 pt-10 shadow-tactile transition-colors duration-500 dark:border-slate-800/90 dark:bg-[#060C1B] sm:px-10 sm:pb-14 sm:pt-12 lg:px-14 lg:pb-16 lg:pt-14">
        {/* Ambient radial glow in HUBA cobalt blue */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 left-1/2 h-80 w-[640px] -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl dark:bg-blue-600/20"
        />

        {/* Main Interleaved Hero Composition */}
        <div className="relative z-10 mx-auto max-w-4xl py-2 sm:py-6">
          {/* TOP-RIGHT: Tactile 3D Toggle Switch */}
          <motion.button
            type="button"
            onClick={onToggleDark}
            style={{ x: toggleX, y: toggleY }}
            initial={{ opacity: 0, scale: 0.7, rotate: -22 }}
            animate={{ opacity: 1, scale: 1, rotate: -14 }}
            whileHover={{ scale: 1.07, rotate: -10 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.25 }}
            title="Click to toggle HUBA Light / Dark Mode"
            className="group absolute -top-2 right-0 z-30 hidden cursor-pointer items-center rounded-full border-4 border-white bg-gradient-to-r from-[#2563EB] to-[#0A2463] p-1.5 shadow-tactile dark:border-slate-800 dark:from-[#10B981] dark:to-[#059669] sm:right-4 sm:top-2 md:flex"
          >
            <div className="relative flex h-11 w-24 items-center">
              <span className="pointer-events-none pl-2.5 font-mono text-[9px] font-bold uppercase tracking-wider text-white/90">
                {darkMode ? 'DARK' : 'LIGHT'}
              </span>
              <motion.span
                layout
                transition={{ type: 'spring', stiffness: 500, damping: 28 }}
                className={`absolute h-9 w-9 rounded-full bg-white shadow-lg ${
                  darkMode ? 'right-1' : 'left-1'
                }`}
              />
            </div>
          </motion.button>

          {/* 3-LINE MASSIVE CONDENSED DISPLAY HEADLINE */}
          <div className="relative flex flex-col items-center text-center">
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="font-hero text-[68px] font-black leading-[0.88] tracking-[-0.03em] text-[#0D1117] dark:text-white sm:text-[96px] lg:text-[124px]"
            >
              Finances
            </motion.h1>

            {/* Line 2: Interleaved with Fanned Wallet Slot on the left */}
            <div className="relative mt-1 flex w-full flex-col items-center justify-center gap-6 md:mt-2 md:flex-row md:items-center md:justify-center md:gap-7">
              <motion.div
                initial={{ opacity: 0, scale: 0.88, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => setSlotHovered(true)}
                onMouseLeave={() => {
                  setSlotHovered(false);
                  setActiveCardId(null);
                }}
                className="relative mt-20 flex h-[78px] w-[250px] shrink-0 items-center justify-center sm:mt-20 sm:w-[270px] md:mt-2"
              >
                <div className="pointer-events-auto absolute inset-0 flex items-center justify-center">
                  {HERO_WALLET_CARDS.map((card, idx) => {
                    const isActive = activeCardId === card.id;
                    const fanBoost = slotHovered ? 1.15 : 1;
                    return (
                      <motion.div
                        key={card.id}
                        onMouseEnter={() => setActiveCardId(card.id)}
                        onClick={() =>
                          setActiveCardId((prev) => (prev === card.id ? null : card.id))
                        }
                        initial={{ opacity: 0, y: 30, rotate: 0, scale: 0.85 }}
                        animate={{
                          opacity: 1,
                          x: card.x * (slotHovered ? 0.62 : 0.54),
                          y: isActive ? card.y - 34 : card.y * fanBoost - 10,
                          rotate: isActive ? card.rotate * 0.35 : card.rotate * fanBoost,
                          scale: isActive ? 1.09 : 1,
                          zIndex: isActive ? 30 : card.zIndex,
                        }}
                        transition={{
                          type: 'spring',
                          stiffness: 290,
                          damping: 22,
                          delay: 0.2 + idx * 0.05,
                        }}
                        style={{
                          background: card.bg,
                          color: card.textColor,
                        }}
                        className="absolute h-[84px] w-[126px] cursor-pointer select-none overflow-hidden rounded-2xl border border-white/25 p-2.5 text-left shadow-card sm:h-[92px] sm:w-[138px]"
                      >
                        <div className="flex items-center justify-between text-[10px] font-bold">
                          <span
                            className={
                              card.id === 'log-main'
                                ? 'font-display text-sm italic tracking-wide'
                                : ''
                            }
                          >
                            {card.label}
                          </span>
                          <span
                            style={{ color: card.mutedColor }}
                            className="text-[8px] font-medium"
                          >
                            {card.tag}
                          </span>
                        </div>
                        <div className="mt-4 text-[11px] font-bold tracking-tight">
                          {card.amount}
                        </div>
                        <span
                          aria-hidden="true"
                          style={{ color: card.mutedColor }}
                          className="pointer-events-none absolute -bottom-3 -right-1 font-display text-3xl font-black opacity-20"
                        >
                          {card.watermark}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Recessed Dark-Rimmed Horizontal Wallet Pocket */}
                <div className="pointer-events-none relative z-20 flex h-[64px] w-full items-center justify-between overflow-hidden rounded-[20px] border-[3px] border-[#0D1117] bg-gradient-to-b from-slate-200/95 via-white/95 to-slate-100/95 px-4 shadow-tactile dark:border-slate-200 dark:from-slate-800/95 dark:via-slate-900/95 dark:to-slate-950/95">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Hover cards
                  </span>
                  <span className="rounded-full bg-[#2563EB]/10 px-2 py-0.5 font-mono text-[10px] font-bold text-[#2563EB] dark:bg-blue-500/20 dark:text-blue-300">
                    5 Wallets
                  </span>
                </div>

                {/* Playful Pointer Cursor */}
                <motion.div
                  aria-hidden="true"
                  animate={{
                    x: slotHovered ? 12 : 0,
                    y: slotHovered ? -8 : 0,
                  }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                  className="pointer-events-none absolute -bottom-6 left-12 z-30 drop-shadow-xl"
                >
                  <svg width="38" height="40" viewBox="0 0 38 40" fill="none">
                    <path
                      d="M5 4L33 17L19.5 21.5L14 35L5 4Z"
                      fill="#0D1117"
                      stroke="white"
                      strokeWidth="3.5"
                      strokeLinejoin="round"
                    />
                  </svg>
                </motion.div>
              </motion.div>

              <motion.span
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="font-hero text-[68px] font-black leading-[0.88] tracking-[-0.03em] text-[#0D1117] dark:text-white sm:text-[96px] lg:text-[124px]"
              >
                that feel
              </motion.span>
            </div>

            {/* Line 3: Accent word in HUBA Cobalt Blue + Floating 3-Tile Trust Cluster */}
            <div className="relative mt-1 flex items-center justify-center">
              <motion.span
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="bg-gradient-to-r from-[#2563EB] via-[#1D4ED8] to-[#3B82F6] bg-clip-text font-hero text-[72px] font-black leading-[0.9] tracking-[-0.03em] text-transparent sm:text-[100px] lg:text-[130px]"
              >
                effortless
              </motion.span>

              <motion.div
                style={{ x: badgeX, y: badgeY }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.35, type: 'spring', stiffness: 200, damping: 18 }}
                className="pointer-events-auto absolute -bottom-8 -right-4 hidden items-center md:-right-44 md:flex lg:-right-52"
              >
                <motion.div
                  whileHover={{ y: -8, rotate: -14 }}
                  className="flex h-16 w-16 -rotate-12 items-center justify-center rounded-2xl bg-[#0D1117] shadow-tactile ring-1 ring-white/10"
                >
                  <Zap className="h-8 w-8 fill-amber-400 text-amber-400" />
                </motion.div>

                <motion.div
                  whileHover={{ y: -10, rotate: 4 }}
                  className="z-10 -ml-4 mt-5 flex h-16 w-16 rotate-6 items-center justify-center rounded-2xl border border-white/60 bg-white/55 shadow-glass backdrop-blur-md dark:border-white/20 dark:bg-slate-900/55"
                >
                  <Fingerprint className="h-8 w-8 text-[#2563EB]" />
                </motion.div>

                <motion.div
                  whileHover={{ y: -8, rotate: -4 }}
                  className="z-20 -ml-3 mt-10 flex h-16 w-16 -rotate-6 items-center justify-center rounded-2xl bg-gradient-to-br from-[#3B82F6] to-[#0A2463] shadow-tactile ring-1 ring-white/25"
                >
                  <Lock className="h-7 w-7 text-slate-100" />
                </motion.div>
              </motion.div>
            </div>
          </div>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.32 }}
            className="mx-auto mt-6 max-w-md text-center text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:mt-7 sm:text-[15px]"
          >
            Built for everyday clarity—log expenses in seconds, keep subscriptions in check, and
            watch your balance grow effortlessly.
          </motion.p>

          {/* Singular Primary CTA: Download Android APK with Android Logo */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.42 }}
            className="mt-8 flex items-center justify-center"
          >
            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/download')}
              className="group relative flex h-13 min-w-[260px] items-center justify-center gap-2.5 overflow-hidden rounded-xl border-2 border-slate-300/80 bg-[#0A1020] px-8 py-3.5 text-sm font-semibold text-white shadow-tactile transition-colors hover:bg-[#0D1730] dark:border-blue-500/40 dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8]"
            >
              {/* Android Logo */}
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                className="shrink-0 text-[#3DDC84] dark:text-white"
              >
                <path d="M17.523 15.341a.999.999 0 1 1 0-1.998.999.999 0 0 1 0 1.998m-11.046 0a.999.999 0 1 1 0-1.998.999.999 0 0 1 0 1.998m11.405-6.02 1.997-3.46a.416.416 0 0 0-.152-.567.416.416 0 0 0-.568.152L17.136 8.95C15.612 8.257 13.867 7.868 12 7.868s-3.612.389-5.136 1.082L4.841 5.446a.416.416 0 0 0-.568-.152.416.416 0 0 0-.152.567l1.997 3.46C2.688 11.186.343 14.658 0 18.761h24c-.344-4.103-2.688-7.575-6.118-9.44" />
              </svg>
              <span>Download Android APK</span>
              <span
                aria-hidden="true"
                className="absolute right-1.5 top-1.5 h-5 w-5 transition-transform duration-300 group-hover:scale-110"
              >
                <svg viewBox="0 0 20 20" fill="none" className="h-full w-full">
                  <path d="M2 2H18V18L2 2Z" fill="#2563EB" className="dark:fill-white" />
                </svg>
              </span>
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
