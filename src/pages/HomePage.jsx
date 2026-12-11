import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Phone, Play, ShieldCheck } from 'lucide-react';
import {
  BRAND,
  HERO_TRUST_ITEMS,
  PROCESS_STEPS,
  SERVICES,
  WHY_CHOOSE_TILES,
} from '../data/siteData';
import { DynamicIcon } from '../components/IconMap';
import {
  CountUpNumber,
  EASE_OUT,
  MagneticButton,
  PageTransition,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';
import { SlantedDivider } from '../components/SlantedDivider';
import { FinalCtaBand } from '../components/FinalCtaBand';
import { TrustBadgesRow } from '../components/TrustBadgesRow';
import { VideoModal } from '../components/VideoModal';

export function HomePage() {
  const [videoOpen, setVideoOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const heroRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  // Only enable subtle hero image parallax on desktop so mobile stacked portrait never overlaps divider/cards
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    if (mq.addEventListener) {
      mq.addEventListener('change', update);
      return () => mq.removeEventListener('change', update);
    }
    mq.addListener(update);
    return () => mq.removeListener(update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, shouldReduceMotion || !isDesktop ? 0 : 48]
  );

  const anchorTile = WHY_CHOOSE_TILES.find((t) => t.anchor);
  const regularTiles = WHY_CHOOSE_TILES.filter((t) => !t.anchor && t.id !== 'support');
  const supportTile = WHY_CHOOSE_TILES.find((t) => t.id === 'support');

  return (
    <PageTransition>
      {/* ================================================================
          A. HERO SECTION (Midnight Navy, Slanted Bottom Edge)
      ================================================================ */}
      <section
        ref={heroRef}
        className="relative hero-navy-bg text-white pt-[calc(6.25rem+env(safe-area-inset-top,0px))] sm:pt-32 lg:pt-36 overflow-hidden"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pb-28 sm:pb-36 lg:pb-40">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-10 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-7 space-y-6">
              <motion.p
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE_OUT }}
                className="eyebrow inline-flex items-center gap-2.5"
              >
                <span className="w-6 h-[2px] bg-gold rounded-full shrink-0" aria-hidden="true" />
                <span>Odisha’s Trusted Workforce Partner</span>
              </motion.p>

              <motion.h1
                initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08, ease: EASE_OUT }}
                className="text-[clamp(2.125rem,7.2vw,3.75rem)] font-bold leading-[1.1] tracking-tight text-white"
              >
                Building Teams.
                <br />
                Driving <span className="script-accent">Success.</span>
              </motion.h1>

              <motion.p
                initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.16, ease: EASE_OUT }}
                className="text-base sm:text-[17px] text-white/78 leading-[1.7] max-w-lg"
              >
                Verified skilled and unskilled manpower, recruitment, and workforce outsourcing
                across Odisha and India.
              </motion.p>

              {/* Primary + Secondary CTAs */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.24, ease: EASE_OUT }}
                className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
              >
                <MagneticButton className="w-full sm:w-auto">
                  <Link
                    to="/services#contact"
                    className="btn-gold inline-flex items-center justify-center gap-2.5 min-h-[54px] px-7 sm:px-8 rounded-full font-semibold text-sm sm:text-base w-full sm:w-auto"
                  >
                    <span>Hire Manpower Today</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                </MagneticButton>

                <a
                  href={`tel:${BRAND.phoneRaw}`}
                  className="inline-flex items-center justify-center gap-2.5 min-h-[54px] px-7 rounded-full border border-white/25 hover:border-gold/70 hover:bg-white/8 text-white font-medium text-sm sm:text-base transition-all w-full sm:w-auto"
                >
                  <Phone className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                  <span>Call {BRAND.phoneShort}</span>
                </a>
              </motion.div>

              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.34 }}
                className="pt-2"
              >
                <TrustBadgesRow variant="dark" />
              </motion.div>
            </div>

            {/* Right Visual Column */}
            <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
              <motion.div
                style={{ y: heroImageY }}
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.15, ease: EASE_OUT }}
                className="relative w-full max-w-[380px] sm:max-w-[420px]"
              >
                {/* Decorative Warm Champagne-Slate Rounded-Square (Top Right behind image) */}
                <div
                  className="absolute -top-4 -right-3 sm:-top-5 sm:-right-6 w-36 h-36 sm:w-52 sm:h-52 rounded-[32px] sm:rounded-[36px] bg-gold/18 border border-gold/25 pointer-events-none"
                  aria-hidden="true"
                />

                {/* Decorative Accent Corner Blob (Bottom Right) */}
                <div
                  className="absolute -bottom-4 -right-3 sm:-bottom-5 sm:-right-6 w-24 h-24 sm:w-32 sm:h-32 rounded-tl-[16px] rounded-tr-[16px] rounded-bl-[56px] rounded-br-[56px] bg-gold/75 pointer-events-none z-20"
                  aria-hidden="true"
                />

                {/* Decorative Subtle Gold Circle (Top Left) */}
                <div
                  className="absolute -top-3 -left-3 w-16 h-16 rounded-full bg-gold/20 blur-xl pointer-events-none"
                  aria-hidden="true"
                />

                {/* Hero Workforce Portrait Frame */}
                <div className="relative z-10 rounded-[28px] overflow-hidden border border-white/15 shadow-[0_28px_64px_rgba(0,0,0,0.45)] photo-duotone bg-navy-light aspect-[4/5]">
                  <img
                    src="/images/hero-team.webp"
                    alt="Trueforce Manpower Solutions verified workforce team in safety gear and smart-casual supervision"
                    width="800"
                    height="1000"
                    fetchPriority="high"
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                {/* Floating Verified Badge (Safe inset on mobile, editorial overhang on sm+) */}
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.42, ease: EASE_OUT }}
                  className="absolute bottom-4 left-3 right-3 sm:right-auto sm:bottom-6 sm:-left-7 z-30 bg-white text-navy rounded-2xl px-3.5 sm:px-4 py-3 shadow-[0_18px_40px_rgba(7,18,43,0.35)] border border-gold/30 flex items-center gap-3 sm:max-w-[260px]"
                >
                  <span className="w-10 h-10 rounded-xl bg-navy text-gold flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="leading-tight min-w-0">
                    <p className="text-xs font-bold text-navy">Verified &amp; Reliable Workforce</p>
                    <p className="text-[11px] text-muted mt-0.5">ID-checked &amp; trade-screened</p>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Slanted Diagonal Cut Into Warm Ivory */}
        <SlantedDivider fill="#FBF8F1" direction="left-to-right" position="bottom" />
      </section>

      {/* ================================================================
          B. FLOATING WHITE CREDIBILITY CARD (Overlaps Hero & Ivory)
      ================================================================ */}
      <section aria-label="Key credibility highlights" className="relative z-20 -mt-14 sm:-mt-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1200px] mx-auto">
          <Reveal y={20}>
            <div className="bg-white rounded-[24px] shadow-[var(--shadow-credibility)] border border-navy/6 px-5 py-6 sm:px-8 sm:py-9">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7 lg:gap-0 lg:divide-x lg:divide-navy/10">
                {HERO_TRUST_ITEMS.map((item) => (
                  <div
                    key={item.id}
                    className="lg:px-7 first:lg:pl-2 last:lg:pr-2 flex flex-col items-start gap-3"
                  >
                    <span className="w-11 h-11 rounded-2xl bg-royal/8 text-royal flex items-center justify-center shrink-0">
                      <DynamicIcon name={item.icon} className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      {item.isCounter ? (
                        <p className="font-display text-2xl sm:text-[26px] font-bold text-navy leading-tight">
                          <CountUpNumber
                            target={item.countTarget}
                            suffix={item.countSuffix}
                            className="text-gold-dark"
                          />{' '}
                          <span className="text-lg font-semibold text-navy">{item.title}</span>
                        </p>
                      ) : (
                        <h2 className="font-sans text-[15px] font-bold text-navy leading-snug">
                          {item.title}
                        </h2>
                      )}
                      <p className="mt-1.5 text-[13px] text-muted leading-relaxed">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Minimal Conversion Link Directly After Stats */}
            <div className="mt-3 text-center">
              <Link
                to="/services#contact"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3 py-2 text-sm font-semibold text-royal hover:text-navy transition-colors underline decoration-gold decoration-2 underline-offset-4"
              >
                <span>Need staff urgently? Request a quick quote</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================================================================
          C. "WHO WE SUPPLY" — Audience-Segmented Workforce Cards
      ================================================================ */}
      <section className="relative py-16 md:py-24 overflow-x-clip">
        {/* Decorative Subtle Gold Pill (Right edge) */}
        <div
          className="hidden lg:block pointer-events-none absolute top-28 right-8 w-20 h-9 rounded-full bg-gold/25"
          aria-hidden="true"
        />

        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-12 md:mb-14">
            <p className="eyebrow-light mb-3">Who We Supply</p>
            <h2 className="text-[clamp(1.75rem,5.2vw,2.625rem)] font-bold text-navy leading-[1.18]">
              Powering Businesses With the{' '}
              <span className="script-accent-light">Right</span> Workforce
            </h2>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {SERVICES.map((service) => (
              <StaggerItem key={service.id}>
                <Link
                  to={`/services#${service.slug}`}
                  className="group block h-full bg-white rounded-[24px] p-4 pb-6 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] border border-navy/6 transition-all duration-300 hover:-translate-y-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  {/* Rounded Portrait Image + Floating Tag Label */}
                  <div className="relative rounded-[18px] overflow-hidden aspect-[4/5] photo-duotone bg-navy">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      width="600"
                      height="750"
                      loading="lazy"
                      decoding="async"
                      className={`w-full h-full object-cover ${service.imagePosition || 'object-center'} transition-transform duration-500 ease-out group-hover:scale-105`}
                    />
                    <span className="absolute bottom-3.5 left-3 z-10 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-navy/85 backdrop-blur-md border border-gold/40 text-xs font-semibold text-gold-light shadow-md -rotate-2 group-hover:rotate-0 transition-transform duration-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold" aria-hidden="true" />
                      {service.tag}
                    </span>
                  </div>

                  {/* Card Copy */}
                  <div className="pt-5 px-1.5 flex flex-col">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-gold shrink-0" aria-hidden="true" />
                      <h3 className="font-display text-xl font-bold text-navy group-hover:text-royal transition-colors">
                        {service.shortTitle}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-sm text-muted leading-relaxed line-clamp-3">
                      {service.shortDesc}
                    </p>

                    <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-royal w-fit">
                      <span className="relative pb-1">
                        Find out more
                        <span className="absolute left-0 bottom-0 h-[2px] w-full bg-gold origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                      </span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Post-Services Conversion CTA */}
          <Reveal className="mt-12 text-center">
            <MagneticButton className="w-full sm:w-auto">
              <Link
                to="/services"
                className="btn-gold inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 rounded-full text-sm font-semibold w-full sm:w-auto"
              >
                <span>View Detailed Services &amp; Scope</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
            </MagneticButton>
          </Reveal>
        </div>
      </section>

      {/* ================================================================
          D. OUTLINED TYPOGRAPHY FEATURE BLOCK + VIDEO STILL MODAL
      ================================================================ */}
      <section className="relative py-14 md:py-20 overflow-x-clip">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 relative">
          {/* Oversized Stroke-Only Background Word: "building" (Fluid across 320px to 4K) */}
          <span
            aria-hidden="true"
            className="outlined-display block text-[clamp(3.25rem,16vw,9.5rem)] tracking-tight -mb-4 sm:-mb-12 lg:-mb-16 pl-1 sm:pl-4"
          >
            building
          </span>

          {/* Oversized Stroke-Only Vertical Background Word: "teams" (Right Edge) */}
          <span
            aria-hidden="true"
            style={{ writingMode: 'vertical-rl' }}
            className="outlined-display hidden md:block absolute right-0 lg:right-2 top-1/2 -translate-y-1/2 text-[92px] lg:text-[132px] tracking-tight"
          >
            teams
          </span>

          {/* Centered Media Frame + Decorative Blobs */}
          <Reveal className="relative max-w-[820px] mx-auto my-2">
            {/* Decorative Champagne Rounded Square (Top Left Behind Card) */}
            <div
              className="absolute -top-5 -left-3 sm:-top-8 sm:-left-8 w-32 h-32 sm:w-52 sm:h-52 rounded-[28px] sm:rounded-[32px] bg-gold/22 pointer-events-none"
              aria-hidden="true"
            />
            {/* Decorative Muted Slate Circle (Bottom Right Behind Card) */}
            <div
              className="absolute -bottom-5 -right-3 sm:-bottom-8 sm:-right-8 w-24 h-24 sm:w-40 sm:h-40 rounded-full bg-sky-tint/45 pointer-events-none"
              aria-hidden="true"
            />

            <button
              type="button"
              onClick={() => setVideoOpen(true)}
              aria-label="Open Trueforce Manpower Solutions company showcase preview"
              className="group relative z-10 block w-full rounded-[24px] overflow-hidden [transform:translateZ(0)] shadow-[0_28px_64px_-14px_rgba(11,27,63,0.34)] aspect-[4/3] sm:aspect-[16/9] bg-navy text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-gold cursor-pointer"
            >
              <img
                src="/images/video-poster.webp"
                alt="Trueforce Manpower Solutions industrial and corporate workforce team"
                width="960"
                height="540"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              {/* Editorial Navy Vignette Overlay */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-navy-deep/92 via-navy/45 to-navy/25 transition-opacity duration-300 group-hover:opacity-90"
                aria-hidden="true"
              />

              {/* Centered Gold Play Button (Shifted up slightly on small phones to clear title) */}
              <div className="absolute inset-0 flex items-center justify-center pb-14 sm:pb-0">
                <span className="relative flex items-center justify-center w-14 h-14 sm:w-20 sm:h-20 rounded-full btn-gold transition-transform duration-300 group-hover:scale-110">
                  <span
                    className="absolute inset-0 rounded-full border-2 border-gold-light/60 scale-125 opacity-60 group-hover:scale-150 group-hover:opacity-0 transition-all duration-500"
                    aria-hidden="true"
                  />
                  <Play className="w-6 h-6 sm:w-8 sm:h-8 ml-1 fill-navy text-navy" aria-hidden="true" />
                </span>
              </div>

              {/* Bottom-Left Overlay Typography */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-8 sm:left-8 sm:right-8 flex items-end justify-between gap-4">
                <div>
                  <p className="eyebrow mb-1 sm:mb-1.5">Inside Trueforce</p>
                  <p className="font-display text-xl sm:text-3xl md:text-4xl font-bold text-white leading-tight">
                    Building Teams.
                    <br />
                    Driving <span className="script-accent">Success.</span>
                  </p>
                </div>
                <span className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/12 backdrop-blur-md border border-white/20 text-xs font-medium text-white shrink-0">
                  Watch Overview
                </span>
              </div>
            </button>
          </Reveal>
        </div>
      </section>

      {/* ================================================================
          E. WHY CHOOSE TRUEFORCE (Ivory, Balanced Bento Grid)
      ================================================================ */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-12 md:mb-14">
            <p className="eyebrow-light mb-3">Why Choose Trueforce</p>
            <h2 className="text-[clamp(1.75rem,5.2vw,2.625rem)] font-bold text-navy leading-[1.18]">
              Engineered for Employer{' '}
              <span className="script-accent-light">Confidence</span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Visual Anchor Tile (Midnight Navy + Gold, Spans 2 Rows on Desktop) */}
            {anchorTile && (
              <Reveal className="md:col-span-2 lg:col-span-1 lg:row-span-2">
                <div className="h-full bg-navy hero-navy-bg text-white rounded-[24px] p-6 sm:p-9 shadow-[var(--shadow-card-hover)] border border-gold/25 flex flex-col justify-between gap-8">
                  <div className="space-y-5">
                    <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold/15 border border-gold/35 text-xs font-semibold text-gold-light">
                      <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      {anchorTile.badge}
                    </span>

                    <span className="w-14 h-14 rounded-2xl bg-gradient-to-br from-gold to-gold-light text-navy flex items-center justify-center shadow-lg">
                      <DynamicIcon name={anchorTile.icon} className="w-7 h-7" />
                    </span>

                    <h3 className="font-display text-2xl sm:text-[28px] font-bold text-gold-light leading-snug">
                      {anchorTile.title}
                    </h3>

                    <p className="text-white/80 text-[15px] leading-relaxed">
                      {anchorTile.description}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-white/12">
                    <Link
                      to="/services#contact"
                      className="inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-gold-light hover:text-white transition-colors group"
                    >
                      <span>Request Verified Candidates</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform group-hover:translate-x-1 shrink-0"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </Reveal>
            )}

            {/* 4 White Bento Tiles */}
            {regularTiles.map((tile, i) => (
              <Reveal key={tile.id} delay={i * 0.06}>
                <div className="h-full bg-white rounded-[24px] p-6 sm:p-7 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] border border-navy/6 transition-all duration-300 hover:-translate-y-1.5 flex flex-col gap-4">
                  <span className="w-12 h-12 rounded-2xl bg-sky-tint/25 text-royal flex items-center justify-center shrink-0">
                    <DynamicIcon name={tile.icon} className="w-6 h-6" />
                  </span>
                  <h3 className="font-display text-xl font-bold text-navy">{tile.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{tile.description}</p>
                </div>
              </Reveal>
            ))}

            {/* Wide Bottom Anchor Support Tile (Full Row on Desktop) */}
            {supportTile && (
              <Reveal delay={0.18} className="md:col-span-2 lg:col-span-3">
                <div className="bg-white rounded-[24px] p-6 sm:p-8 shadow-[var(--shadow-card)] border border-navy/8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-5 min-w-0">
                    <span className="w-14 h-14 rounded-2xl bg-royal/10 text-royal flex items-center justify-center shrink-0">
                      <DynamicIcon name={supportTile.icon} className="w-7 h-7" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-navy">
                        {supportTile.title}
                      </h3>
                      <p className="mt-1 text-sm sm:text-[15px] text-muted max-w-2xl">
                        {supportTile.description}
                      </p>
                    </div>
                  </div>
                  <Link
                    to="/services#contact"
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-full bg-navy hover:bg-navy-light text-white text-sm font-semibold transition-colors shrink-0 w-full md:w-auto"
                  >
                    <span>Speak to a Coordinator</span>
                    <ArrowRight className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {/* ================================================================
          G. PROCESS — "How It Works" (4-Step Timeline With Gold Line)
      ================================================================ */}
      <section className="py-16 md:py-24 bg-white border-y border-navy/6">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-12 sm:mb-14 md:mb-16">
            <p className="eyebrow-light mb-3">How It Works</p>
            <h2 className="text-[clamp(1.75rem,5.2vw,2.625rem)] font-bold text-navy leading-[1.18]">
              From Requirement to Deployment in 4{' '}
              <span className="script-accent-light">Simple</span> Steps
            </h2>
          </Reveal>

          <div className="relative">
            {/* Connecting Horizontal Gold Line (Desktop) */}
            <div
              className="hidden lg:block absolute top-10 left-[12%] right-[12%] h-[2px] bg-gradient-to-r from-gold/30 via-gold to-gold/30"
              aria-hidden="true"
            />

            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 relative z-10">
              {PROCESS_STEPS.map((step) => (
                <StaggerItem key={step.step}>
                  <div className="flex flex-col items-start lg:items-center lg:text-center bg-ivory/75 lg:bg-transparent rounded-[24px] p-6 lg:p-2 border border-navy/6 lg:border-0 h-full">
                    <div className="relative mb-5">
                      <span className="w-20 h-20 rounded-[22px] bg-navy text-gold flex items-center justify-center shadow-[0_14px_30px_-8px_rgba(11,27,63,0.3)] border border-gold/35">
                        <DynamicIcon name={step.icon} className="w-8 h-8" />
                      </span>
                      <span className="absolute -top-2.5 -right-2.5 w-8 h-8 rounded-full bg-gradient-to-br from-gold to-gold-light text-navy text-xs font-bold flex items-center justify-center shadow-md">
                        {step.step}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-navy">{step.title}</h3>
                    <p className="mt-2.5 text-sm text-muted leading-relaxed">{step.description}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* ================================================================
          H. FINAL CTA BAND (Midnight Navy, Slanted Top, Gold Glow)
      ================================================================ */}
      <FinalCtaBand topFill="#FFFFFF" />

      {/* Lightweight Video Showcase Modal */}
      <VideoModal isOpen={videoOpen} onClose={() => setVideoOpen(false)} />
    </PageTransition>
  );
}
