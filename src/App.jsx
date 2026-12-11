import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { EmailModalProvider } from './components/EmailModalContext';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesContactPage } from './pages/ServicesContactPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      // Universal instant scroll-to-top compatible with older Safari / mobile browsers
      const html = document.documentElement;
      const prevBehavior = html.style.scrollBehavior;
      html.style.scrollBehavior = 'auto';
      window.scrollTo(0, 0);
      requestAnimationFrame(() => {
        html.style.scrollBehavior = prevBehavior;
      });
    }
  }, [pathname, hash]);

  return null;
}

function AnimatedRoutes() {
  const location = useLocation();

  // Dynamic page titles per route for SEO & browser tabs
  useEffect(() => {
    const titles = {
      '/': 'Trueforce Manpower Solutions | Building Teams. Driving Success.',
      '/about': 'About Us | Trueforce Manpower Solutions',
      '/services': 'Services & Contact | Trueforce Manpower Solutions',
    };
    document.title = titles[location.pathname] || titles['/'];
  }, [location.pathname]);

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesContactPage />} />
        {/* Fallback route renders Home */}
        <Route path="*" element={<HomePage />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <EmailModalProvider>
          <ScrollToTop />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-full focus:bg-gold focus:text-navy focus:font-semibold focus:text-sm focus:shadow-lg"
          >
            Skip to main content
          </a>
          <div className="min-h-viewport flex flex-col bg-ivory text-ink">
            <Navbar />
            <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
              <AnimatedRoutes />
            </main>
            <Footer />
            <FloatingActions />
          </div>
        </EmailModalProvider>
      </BrowserRouter>
    </MotionConfig>
  );
}
