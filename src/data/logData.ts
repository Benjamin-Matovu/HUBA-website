export interface Transaction {
  id: string;
  title: string;
  category: string;
  time: string;
  amount: number;
  type: 'expense' | 'income' | 'transfer';
}

export interface Review {
  id: string;
  name: string;
  role: string;
  rating: number;
  tag: string;
  comment: string;
  date: string;
  verified: boolean;
}

export interface UsageStep {
  code: string;
  title: string;
  subtitle: string;
  description: string;
  tip: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-1',
    title: 'Subscriptions',
    category: 'Recurring',
    time: 'Today, 12:23',
    amount: -25000,
    type: 'expense',
  },
  {
    id: 'tx-2',
    title: 'Subscriptions',
    category: 'Recurring',
    time: 'Today, 12:21',
    amount: -99000,
    type: 'expense',
  },
  {
    id: 'tx-3',
    title: 'Transfer',
    category: 'Wallet Move',
    time: 'Today, 12:15',
    amount: 250000,
    type: 'transfer',
  },
  {
    id: 'tx-4',
    title: 'Groceries & Market',
    category: 'Food',
    time: 'Yesterday, 18:40',
    amount: -64000,
    type: 'expense',
  },
  {
    id: 'tx-5',
    title: 'Client Deposit',
    category: 'Income',
    time: 'Yesterday, 09:15',
    amount: 850000,
    type: 'income',
  },
];

export const HERO_WALLET_CARDS = [
  {
    id: 'savings',
    label: 'Savings',
    tag: 'Goal Vault',
    watermark: 'Save',
    amount: 'UGX 620,000',
    bg: 'linear-gradient(135deg, #FACC15 0%, #EAB308 100%)',
    textColor: '#0D1117',
    mutedColor: 'rgba(13,17,23,0.65)',
    rotate: -24,
    x: -158,
    y: -42,
    zIndex: 1,
  },
  {
    id: 'cash',
    label: 'Cash Log',
    tag: 'Daily Spend',
    watermark: 'Cash',
    amount: 'UGX 185,000',
    bg: 'linear-gradient(145deg, #F8FAFC 0%, #E2E8F0 100%)',
    textColor: '#0F172A',
    mutedColor: 'rgba(15,23,42,0.55)',
    rotate: -14,
    x: -98,
    y: -26,
    zIndex: 2,
  },
  {
    id: 'dark-card',
    label: 'Subscriptions',
    tag: 'Auto-Track',
    watermark: 'Sub',
    amount: '-UGX 124,000',
    bg: 'linear-gradient(145deg, #1E293B 0%, #090E1A 100%)',
    textColor: '#FFFFFF',
    mutedColor: 'rgba(255,255,255,0.6)',
    rotate: -6,
    x: -46,
    y: -14,
    zIndex: 3,
  },
  {
    id: 'momo',
    label: 'Mobile Money',
    tag: 'Instant Sync',
    watermark: 'MoMo',
    amount: 'UGX 410,000',
    bg: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
    textColor: '#FFFFFF',
    mutedColor: 'rgba(255,255,255,0.75)',
    rotate: 2,
    x: 4,
    y: -8,
    zIndex: 4,
  },
  {
    id: 'log-main',
    label: 'HUBA',
    tag: '.... 9286',
    watermark: 'HUBA',
    amount: 'UGX 1,401,000',
    bg: 'linear-gradient(145deg, #3B82F6 0%, #1D4ED8 60%, #0A2463 100%)',
    textColor: '#FFFFFF',
    mutedColor: 'rgba(255,255,255,0.78)',
    rotate: 11,
    x: 64,
    y: -14,
    zIndex: 5,
  },
];

export const FEATURES = [
  {
    code: '{0001}',
    title: '2-Second Expense Logging',
    subtitle: 'Zero friction, every day',
    description:
      'Tap the floating + button, enter the amount in UGX (or your preferred currency), pick a category, and save. Faster than opening a spreadsheet.',
    accent: '#2563EB',
  },
  {
    code: '{0002}',
    title: 'Subscription Radar',
    subtitle: 'Stop silent monthly leaks',
    description:
      'Keep Netflix, Spotify, gym, Wi-Fi, and recurring bills grouped clearly so you always know what is renewing before your balance drops.',
    accent: '#0A2463',
  },
  {
    code: '{0003}',
    title: 'Multi-Wallet Balances',
    subtitle: 'Cash, Bank & Mobile Money',
    description:
      'Track deposits, withdrawals, and transfers across all your accounts in one clean stacked card view—without linking risky bank passwords.',
    accent: '#10B981',
  },
  {
    code: '{0004}',
    title: 'Monthly Insights & Trends',
    subtitle: 'Visual clarity at a glance',
    description:
      'Compare spending month-over-month, spot your highest expense categories, and watch your net savings grow with live percentage indicators.',
    accent: '#6366F1',
  },
  {
    code: '{0005}',
    title: 'Adaptive Light & Dark Mode',
    subtitle: 'Built for day and night',
    description:
      'Switch seamlessly between deep midnight obsidian and crisp sunlit white while keeping HUBA’s signature royal-cobalt balance header.',
    accent: '#0EA5E9',
  },
  {
    code: '{0006}',
    title: 'Private & Offline-First',
    subtitle: 'Your money stays yours',
    description:
      'Log expenses on the go even with no internet connection. No creepy ad trackers, no selling your financial history to third parties.',
    accent: '#F59E0B',
  },
];

export const USAGE_STEPS: UsageStep[] = [
  {
    code: '01',
    title: 'Get the Pre-Store Build',
    subtitle: 'Direct APK or Launch Waitlist',
    description:
      'While we prepare for official Google Play Store and Apple App Store publication, Android users can grab our signed direct preview APK, and iOS users can join the priority launch list.',
    tip: 'On Android, allow "Install from unknown sources" for your browser to install the HUBA preview APK safely.',
  },
  {
    code: '02',
    title: 'Set Your Currency & Starting Balance',
    subtitle: 'Ready in under 60 seconds',
    description:
      'Open HUBA, choose your primary currency (like UGX, USD, KES, or EUR), and enter your starting wallet balance—whether it’s cash, bank, or mobile money.',
    tip: 'You can create separate cards for Main Balance, Savings, and Emergency Funds.',
  },
  {
    code: '03',
    title: 'Log Deposits, Withdrawals & Transfers',
    subtitle: 'Two taps from the Home screen',
    description:
      'Use Deposit, Withdraw, Transfer, or the blue + action button to record every shilling as it happens. Tag recurring items as Subscriptions to track them automatically.',
    tip: 'Logging right after paying takes 3 seconds and keeps your monthly summary 100% accurate.',
  },
  {
    code: '04',
    title: 'Check Insights Every Sunday',
    subtitle: 'Turn raw logs into smarter habits',
    description:
      'Tap the Insights pill at the top of the app to inspect your monthly growth rate, category breakdown, and subscription totals so you can adjust next week’s budget.',
    tip: 'Export your monthly summary anytime to keep personal backups.',
  },
];

export const MONTHLY_CHART_DATA = [
  { month: 'Jan', budget: 62, actual: 48 },
  { month: 'Feb', budget: 68, actual: 55 },
  { month: 'Mar', budget: 72, actual: 78 },
  { month: 'Apr', budget: 64, actual: 50 },
  { month: 'May', budget: 78, actual: 66 },
  { month: 'Jun', budget: 74, actual: 58 },
  { month: 'Jul', budget: 86, actual: 70 },
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Brian K.',
    role: 'Early Tester · Kampala',
    rating: 5,
    tag: 'Design & Speed',
    comment:
      'Finally an expense tracker that supports UGX cleanly and doesn’t feel cluttered. The dark mode with the deep blue card header looks like a premium fintech app.',
    date: '2 days ago',
    verified: true,
  },
  {
    id: 'rev-2',
    name: 'Sarah N.',
    role: 'Freelance Designer',
    rating: 5,
    tag: 'Subscriptions',
    comment:
      'I used to forget two or three small subscriptions every month. Seeing them right at the top of Recent Transactions already saved me over UGX 120,000.',
    date: '5 days ago',
    verified: true,
  },
  {
    id: 'rev-3',
    name: 'David M.',
    role: 'University Student',
    rating: 4,
    tag: 'Ease of Use',
    comment:
      'Super lightweight and works offline on campus. Can’t wait for the Play Store release so my friends can download it in one tap!',
    date: '1 week ago',
    verified: true,
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'Why isn’t HUBA on the Google Play Store or Apple App Store yet?',
    answer:
      'We are an independent team and have already completed the core HUBA mobile application. Store developer registration fees and publishing pipelines are our next milestone—until then, this website serves as our official home for guides, community ratings, support, and early access.',
  },
  {
    question: 'Does HUBA connect directly to my bank account or Mobile Money PIN?',
    answer:
      'No! HUBA never asks for your bank password, card CVV, or Mobile Money PIN. You log transactions manually in seconds—keeping your financial data 100% private and under your control.',
  },
  {
    question: 'Is HUBA free to use?',
    answer:
      'Yes, all core features—expense logging, deposits, withdrawals, transfers, subscription tracking, light & dark modes, and monthly insights—are completely free during early access.',
  },
  {
    question: 'Can I request a feature or report a bug directly?',
    answer:
      'Absolutely. Use the Customer Care & Inquiry form below or leave a rating with your feedback. Every single message goes straight to the team building HUBA.',
  },
];

export const LEGAL_CONTENT = {
  lastUpdated: 'December 24, 2026',
  terms: [
    {
      heading: '1. Acceptance of Terms',
      body: 'By accessing this website or using the HUBA mobile application ("HUBA", "the App"), you agree to these Terms and Conditions. If you do not agree with any part of these terms, please discontinue use of the App and website.',
    },
    {
      heading: '2. Nature of the Service',
      body: 'HUBA is a personal expense-logging and financial organization tool designed to help you manually record income, expenses, transfers, and subscriptions. HUBA is not a bank, licensed financial institution, payment processor, or certified financial advisor, and does not execute real-money transactions.',
    },
    {
      heading: '3. Pre-Store & Early Access Distribution',
      body: 'Prior to official availability on Google Play and the Apple App Store, HUBA may be distributed as a direct early-access build. Features, layouts, and data formats may evolve as we improve stability. We recommend backing up important personal records periodically.',
    },
    {
      heading: '4. User Responsibilities',
      body: 'You are solely responsible for the accuracy of the figures you enter into HUBA and for financial decisions made using insights displayed by the App. Do not enter sensitive banking PINs, CVVs, or third-party passwords into notes or transaction labels.',
    },
    {
      heading: '5. Intellectual Property',
      body: 'All HUBA branding, interface designs, icons, code, and documentation on this website remain the intellectual property of the HUBA team. You may not copy, resell, or redistribute the application without written permission.',
    },
    {
      heading: '6. Limitation of Liability',
      body: 'HUBA is provided "as is" and "as available" without warranties of any kind. To the maximum extent permitted by law, the HUBA team shall not be liable for any indirect, incidental, or financial damages arising from your use or inability to use the App.',
    },
  ],
  privacy: [
    {
      heading: '1. Privacy-First Philosophy',
      body: 'Your financial habits belong to you. HUBA is built with a local-first mindset so your logged expenses, balances, and categories stay on your device rather than being sold to advertisers or data brokers.',
    },
    {
      heading: '2. Information We Collect on This Website',
      body: 'When you voluntarily submit a rating, join the store-launch waitlist, or send a customer care inquiry on this website, we collect only the details you enter (such as your name, email address, rating, and message) solely to respond to you or display your review.',
    },
    {
      heading: '3. Information Inside the Mobile App',
      body: 'Transaction records, wallet names, and balance totals entered in HUBA are stored locally on your device. HUBA does not request access to your SMS inbox, bank credentials, or Mobile Money PINs.',
    },
    {
      heading: '4. Data Sharing & Third Parties',
      body: 'We do not sell, rent, or trade your personal information. Anonymous, aggregated feedback submitted through our ratings section may be displayed publicly on this website using only the display name you choose.',
    },
    {
      heading: '5. Your Controls & Deletion Rights',
      body: 'You can clear your app data anytime directly from your phone settings, or request deletion of any website inquiry or published review by emailing support@hubafinance.app.',
    },
    {
      heading: '6. Policy Updates & Contact',
      body: 'As HUBA launches on the Google Play Store and Apple App Store, we will update this Privacy Policy to reflect any new optional cloud-sync features. Questions? Reach us anytime at support@hubafinance.app.',
    },
  ],
};
