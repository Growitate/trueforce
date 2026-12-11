import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, ExternalLink, Mail, Smartphone, X } from 'lucide-react';
import { BRAND, buildGmailUrl, buildMailtoUrl, copyTextToClipboard } from '../data/siteData';

const EmailModalContext = createContext({
  openEmailModal: () => {},
});

export function useEmailModal() {
  return useContext(EmailModalContext);
}

export function EmailModalProvider({ children }) {
  const [modalState, setModalState] = useState({
    isOpen: false,
    subject: BRAND.emailDefaultSubject,
    body: BRAND.emailDefaultBody.replace(/\r\n/g, '\n'),
  });

  const openEmailModal = useCallback((options = {}) => {
    setModalState({
      isOpen: true,
      subject: options.subject || BRAND.emailDefaultSubject,
      body: (options.body || BRAND.emailDefaultBody).replace(/\r\n/g, '\n'),
    });
  }, []);

  const closeEmailModal = useCallback(() => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  return (
    <EmailModalContext.Provider value={{ openEmailModal }}>
      {children}
      <EmailComposeModal
        isOpen={modalState.isOpen}
        initialSubject={modalState.subject}
        initialBody={modalState.body}
        onClose={closeEmailModal}
      />
    </EmailModalContext.Provider>
  );
}

function EmailComposeModal({ isOpen, initialSubject, initialBody, onClose }) {
  const [subject, setSubject] = useState(initialSubject);
  const [body, setBody] = useState(initialBody);
  const [copiedField, setCopiedField] = useState('');
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setSubject(initialSubject);
      setBody(initialBody);
      setCopiedField('');
    }
  }, [isOpen, initialSubject, initialBody]);

  useEffect(() => {
    if (!isOpen) return;
    const prevActive = document.activeElement;
    const prevOverflow = document.body.style.overflow;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    const timer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      if (prevActive && typeof prevActive.focus === 'function') {
        prevActive.focus();
      }
    };
  }, [isOpen, onClose]);

  const gmailUrl = buildGmailUrl({ subject, body });
  const mailtoUrl = buildMailtoUrl({ subject, body: body.replace(/\n/g, '\r\n') });

  const handleCopy = async (key, text) => {
    const ok = await copyTextToClipboard(text);
    if (ok) {
      setCopiedField(key);
      setTimeout(() => setCopiedField((prev) => (prev === key ? '' : prev)), 2200);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="email-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] bg-navy-deep/80 backdrop-blur-md overflow-y-auto overscroll-contain flex items-center justify-center p-3 sm:p-6 pt-[max(1rem,env(safe-area-inset-top,0px))] pb-[max(1rem,env(safe-area-inset-bottom,0px))]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto w-full max-w-lg max-h-[92dvh] overflow-y-auto bg-white rounded-[24px] border border-navy/10 shadow-2xl text-ink"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-3 px-5 sm:px-6 py-4 bg-navy text-white border-b border-gold/25">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-9 h-9 rounded-xl bg-gold/15 text-gold flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 id="email-modal-title" className="font-display text-lg font-bold text-white leading-tight">
                    Send Pre-filled Email
                  </h3>
                  <p className="text-[11px] text-white/70 truncate">
                    Review or edit before sending
                  </p>
                </div>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close email composer"
                className="w-11 h-11 shrink-0 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-5 sm:p-6 space-y-4">
              {/* Recipient Row */}
              <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-ivory border border-navy/10">
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">To</p>
                  <p className="text-xs sm:text-sm font-semibold text-navy truncate">
                    {BRAND.email}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('email', BRAND.email)}
                  className="shrink-0 inline-flex items-center gap-1.5 min-h-[38px] px-3 rounded-lg bg-white border border-navy/12 hover:border-gold text-xs font-semibold text-navy transition-colors cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
                      <span className="text-[#15803D]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-royal" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Editable Subject */}
              <div>
                <label
                  htmlFor="modal-email-subject"
                  className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="modal-email-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 rounded-xl bg-ivory/70 border border-navy/15 focus:border-gold text-base sm:text-sm text-ink focus:outline-none focus:ring-2 focus:ring-gold"
                />
              </div>

              {/* Editable Message */}
              <div>
                <label
                  htmlFor="modal-email-body"
                  className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5"
                >
                  Pre-filled Message
                </label>
                <textarea
                  id="modal-email-body"
                  rows="5"
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  className="w-full p-3.5 rounded-xl bg-ivory/70 border border-navy/15 focus:border-gold text-base sm:text-sm text-ink leading-relaxed focus:outline-none focus:ring-2 focus:ring-gold resize-y"
                />
              </div>

              {/* Launch Actions: Mobile gets native Mail/Gmail App (mailto), Desktop gets Gmail Web + Mail App */}
              <div className="pt-1">
                {/* Mobile primary button (real phones launch native Gmail / Mail app) */}
                <a
                  href={mailtoUrl}
                  className="sm:hidden btn-gold w-full min-h-[48px] px-5 rounded-full font-semibold text-sm flex items-center justify-center gap-2"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Open Gmail / Mail App</span>
                </a>

                {/* Desktop / Tablet buttons */}
                <div className="hidden sm:grid sm:grid-cols-2 gap-2.5">
                  <a
                    href={gmailUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold min-h-[48px] px-4 rounded-full font-semibold text-sm flex items-center justify-center gap-2"
                  >
                    <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Open in Gmail</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>

                  <a
                    href={mailtoUrl}
                    className="min-h-[48px] px-4 rounded-full bg-navy hover:bg-navy-light text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                  >
                    <Smartphone className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                    <span>Open Mail App</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
