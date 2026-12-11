import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Play, ShieldCheck, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BRAND } from '../data/siteData';

/**
 * Lightweight static Video Modal (no autoplay).
 * CLIENT EDIT: To embed a real company reel, replace the placeholder block below
 * with an <iframe> (YouTube/Vimeo) or an HTML5 <video controls poster="/images/video-poster.webp">.
 */
export function VideoModal({ isOpen, onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const prevActive = document.activeElement;
    const prevBodyOverflow = document.body.style.overflow;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    // Move keyboard focus into modal dialog on open
    const focusTimer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = prevBodyOverflow;
      window.removeEventListener('keydown', onKeyDown);
      if (prevActive && typeof prevActive.focus === 'function') {
        prevActive.focus();
      }
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-navy-deep/85 backdrop-blur-md overflow-y-auto overscroll-contain flex items-center justify-center p-3 sm:p-6 pt-[max(1rem,env(safe-area-inset-top,0px))] pb-[max(1rem,env(safe-area-inset-bottom,0px))]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto w-full max-w-3xl max-h-[92dvh] overflow-y-auto bg-navy rounded-[24px] border border-gold/30 shadow-2xl text-white"
          >
            {/* Header Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 sm:py-4 bg-navy/95 backdrop-blur-md border-b border-white/10">
              <div className="flex items-center gap-2.5 min-w-0">
                <ShieldCheck className="w-5 h-5 text-gold shrink-0" aria-hidden="true" />
                <h3
                  id="video-modal-title"
                  className="font-display text-base sm:text-lg font-semibold text-white truncate"
                >
                  {BRAND.fullName} — Company Overview
                </h3>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close video modal"
                className="w-11 h-11 shrink-0 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/*
              CLIENT EDIT: Replace this placeholder container with your real video embed, e.g.:
              <iframe className="w-full aspect-video" src="https://www.youtube.com/embed/YOUR_VIDEO_ID" title="Trueforce Overview" allowFullScreen />
            */}
            <div className="relative min-h-[340px] sm:aspect-video bg-navy-deep flex flex-col items-center justify-center px-5 py-8 sm:p-10 text-center overflow-hidden">
              <img
                src="/images/video-poster.webp"
                alt="Trueforce Manpower Solutions workforce overview still"
                width="960"
                height="540"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover opacity-30"
              />
              <div className="relative z-10 max-w-md space-y-4">
                <span className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gold/20 border border-gold/50 text-gold mx-auto">
                  <Play className="w-6 h-6 sm:w-7 sm:h-7 ml-1" aria-hidden="true" />
                </span>
                <p className="eyebrow">Corporate Reel Placeholder</p>
                <h4 className="font-display text-2xl sm:text-3xl font-bold leading-snug">
                  Building Teams. Driving <span className="script-accent">Success.</span>
                </h4>
                <p className="text-sm text-white/80 leading-relaxed">
                  Swap this slot in <code className="text-gold-light">VideoModal.jsx</code> with your
                  YouTube, Vimeo, or MP4 company walkthrough. Meanwhile, our recruitment desk is
                  ready to discuss your exact staffing plan.
                </p>
                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
                  <Link
                    to="/services#contact"
                    onClick={onClose}
                    className="btn-gold inline-flex items-center justify-center gap-2 min-h-[46px] px-6 rounded-full text-sm font-semibold"
                  >
                    <span>Request Manpower</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={onClose}
                    className="min-h-[46px] px-5 rounded-full border border-white/25 text-sm font-medium text-white hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    Close Preview
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
