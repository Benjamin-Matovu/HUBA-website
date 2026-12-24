import { useEffect, useState } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import { RouterProvider, useRouter } from './context/RouterContext';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { FeaturesPage } from './pages/FeaturesPage';
import { HowToUsePage } from './pages/HowToUsePage';
import { RatePage } from './pages/RatePage';
import { HelpCenterPage } from './pages/HelpCenterPage';
import { LegalPage } from './pages/LegalPage';
import { AuthPage } from './pages/AuthPage';
import { DownloadPage } from './pages/DownloadPage';

function AppShell() {
  const { path } = useRouter();
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDark = () => setDarkMode((d) => !d);

  const renderPage = () => {
    switch (path) {
      case '/about':
        return <AboutPage />;
      case '/features':
        return <FeaturesPage />;
      case '/how-to-use':
        return <HowToUsePage />;
      case '/rate':
        return <RatePage />;
      case '/help':
        return <HelpCenterPage />;
      case '/legal':
        return <LegalPage />;
      case '/auth':
        return <AuthPage />;
      case '/download':
        return <DownloadPage />;
      case '/':
      default:
        return <HomePage darkMode={darkMode} onToggleDark={toggleDark} />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#ECEEF2] text-[#0D1117] transition-colors duration-500 dark:bg-[#030712] dark:text-slate-100">
      <Navbar darkMode={darkMode} onToggleDark={toggleDark} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={path}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider>
        <AuthProvider>
          <AppShell />
        </AuthProvider>
      </RouterProvider>
    </MotionConfig>
  );
}

export default App;
