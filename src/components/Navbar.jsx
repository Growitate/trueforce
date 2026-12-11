import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';
import { BRAND } from '../data/siteData';
import { MagneticButton } from './MotionPrimitives';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/services#contact', isHash: true },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  // Close mobile drawer on Escape or when resizing to desktop breakpoint
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileOpen]);

  const handleNavClick = (e, link) => {
    if (link.isHash) {
      e.preventDefault();
      setMobileOpen(false);
      if (location.pathname === '/services') {
        const el = document.getElementById('contact');
        if (el) el.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
      } else {
        navigate('/services#contact');
      }
    }
  };

  const isActive = (link) => {
    if (link.isHash) {
      return location.pathname === '/services' && location.hash === '#contact';
    }
    if (link.to === '/services') {
      return location.pathname === '/services' && location.hash !== '#contact';
    }
    return location.pathname === link.to;
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 pt-[env(safe-area-inset-top,0px)] ${
        scrolled || mobileOpen
          ? 'bg-navy/95 backdrop-blur-md shadow-[0_8px_32px_rgba(7,18,43,0.35)] border-b border-white/10'
          : 'bg-transparent'
      }`}
    >
      <nav
        className="max-w-[1200px] mx-auto pl-[max(1rem,env(safe-area-inset-left,0px))] pr-[max(1rem,env(safe-area-inset-right,0px))] sm:px-6 lg:px-8 h-[72px] sm:h-20 flex items-center justify-between gap-3 sm:gap-4"
        aria-label="Primary Navigation"
      >
        {/* Brand Wordmark */}
        <Link
          to="/"
          className="flex items-center gap-2.5 sm:gap-3 min-w-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-lg py-1"
          aria-label="Trueforce Manpower Solutions Home"
        >
          <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/10 border border-gold/40 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
            <svg viewBox="0 0 36 36" className="w-5 h-5 sm:w-6 sm:h-6" fill="none" aria-hidden="true">
              <path
                d="M6 9H30V14H20.8V28H15.2V14H6V9Z"
                fill="url(#navGold)"
              />
              <circle cx="28" cy="25" r="3" fill="#F0CF7A" />
              <defs>
                <linearGradient id="navGold" x1="6" y1="9" x2="30" y2="28" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#D4A63A" />
                  <stop offset="1" stopColor="#F0CF7A" />
                </linearGradient>
              </defs>
            </svg>
          </span>
          <span className="flex flex-col leading-tight min-w-0">
            <span className="font-display text-lg sm:text-[22px] font-bold tracking-tight text-gold truncate">
              {BRAND.name}
            </span>
            <span className="text-[10px] sm:text-xs font-medium tracking-[0.12em] sm:tracking-[0.14em] uppercase text-white/90 truncate">
              {BRAND.subName}
            </span>
          </span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center lg:gap-6 xl:gap-8">
          {NAV_LINKS.map((link) => {
            const active = isActive(link);
            return (
              <li key={link.label}>
                <Link
                  to={link.to}
                  onClick={(e) => handleNavClick(e, link)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-2 text-sm font-medium tracking-wide whitespace-nowrap transition-colors duration-200 group ${
                    active ? 'text-gold-light' : 'text-white/90 hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute left-0 bottom-0 h-[2px] w-full bg-gradient-to-r from-gold to-gold-light origin-left transition-transform duration-300 ${
                      active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Desktop Right Actions */}
        <div className="hidden lg:flex items-center gap-3 xl:gap-4 shrink-0">
          <a
            href={`tel:${BRAND.phoneRaw}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-white/85 hover:text-gold-light transition-colors px-2 py-2 whitespace-nowrap"
          >
            <Phone className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
            <span>{BRAND.phoneShort}</span>
          </a>
          <MagneticButton>
            <Link
              to="/services#contact"
              onClick={(e) => handleNavClick(e, { isHash: true })}
              className="btn-gold inline-flex items-center gap-2 px-5 xl:px-6 min-h-[44px] rounded-full text-sm font-semibold tracking-wide whitespace-nowrap"
            >
              <span>Get Manpower</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          </MagneticButton>
        </div>

        {/* Mobile / Tablet Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden relative w-11 h-11 shrink-0 rounded-full bg-white/10 border border-white/15 flex flex-col items-center justify-center gap-1.5 text-white cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <motion.span
            animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.2 }}
            className="block w-5 h-0.5 bg-gold-light rounded-full"
          />
          <motion.span
            animate={mobileOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.15 }}
            className="block w-5 h-0.5 bg-white rounded-full"
          />
          <motion.span
            animate={mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.2 }}
            className="block w-5 h-0.5 bg-gold-light rounded-full"
          />
        </button>
      </nav>

      {/* Mobile / Tablet Drawer (Scrollable on short landscape phones) */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="lg:hidden fixed inset-x-0 top-[calc(72px+env(safe-area-inset-top,0px))] sm:top-[calc(5rem+env(safe-area-inset-top,0px))] bottom-0 bg-navy-deep/60 backdrop-blur-xs -z-10"
              aria-hidden="true"
            />
            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.26, ease: 'easeOut' }}
              className="lg:hidden overflow-hidden bg-navy-deep border-t border-white/10 shadow-2xl"
            >
              <div className="max-h-[calc(100dvh-75px-env(safe-area-inset-top,0px))] sm:max-h-[calc(100dvh-83px-env(safe-area-inset-top,0px))] overflow-y-auto overscroll-contain">
                <div className="max-w-[1200px] mx-auto pl-[max(1.25rem,env(safe-area-inset-left,0px))] pr-[max(1.25rem,env(safe-area-inset-right,0px))] pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom,0px))] flex flex-col gap-2">
                  {NAV_LINKS.map((link) => {
                    const active = isActive(link);
                    return (
                      <Link
                        key={link.label}
                        to={link.to}
                        onClick={(e) => handleNavClick(e, link)}
                        aria-current={active ? 'page' : undefined}
                        className={`min-h-[48px] flex items-center justify-between px-4 rounded-2xl text-base font-medium transition-colors ${
                          active
                            ? 'bg-white/10 text-gold-light'
                            : 'text-white/90 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <span>{link.label}</span>
                        <ArrowRight className="w-4 h-4 text-gold/80 shrink-0" aria-hidden="true" />
                      </Link>
                    );
                  })}

                  <div className="pt-4 mt-2 border-t border-white/10 flex flex-col gap-3">
                    <Link
                      to="/services#contact"
                      onClick={(e) => handleNavClick(e, { isHash: true })}
                      className="btn-gold w-full min-h-[48px] rounded-full flex items-center justify-center gap-2 font-semibold text-sm"
                    >
                      <span>Get Manpower Today</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    <a
                      href={`tel:${BRAND.phoneRaw}`}
                      className="w-full min-h-[48px] rounded-full border border-white/20 text-white flex items-center justify-center gap-2 text-sm font-medium hover:bg-white/5 transition-colors"
                    >
                      <Phone className="w-4 h-4 text-gold" aria-hidden="true" />
                      <span>Call {BRAND.phoneDisplay}</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Gold 3px Scroll Progress Bar */}
      <motion.div
        style={{ scaleX: shouldReduceMotion ? scrollYProgress : scaleX }}
        className="h-[3px] w-full bg-gradient-to-r from-gold via-gold-light to-gold origin-left"
        aria-hidden="true"
      />
    </header>
  );
}
