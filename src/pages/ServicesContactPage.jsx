import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Smartphone,
} from 'lucide-react';
import {
  BRAND,
  ENGAGEMENT_MODELS,
  FAQS,
  SERVICES,
  buildGmailUrl,
  buildMailtoUrl,
  isLikelyTouchMobile,
} from '../data/siteData';
import { useEmailModal } from '../components/EmailModalContext';
import { DynamicIcon } from '../components/IconMap';
import {
  MagneticButton,
  PageTransition,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';
import { SlantedDivider } from '../components/SlantedDivider';
import { FinalCtaBand } from '../components/FinalCtaBand';
import { TrustBadgesRow } from '../components/TrustBadgesRow';

const MANPOWER_OPTIONS = SERVICES.map((service) => service.title);

const FIELD_INPUT_IDS = {
  name: 'enquiry-name',
  company: 'enquiry-company',
  phone: 'enquiry-phone',
  workerCount: 'enquiry-count',
  manpowerType: 'enquiry-type',
};

export function ServicesContactPage() {
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  const [activeAnchor, setActiveAnchor] = useState(SERVICES[0].slug);
  const [openFaq, setOpenFaq] = useState(0);

  const subNavRef = useRef(null);
  const pillStripRef = useRef(null);
  const pillRefs = useRef({});
  const scrollLockUntilRef = useRef(0);

  // Enquiry Form State
  const [form, setForm] = useState({
    name: '',
    company: '',
    phone: '',
    manpowerType: location.state?.preselectedService || SERVICES[0].title,
    workerCount: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submittedWaUrl, setSubmittedWaUrl] = useState('');
  const [submittedGmailUrl, setSubmittedGmailUrl] = useState('');
  const [submittedMailtoUrl, setSubmittedMailtoUrl] = useState('');
  const [submittedChannel, setSubmittedChannel] = useState('whatsapp');
  const { openEmailModal } = useEmailModal();
  const defaultMailto = buildMailtoUrl();

  const handleOpenEmailModal = (e) => {
    e.preventDefault();
    openEmailModal();
  };

  // Smooth, glitch-free scroll to any section anchor without fighting scroll-spy
  const scrollToSection = useCallback(
    (id, updateHash = true) => {
      const target = document.getElementById(id);
      if (!target) return;

      const headerEl = document.querySelector('header');
      const headerH = headerEl ? headerEl.getBoundingClientRect().height : 76;
      const subNavH = subNavRef.current ? subNavRef.current.getBoundingClientRect().height : 56;
      const targetY = Math.max(
        0,
        target.getBoundingClientRect().top + window.scrollY - headerH - subNavH - 16
      );

      setActiveAnchor(id);
      // Lock scroll-spy for the duration of smooth scroll so intermediate tabs never flicker
      const distance = Math.abs(targetY - window.scrollY);
      const lockMs = shouldReduceMotion ? 100 : Math.min(1400, Math.max(550, distance * 0.45));
      scrollLockUntilRef.current = Date.now() + lockMs;

      if ('onscrollend' in window) {
        const onScrollEnd = () => {
          scrollLockUntilRef.current = 0;
        };
        window.addEventListener('scrollend', onScrollEnd, { once: true });
      }

      try {
        window.scrollTo({
          top: targetY,
          behavior: shouldReduceMotion ? 'auto' : 'smooth',
        });
      } catch {
        window.scrollTo(0, targetY);
      }

      if (updateHash && window.history && window.history.replaceState) {
        window.history.replaceState(window.history.state, '', `#${id}`);
      }
    },
    [shouldReduceMotion]
  );

  // Sync preselected service if navigated with state
  useEffect(() => {
    if (location.state?.preselectedService) {
      setForm((prev) => ({ ...prev, manpowerType: location.state.preselectedService }));
    }
  }, [location.state]);

  // Smooth scroll to hash anchors when arriving via /services#contact or /services#service-staff
  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.replace('#', '');
    const timer = setTimeout(() => {
      scrollToSection(id, false);
    }, 120);
    return () => clearTimeout(timer);
  }, [location.hash, scrollToSection]);

  // Keep the active pill smoothly centered in the mobile/tablet horizontal strip (horizontal only)
  useEffect(() => {
    const strip = pillStripRef.current;
    const activePill = pillRefs.current[activeAnchor];
    if (!strip || !activePill) return;
    if (strip.scrollWidth <= strip.clientWidth) return;

    const rafId = window.requestAnimationFrame(() => {
      const targetLeft = Math.max(
        0,
        activePill.offsetLeft - strip.clientWidth / 2 + activePill.offsetWidth / 2
      );
      try {
        strip.scrollTo({
          left: targetLeft,
          behavior: shouldReduceMotion ? 'auto' : 'smooth',
        });
      } catch {
        strip.scrollLeft = targetLeft;
      }
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [activeAnchor, shouldReduceMotion]);

  // Track active service section on manual scroll (RAF-throttled, pauses during click-scroll)
  useEffect(() => {
    const ids = [...SERVICES.map((s) => s.slug), 'contact'];
    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      if (Date.now() < scrollLockUntilRef.current) return;

      const headerEl = document.querySelector('header');
      const headerH = headerEl ? headerEl.getBoundingClientRect().height : 76;
      const subNavH = subNavRef.current ? subNavRef.current.getBoundingClientRect().height : 56;
      const scrollPos = window.scrollY + headerH + subNavH + 48;

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        setActiveAnchor('contact');
        return;
      }

      let current = ids[0];
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (top <= scrollPos) {
            current = ids[i];
            break;
          }
        }
      }
      setActiveAnchor(current);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActive);
      }
    };

    const unlockScrollSpy = (e) => {
      if (subNavRef.current && e?.target && subNavRef.current.contains(e.target)) {
        return;
      }
      scrollLockUntilRef.current = 0;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('wheel', unlockScrollSpy, { passive: true });
    window.addEventListener('touchmove', unlockScrollSpy, { passive: true });
    updateActive();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('wheel', unlockScrollSpy);
      window.removeEventListener('touchmove', unlockScrollSpy);
    };
  }, []);

  const handleAnchorClick = (e, id) => {
    e.preventDefault();
    scrollToSection(id, true);
  };

  const handleSelectQuote = (serviceTitle) => {
    setForm((prev) => ({ ...prev, manpowerType: serviceTitle }));
    setSubmittedWaUrl('');
    setSubmittedGmailUrl('');
    setSubmittedMailtoUrl('');
    scrollToSection('contact', true);
  };

  const handleFieldChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!form.company.trim()) {
      nextErrors.company = 'Please enter your company or organisation name.';
    }
    const digitsOnly = form.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!form.manpowerType) {
      nextErrors.manpowerType = 'Please choose a manpower category.';
    }
    const countNum = Number(form.workerCount);
    if (!form.workerCount.trim() || Number.isNaN(countNum) || countNum < 1) {
      nextErrors.workerCount = 'Enter the approximate number of workers required (at least 1).';
    }
    return nextErrors;
  };

  const submitEnquiry = (channel = 'whatsapp') => {
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstErrorField = Object.keys(nextErrors)[0];
      const inputEl = document.getElementById(FIELD_INPUT_IDS[firstErrorField]);
      if (inputEl) {
        inputEl.focus();
      }
      return;
    }

    const name = form.name.trim();
    const company = form.company.trim();
    const phone = form.phone.trim();
    const workerCount = form.workerCount.trim();
    const notes = form.message.trim();

    const waLines = [
      `Hello Trueforce Manpower Solutions,`,
      `I would like to request a manpower quote:`,
      ``,
      `*Name:* ${name}`,
      `*Company:* ${company}`,
      `*Phone:* ${phone}`,
      `*Manpower Required:* ${form.manpowerType}`,
      `*Number of Workers:* ${workerCount}`,
      notes ? `*Additional Details:* ${notes}` : null,
    ].filter(Boolean);

    const emailSubject = `Manpower Quote Request — ${form.manpowerType} (${workerCount} Workers) | ${company}`;
    const emailBodyLines = [
      `Hello Trueforce Manpower Solutions,`,
      ``,
      `I would like to request a manpower quote with the following details:`,
      ``,
      `Name: ${name}`,
      `Company: ${company}`,
      `Phone: ${phone}`,
      `Manpower Required: ${form.manpowerType}`,
      `Number of Workers: ${workerCount}`,
      notes ? `Additional Details: ${notes}` : null,
      ``,
      `Please get in touch with us at your earliest convenience.`,
      ``,
      `Best regards,`,
      `${name}`,
      `${company}`,
    ].filter((line) => line !== null);

    const waUrl = `${BRAND.whatsappUrl}?text=${encodeURIComponent(waLines.join('\n'))}`;
    const emailBodyPlain = emailBodyLines.join('\n');
    const gmailUrl = buildGmailUrl({
      subject: emailSubject,
      body: emailBodyPlain,
    });
    const mailtoUrl = buildMailtoUrl({
      subject: emailSubject,
      body: emailBodyLines.join('\r\n'),
    });

    setSubmittedWaUrl(waUrl);
    setSubmittedGmailUrl(gmailUrl);
    setSubmittedMailtoUrl(mailtoUrl);
    setSubmittedChannel(channel);

    if (channel === 'email') {
      if (isLikelyTouchMobile()) {
        window.location.href = mailtoUrl;
      } else {
        window.open(gmailUrl, '_blank', 'noopener,noreferrer');
      }
    } else {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    submitEnquiry('whatsapp');
  };

  return (
    <PageTransition>
      {/* ================================================================
          PAGE HERO (Navy, Slanted Bottom Edge)
      ================================================================ */}
      <section className="relative hero-navy-bg text-white pt-[calc(6.25rem+env(safe-area-inset-top,0px))] sm:pt-32 overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20">
          <Reveal>
            <nav aria-label="Breadcrumb" className="mb-5">
              <ol className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-white/70">
                <li>
                  <Link to="/" className="hover:text-gold-light transition-colors py-1 inline-block">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="w-4 h-4 text-gold/70" />
                </li>
                <li className="text-gold-light font-medium" aria-current="page">
                  Services &amp; Contact
                </li>
              </ol>
            </nav>

            <p className="eyebrow mb-3">Tailored Staffing Verticals</p>
            <h1 className="text-[clamp(2rem,6vw,3.5rem)] font-bold leading-[1.14] tracking-tight max-w-3xl">
              Workforce Solutions Built Around Your{' '}
              <span className="script-accent">Business.</span>
            </h1>
          </Reveal>
        </div>

        <SlantedDivider fill="#FBF8F1" direction="left-to-right" position="bottom" />
      </section>

      {/* ================================================================
          RESPONSIVE STICKY ANCHOR SUB-NAV (Mobile Scrollable + Desktop Full Bar)
      ================================================================ */}
      <nav
        ref={subNavRef}
        aria-label="Service categories quick navigation"
        className="sticky top-[calc(72px+env(safe-area-inset-top,0px))] sm:top-[calc(80px+env(safe-area-inset-top,0px))] z-30 bg-ivory/95 backdrop-blur-md border-b border-navy/10"
      >
        <div className="relative max-w-[1200px] mx-auto lg:px-8 lg:h-16 flex items-center justify-between gap-3">
          <div
            ref={pillStripRef}
            className="relative flex items-center gap-2 overflow-x-auto no-scrollbar w-full lg:w-auto px-4 sm:px-6 lg:px-0 py-2.5 lg:py-0"
          >
            {SERVICES.map((service) => {
              const active = activeAnchor === service.slug;
              return (
                <a
                  key={service.slug}
                  ref={(node) => {
                    pillRefs.current[service.slug] = node;
                  }}
                  href={`#${service.slug}`}
                  onClick={(e) => handleAnchorClick(e, service.slug)}
                  aria-current={active ? 'location' : undefined}
                  className={`shrink-0 whitespace-nowrap min-h-[40px] lg:min-h-0 px-3.5 xl:px-4 py-2 rounded-full text-xs sm:text-sm font-medium inline-flex items-center transition-colors duration-150 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                    active
                      ? 'bg-navy text-gold-light shadow-sm'
                      : 'text-ink/80 hover:bg-navy/6 hover:text-navy'
                  }`}
                >
                  {service.shortTitle}
                </a>
              );
            })}
            <a
              ref={(node) => {
                pillRefs.current.contact = node;
              }}
              href="#contact"
              onClick={(e) => handleAnchorClick(e, 'contact')}
              aria-current={activeAnchor === 'contact' ? 'location' : undefined}
              className={`lg:hidden shrink-0 whitespace-nowrap min-h-[40px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors duration-150 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                activeAnchor === 'contact'
                  ? 'btn-gold'
                  : 'bg-royal/10 text-royal hover:bg-royal hover:text-white'
              }`}
            >
              <span>Request Quote</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
            {/* Trailing spacer so last mobile pill clears right edge fade cleanly */}
            <span className="lg:hidden shrink-0 w-4" aria-hidden="true" />
          </div>

          {/* Subtle right scroll fade hint on mobile/tablet */}
          <div
            className="pointer-events-none lg:hidden absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-ivory via-ivory/80 to-transparent"
            aria-hidden="true"
          />

          <a
            href="#contact"
            onClick={(e) => handleAnchorClick(e, 'contact')}
            aria-current={activeAnchor === 'contact' ? 'location' : undefined}
            className={`hidden lg:inline-flex shrink-0 whitespace-nowrap px-5 py-2 rounded-full text-sm font-semibold items-center gap-2 transition-colors duration-150 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
              activeAnchor === 'contact'
                ? 'btn-gold'
                : 'bg-royal/10 text-royal hover:bg-royal hover:text-white'
            }`}
          >
            <span>Request a Quote</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </nav>

      {/* ================================================================
          SERVICES LIST — 4 LARGE ALTERNATING DARK & LIGHT CARDS
      ================================================================ */}
      <section className="py-14 md:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10 md:space-y-12">
          {SERVICES.map((service, idx) => {
            const isDark = service.theme === 'dark';
            const imageRight = idx % 2 === 1;

            return (
              <div
                key={service.id}
                id={service.slug}
                className="scroll-mt-36 lg:scroll-mt-40"
              >
                <Reveal>
                  <article
                    className={`rounded-[28px] overflow-hidden border transition-shadow duration-300 ${
                      isDark
                        ? 'bg-navy hero-navy-bg text-white border-gold/25 shadow-[0_24px_56px_-12px_rgba(11,27,63,0.34)]'
                        : 'bg-white text-ink border-navy/8 shadow-[var(--shadow-card)]'
                    }`}
                  >
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    {/* Photo Column (Explicit aspect ratio on mobile/tablet prevents Safari height blow-up) */}
                    <div
                      className={`lg:col-span-5 relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[380px] photo-duotone bg-navy ${
                        imageRight ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        width="600"
                        height="750"
                        loading="lazy"
                        decoding="async"
                        className={`w-full h-full object-cover ${service.imagePosition || 'object-center'} lg:absolute lg:inset-0`}
                      />
                      <span className="absolute top-4 left-4 sm:top-5 sm:left-5 z-10 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-navy/85 backdrop-blur-md border border-gold/40 text-xs font-semibold text-gold-light">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold" aria-hidden="true" />
                        {service.tag}
                      </span>
                    </div>

                    {/* Content Column */}
                    <div
                      className={`lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-6 ${
                        imageRight ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div className="space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4">
                          <span
                            className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                              isDark
                                ? 'bg-gold/15 border border-gold/40 text-gold'
                                : 'bg-royal/10 text-royal'
                            }`}
                          >
                            <DynamicIcon name={service.icon} className="w-6 h-6" />
                          </span>

                          {/* Salary Highlight Chip */}
                          <span
                            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold max-w-full ${
                              isDark
                                ? 'bg-white/10 border border-gold/40 text-gold-light'
                                : 'bg-ivory border border-gold/50 text-navy'
                            }`}
                          >
                            <span>{service.salaryLabel}</span>
                          </span>
                        </div>

                        <div>
                          <h2
                            className={`font-display text-2xl sm:text-3xl lg:text-[34px] font-bold leading-tight ${
                              isDark ? 'text-white' : 'text-navy'
                            }`}
                          >
                            {service.title}
                          </h2>
                          <p
                            className={`mt-3 text-sm sm:text-base leading-relaxed ${
                              isDark ? 'text-white/80' : 'text-muted'
                            }`}
                          >
                            {service.fullDesc}
                          </p>
                        </div>

                        {/* Scope Bullet List */}
                        <ul className="space-y-2.5 pt-1">
                          {service.scope.map((point) => (
                            <li key={point} className="flex items-start gap-3 text-sm sm:text-[15px]">
                              <span
                                className={`w-5 h-5 rounded-full flex items-center justify-center mt-0.5 shrink-0 ${
                                  isDark
                                    ? 'bg-gold/20 text-gold-light'
                                    : 'bg-royal/10 text-royal'
                                }`}
                              >
                                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              </span>
                              <span className={`min-w-0 ${isDark ? 'text-white/88' : 'text-ink/88'}`}>
                                {point}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-4 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
                        <MagneticButton className="w-full sm:w-auto">
                          <button
                            type="button"
                            onClick={() => handleSelectQuote(service.title)}
                            className="btn-gold inline-flex items-center justify-center gap-2 min-h-[48px] px-7 rounded-full text-sm font-semibold cursor-pointer w-full sm:w-auto"
                          >
                            <span>Get a Quote</span>
                            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                          </button>
                        </MagneticButton>

                        <a
                          href={`tel:${BRAND.phoneRaw}`}
                          className={`inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-full text-sm font-medium transition-colors w-full sm:w-auto ${
                            isDark
                              ? 'text-white/85 hover:text-gold-light border border-white/20 hover:bg-white/6'
                              : 'text-navy hover:text-royal border border-navy/15 hover:bg-navy/4'
                          }`}
                        >
                          <Phone className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                          <span>Speak With Desk</span>
                        </a>
                      </div>
                    </div>
                  </div>
                  </article>
                </Reveal>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================================================================
          ENGAGEMENT MODELS STRIP
      ================================================================ */}
      <section className="py-16 md:py-20 bg-white border-y border-navy/6">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <p className="eyebrow-light mb-3">Flexible Engagement Models</p>
            <h2 className="text-[clamp(1.75rem,5.2vw,2.625rem)] font-bold text-navy leading-[1.18]">
              Hire the Way Your Operations{' '}
              <span className="script-accent-light">Demand</span>
            </h2>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ENGAGEMENT_MODELS.map((model) => (
              <StaggerItem key={model.id}>
                <div className="h-full bg-ivory rounded-[24px] p-6 sm:p-8 border border-navy/8 hover:border-gold/50 shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="w-12 h-12 rounded-2xl bg-navy text-gold flex items-center justify-center shrink-0">
                      <DynamicIcon name={model.icon} className="w-6 h-6" />
                    </span>
                    <span className="px-3 py-1 rounded-full bg-royal/10 text-royal text-xs font-semibold">
                      {model.badge}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-navy">{model.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{model.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ================================================================
          FAQ ACCORDION (5 Employer Questions)
      ================================================================ */}
      <section className="py-16 md:py-24">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <p className="eyebrow-light mb-3">Employer FAQs</p>
            <h2 className="text-[clamp(1.75rem,5.2vw,2.625rem)] font-bold text-navy leading-[1.18]">
              Clear Answers Before You{' '}
              <span className="script-accent-light">Hire</span>
            </h2>
          </Reveal>

          <div className="space-y-3.5">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              const buttonId = `faq-btn-${idx}`;
              const panelId = `faq-panel-${idx}`;
              return (
                <div
                  key={faq.question}
                  className={`bg-white rounded-[20px] border transition-colors ${
                    isOpen ? 'border-gold/60 shadow-[var(--shadow-card)]' : 'border-navy/8'
                  }`}
                >
                  <button
                    id={buttonId}
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="w-full min-h-[60px] px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-[20px]"
                  >
                    <span className="font-sans text-sm sm:text-base font-semibold text-navy">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-royal shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-gold-dark' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-5 pt-2 text-sm sm:text-[15px] text-muted leading-relaxed border-t border-navy/6">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================
          CONTACT SECTION (id="contact", Split Layout + WhatsApp Enquiry)
      ================================================================ */}
      <section id="contact" className="py-16 md:py-24 scroll-mt-36 lg:scroll-mt-40">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <p className="eyebrow-light mb-3">Direct Manpower Desk</p>
            <h2 className="text-[clamp(1.75rem,5.2vw,2.625rem)] font-bold text-navy leading-[1.18]">
              Get a <span className="script-accent-light">Fast</span> Staffing Quote
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-stretch">
            {/* Left Column — Navy Contact Info Card */}
            <Reveal className="lg:col-span-5">
              <div className="h-full bg-navy hero-navy-bg text-white rounded-[24px] p-6 sm:p-9 lg:p-10 shadow-[var(--shadow-card-hover)] border border-gold/25 flex flex-col justify-between gap-8">
                <div className="space-y-6">
                  <div>
                    <p className="eyebrow mb-2">Reach Us Directly</p>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                      {BRAND.fullName}
                    </h3>
                  </div>

                  <div className="space-y-4 pt-2">
                    <a
                      href={`tel:${BRAND.phoneRaw}`}
                      className="flex items-start gap-3.5 sm:gap-4 p-4 rounded-2xl bg-white/6 hover:bg-white/10 border border-white/10 transition-colors"
                    >
                      <span className="w-11 h-11 rounded-xl bg-gold/15 text-gold flex items-center justify-center shrink-0">
                        <Phone className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs uppercase tracking-wider text-white/65">Phone</p>
                        <p className="text-base font-semibold text-white mt-0.5 break-words">
                          {BRAND.phoneDisplay}
                        </p>
                      </div>
                    </a>

                    <a
                      href={defaultMailto}
                      onClick={handleOpenEmailModal}
                      className="flex items-center gap-3 sm:gap-4 p-3.5 sm:p-4 rounded-2xl bg-white/6 hover:bg-white/10 border border-white/10 transition-colors"
                    >
                      <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gold/15 text-gold flex items-center justify-center shrink-0">
                        <Mail className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs uppercase tracking-wider text-white/65">Email</p>
                        <p className="text-[clamp(11px,3.1vw,14px)] lg:text-[13px] xl:text-sm font-semibold text-white mt-0.5 whitespace-nowrap">
                          {BRAND.email}
                        </p>
                      </div>
                    </a>

                    <div className="flex items-start gap-3.5 sm:gap-4 p-4 rounded-2xl bg-white/6 border border-white/10">
                      <span className="w-11 h-11 rounded-xl bg-gold/15 text-gold flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs uppercase tracking-wider text-white/65">
                          Service Area
                        </p>
                        <p className="text-base font-semibold text-white mt-0.5 break-words">
                          {BRAND.serviceArea}
                        </p>
                        <p className="text-xs text-white/65 mt-0.5 break-words">
                          Bhubaneswar, Cuttack, Rourkela, Sambalpur &amp; nationwide
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 sm:gap-4 p-4 rounded-2xl bg-white/6 border border-white/10">
                      <span className="w-11 h-11 rounded-xl bg-gold/15 text-gold flex items-center justify-center shrink-0">
                        <Clock className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs uppercase tracking-wider text-white/65">
                          Working Hours
                        </p>
                        <p className="text-base font-semibold text-white mt-0.5 break-words">
                          {BRAND.workingHours}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 pt-4 border-t border-white/12">
                  <a
                    href={`${BRAND.whatsappUrl}?text=${encodeURIComponent(BRAND.whatsappDefaultMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[50px] rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-navy-deep font-semibold text-sm flex items-center justify-center gap-2.5 transition-colors shadow-lg px-4"
                  >
                    <MessageCircle className="w-5 h-5 fill-current shrink-0" aria-hidden="true" />
                    <span>Instant WhatsApp Chat</span>
                  </a>

                  <a
                    href={defaultMailto}
                    onClick={handleOpenEmailModal}
                    className="w-full min-h-[48px] rounded-full bg-white/8 hover:bg-white/14 border border-gold/45 text-white font-semibold text-sm flex items-center justify-center gap-2.5 transition-colors px-4"
                  >
                    <Mail className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                    <span>Send Pre-filled Email</span>
                  </a>

                  <div className="pt-2">
                    <TrustBadgesRow variant="dark" />
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right Column — Clean Enquiry Form (16px inputs on mobile prevent iOS Safari zoom) */}
            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="h-full bg-white rounded-[24px] p-6 sm:p-9 lg:p-10 shadow-[var(--shadow-credibility)] border border-navy/8">
                {submittedWaUrl || submittedGmailUrl || submittedMailtoUrl ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-8 sm:py-10 space-y-5">
                    <span className="w-16 h-16 rounded-full bg-[#25D366]/15 text-[#15803D] flex items-center justify-center">
                      <CheckCircle2 className="w-9 h-9" aria-hidden="true" />
                    </span>
                    <div className="space-y-2 max-w-md">
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-navy">
                        {submittedChannel === 'email'
                          ? 'Enquiry Ready in Email'
                          : 'Enquiry Ready on WhatsApp'}
                      </h3>
                      <p className="text-sm sm:text-base text-muted leading-relaxed">
                        Thank you, <strong className="text-navy">{form.name}</strong>. Your
                        staffing brief for{' '}
                        <strong className="text-navy">
                          {form.workerCount} {form.manpowerType}
                        </strong>{' '}
                        has been pre-filled for WhatsApp and Email ({BRAND.email}). If the window
                        did not open automatically, choose an option below.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 w-full max-w-md">
                      {/* Mobile primary email button */}
                      <a
                        href={submittedMailtoUrl}
                        className="sm:hidden btn-gold inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-full text-sm font-semibold"
                      >
                        <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Open Gmail / Mail App</span>
                      </a>

                      {/* Desktop Gmail Web + Mail App buttons */}
                      <a
                        href={submittedGmailUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hidden sm:inline-flex btn-gold items-center justify-center gap-2 min-h-[48px] px-5 rounded-full text-sm font-semibold"
                      >
                        <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Open in Gmail</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </a>
                      <a
                        href={submittedMailtoUrl}
                        className="hidden sm:inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-full bg-navy hover:bg-navy-light text-white text-sm font-semibold transition-colors"
                      >
                        <Smartphone className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                        <span>Open Mail App</span>
                      </a>

                      <a
                        href={submittedWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sm:col-span-2 inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-navy-deep text-sm font-semibold transition-colors"
                      >
                        <MessageCircle className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
                        <span>Open WhatsApp</span>
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedWaUrl('');
                        setSubmittedGmailUrl('');
                        setSubmittedMailtoUrl('');
                        setForm({
                          name: '',
                          company: '',
                          phone: '',
                          manpowerType: SERVICES[0].title,
                          workerCount: '',
                          message: '',
                        });
                      }}
                      className="min-h-[44px] px-5 rounded-full text-xs sm:text-sm font-medium text-royal hover:text-navy underline underline-offset-4 transition-colors cursor-pointer"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="pb-2 border-b border-navy/8">
                      <h3 className="font-display text-2xl font-bold text-navy">
                        Request Manpower Quote
                      </h3>
                      <p className="text-sm text-muted mt-1">
                        Fill in your requirement — takes less than 30 seconds.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Name */}
                      <div>
                        <label
                          htmlFor="enquiry-name"
                          className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5"
                        >
                          Your Name <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="enquiry-name"
                          type="text"
                          autoComplete="name"
                          value={form.name}
                          onChange={(e) => handleFieldChange('name', e.target.value)}
                          placeholder="e.g. Rajesh Mohanty"
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
                          className={`w-full min-h-[48px] px-4 rounded-xl bg-ivory/70 border text-base sm:text-[15px] text-ink placeholder:text-muted/65 focus:outline-none focus:ring-2 focus:ring-gold transition-colors ${
                            errors.name ? 'border-red-500' : 'border-navy/15 focus:border-gold'
                          }`}
                        />
                        {errors.name && (
                          <p id="enquiry-name-error" role="alert" className="mt-1.5 text-xs text-red-600 font-medium">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      {/* Company */}
                      <div>
                        <label
                          htmlFor="enquiry-company"
                          className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5"
                        >
                          Company Name <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="enquiry-company"
                          type="text"
                          autoComplete="organization"
                          value={form.company}
                          onChange={(e) => handleFieldChange('company', e.target.value)}
                          placeholder="e.g. Kalinga Industries Pvt Ltd"
                          aria-invalid={Boolean(errors.company)}
                          aria-describedby={errors.company ? 'enquiry-company-error' : undefined}
                          className={`w-full min-h-[48px] px-4 rounded-xl bg-ivory/70 border text-base sm:text-[15px] text-ink placeholder:text-muted/65 focus:outline-none focus:ring-2 focus:ring-gold transition-colors ${
                            errors.company ? 'border-red-500' : 'border-navy/15 focus:border-gold'
                          }`}
                        />
                        {errors.company && (
                          <p id="enquiry-company-error" role="alert" className="mt-1.5 text-xs text-red-600 font-medium">
                            {errors.company}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Phone */}
                      <div>
                        <label
                          htmlFor="enquiry-phone"
                          className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5"
                        >
                          Phone Number <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="enquiry-phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          value={form.phone}
                          onChange={(e) => handleFieldChange('phone', e.target.value)}
                          placeholder="e.g. 98610 12345"
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? 'enquiry-phone-error' : undefined}
                          className={`w-full min-h-[48px] px-4 rounded-xl bg-ivory/70 border text-base sm:text-[15px] text-ink placeholder:text-muted/65 focus:outline-none focus:ring-2 focus:ring-gold transition-colors ${
                            errors.phone ? 'border-red-500' : 'border-navy/15 focus:border-gold'
                          }`}
                        />
                        {errors.phone && (
                          <p id="enquiry-phone-error" role="alert" className="mt-1.5 text-xs text-red-600 font-medium">
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      {/* Number of Workers */}
                      <div>
                        <label
                          htmlFor="enquiry-count"
                          className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5"
                        >
                          Number of Workers <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="enquiry-count"
                          type="number"
                          inputMode="numeric"
                          pattern="[0-9]*"
                          min="1"
                          value={form.workerCount}
                          onChange={(e) => handleFieldChange('workerCount', e.target.value)}
                          placeholder="e.g. 15"
                          aria-invalid={Boolean(errors.workerCount)}
                          aria-describedby={errors.workerCount ? 'enquiry-count-error' : undefined}
                          className={`w-full min-h-[48px] px-4 rounded-xl bg-ivory/70 border text-base sm:text-[15px] text-ink placeholder:text-muted/65 focus:outline-none focus:ring-2 focus:ring-gold transition-colors ${
                            errors.workerCount
                              ? 'border-red-500'
                              : 'border-navy/15 focus:border-gold'
                          }`}
                        />
                        {errors.workerCount && (
                          <p id="enquiry-count-error" role="alert" className="mt-1.5 text-xs text-red-600 font-medium">
                            {errors.workerCount}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Manpower Required Dropdown (Custom arrow for uniform iOS/Android/Firefox/Edge styling) */}
                    <div>
                      <label
                        htmlFor="enquiry-type"
                        className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5"
                      >
                        Manpower Required <span className="text-red-600">*</span>
                      </label>
                      <div className="relative">
                        <select
                          id="enquiry-type"
                          value={form.manpowerType}
                          onChange={(e) => handleFieldChange('manpowerType', e.target.value)}
                          aria-invalid={Boolean(errors.manpowerType)}
                          aria-describedby={errors.manpowerType ? 'enquiry-type-error' : undefined}
                          className={`w-full min-h-[48px] pl-4 pr-11 rounded-xl bg-ivory/70 border text-base sm:text-[15px] text-ink appearance-none focus:outline-none focus:ring-2 focus:ring-gold transition-colors cursor-pointer ${
                            errors.manpowerType
                              ? 'border-red-500'
                              : 'border-navy/15 focus:border-gold'
                          }`}
                        >
                          {MANPOWER_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          className="w-5 h-5 text-navy/60 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
                          aria-hidden="true"
                        />
                      </div>
                      {errors.manpowerType && (
                        <p id="enquiry-type-error" role="alert" className="mt-1.5 text-xs text-red-600 font-medium">
                          {errors.manpowerType}
                        </p>
                      )}
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        htmlFor="enquiry-message"
                        className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5"
                      >
                        Job Location, Shift or Role Notes
                      </label>
                      <textarea
                        id="enquiry-message"
                        rows="3"
                        value={form.message}
                        onChange={(e) => handleFieldChange('message', e.target.value)}
                        placeholder="Share city/site location, required start date, or specific trade skills..."
                        className="w-full p-4 rounded-xl bg-ivory/70 border border-navy/15 focus:border-gold text-base sm:text-[15px] text-ink placeholder:text-muted/65 focus:outline-none focus:ring-2 focus:ring-gold transition-colors resize-y"
                      />
                    </div>

                    {/* Submit via WhatsApp or Email */}
                    <div className="pt-2 space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <button
                          type="submit"
                          className="btn-gold w-full min-h-[54px] px-5 rounded-full font-semibold text-sm sm:text-[15px] flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>Send via WhatsApp</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => submitEnquiry('email')}
                          className="w-full min-h-[54px] px-5 rounded-full bg-navy hover:bg-navy-light text-white font-semibold text-sm sm:text-[15px] flex items-center justify-center gap-2 transition-colors shadow-md cursor-pointer"
                        >
                          <Mail className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                          <span>Send via Email</span>
                        </button>
                      </div>

                      <TrustBadgesRow variant="light" className="justify-center" />
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================================================================
          FINAL CTA BAND
      ================================================================ */}
      <FinalCtaBand
        headingStart="Need urgent staffing across Odisha or"
        headingScript="India"
        headingEnd="?"
      />
    </PageTransition>
  );
}
