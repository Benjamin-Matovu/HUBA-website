import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, CheckCircle2, Sparkles, MessageSquareHeart } from 'lucide-react';
import { INITIAL_REVIEWS, Review } from '../data/logData';

const STORAGE_KEY = 'log_app_community_reviews_v1';
const REVIEW_TAGS = ['Ease of Use', 'Design & Speed', 'Subscriptions', 'Insights', 'Dark Mode'];

export const RatingsSection: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Review[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_REVIEWS;
  });

  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [tag, setTag] = useState(REVIEW_TAGS[0]);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const stats = useMemo(() => {
    const total = reviews.length;
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    const avg = total ? (sum / total).toFixed(1) : '5.0';
    const breakdown = [5, 4, 3, 2, 1].map((star) => {
      const count = reviews.filter((r) => r.rating === star).length;
      return {
        star,
        count,
        percent: total ? Math.round((count / total) * 100) : 0,
      };
    });
    return { total, avg, breakdown };
  }, [reviews]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    const newReview: Review = {
      id: `rev-${Date.now()}`,
      name: name.trim(),
      role: role.trim() || 'HUBA Community Member',
      rating,
      tag,
      comment: comment.trim(),
      date: 'Just now',
      verified: true,
    };

    const updated = [newReview, ...reviews];
    setReviews(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore storage errors
    }

    setName('');
    setRole('');
    setComment('');
    setRating(5);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4500);
  };

  return (
    <section id="rate" className="relative px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-[#2563EB]">
              <MessageSquareHeart className="h-3.5 w-3.5" />
              Community Ratings
            </span>
            <h2 className="mt-2 font-display text-4xl font-black tracking-tight text-[#0D1117] dark:text-white sm:text-5xl">
              Rate HUBA.{' '}
              <span className="text-slate-400 dark:text-slate-500">Shape what ships next.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-slate-600 dark:text-slate-400">
            Since we aren’t on the app stores yet, this is our official rating board. Share your
            honest experience with HUBA.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left: Score Overview + Submit Rating Form */}
          <div className="space-y-6 lg:col-span-5">
            {/* Score Card */}
            <div className="log-app-header rounded-3xl p-6 text-white shadow-tactile">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-blue-200">
                    Community Score
                  </p>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="font-display text-6xl font-black">{stats.avg}</span>
                    <span className="text-sm text-blue-200">/ 5.0</span>
                  </div>
                  <div className="mt-1 flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`h-4 w-4 ${
                          s <= Math.round(Number(stats.avg))
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-white/30'
                        }`}
                      />
                    ))}
                    <span className="ml-2 text-xs text-blue-100">
                      Based on {stats.total} {stats.total === 1 ? 'rating' : 'ratings'}
                    </span>
                  </div>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md">
                  <Sparkles className="h-6 w-6 text-blue-200" />
                </div>
              </div>

              {/* Distribution Bars */}
              <div className="mt-6 space-y-2">
                {stats.breakdown.map((row) => (
                  <div key={row.star} className="flex items-center gap-2.5 text-xs">
                    <span className="w-7 font-mono text-blue-100">{row.star}★</span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/15">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${row.percent}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full bg-gradient-to-r from-sky-300 to-blue-400"
                      />
                    </div>
                    <span className="w-8 text-right font-mono text-[11px] text-blue-200">
                      {row.percent}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Rating Form */}
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#091124]"
            >
              <h3 className="text-lg font-bold text-[#0D1117] dark:text-white">
                Leave Your Rating
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Your review appears immediately on the board.
              </p>

              {/* Star Selector */}
              <div className="mt-4 flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => {
                  const active = star <= (hoverRating || rating);
                  return (
                    <motion.button
                      key={star}
                      type="button"
                      whileHover={{ scale: 1.18 }}
                      whileTap={{ scale: 0.9 }}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => setRating(star)}
                      aria-label={`Rate ${star} stars`}
                      className="p-1"
                    >
                      <Star
                        className={`h-7 w-7 transition-colors ${
                          active
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-slate-300 dark:text-slate-700'
                        }`}
                      />
                    </motion.button>
                  );
                })}
                <span className="ml-2 font-mono text-xs font-semibold text-[#2563EB]">
                  {rating}.0 / 5.0
                </span>
              </div>

              {/* Focus Tag Pills */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {REVIEW_TAGS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTag(t)}
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                      tag === t
                        ? 'bg-[#2563EB] text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name *"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[#2563EB] focus:bg-white dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="Role or City (optional)"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[#2563EB] focus:bg-white dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>

              <textarea
                required
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="What do you love about HUBA, or what should we improve?"
                className="mt-3 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[#2563EB] focus:bg-white dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="mt-4 w-full rounded-xl bg-[#0A1020] py-3 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#2563EB] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8]"
              >
                Publish Rating
              </motion.button>

              <AnimatePresence>
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="mt-3 flex items-center gap-2 rounded-xl bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    Thank you! Your rating is now live on the HUBA board.
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>

          {/* Right: Live Reviews Feed */}
          <div className="space-y-4 lg:col-span-7">
            <AnimatePresence initial={false}>
              {reviews.map((rev) => (
                <motion.article
                  key={rev.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35 }}
                  className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#091124]"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#2563EB] to-[#0A2463] font-display text-lg font-black text-white">
                        {rev.name.slice(0, 1).toUpperCase()}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-[#0D1117] dark:text-white">
                            {rev.name}
                          </h4>
                          {rev.verified && (
                            <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-semibold text-[#2563EB] dark:bg-blue-950/60 dark:text-blue-300">
                              Early User
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {rev.role} · {rev.date}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="rounded-full border border-slate-200 px-2.5 py-0.5 text-[11px] font-medium text-slate-600 dark:border-slate-700 dark:text-slate-300">
                        {rev.tag}
                      </span>
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            className={`h-3.5 w-3.5 ${
                              s <= rev.rating
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-slate-200 dark:text-slate-700'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    “{rev.comment}”
                  </p>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
