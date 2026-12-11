import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, Compass, Target } from 'lucide-react';
import { ABOUT_CONTENT } from '../data/siteData';
import { DynamicIcon } from '../components/IconMap';
import {
  CountUpNumber,
  PageTransition,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';
import { SlantedDivider } from '../components/SlantedDivider';
import { FinalCtaBand } from '../components/FinalCtaBand';
import { TrustBadgesRow } from '../components/TrustBadgesRow';

export function AboutPage() {
  return (
    <PageTransition>
      {/* ================================================================
          PAGE HERO (Navy, Shorter, With Breadcrumb & Slanted Bottom)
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
                  About Us
                </li>
              </ol>
            </nav>

            <p className="eyebrow mb-3">Our Story &amp; Standards</p>
            <h1 className="text-[clamp(2rem,6vw,3.5rem)] font-bold leading-[1.14] tracking-tight max-w-3xl">
              About Trueforce Manpower{' '}
              <span className="script-accent">Solutions</span>
            </h1>
          </Reveal>
        </div>

        <SlantedDivider fill="#FBF8F1" direction="left-to-right" position="bottom" />
      </section>

      {/* ================================================================
          BRAND STORY (Split Layout — Image Left, Text Right)
      ================================================================ */}
      <section className="py-16 md:py-24 overflow-x-clip">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-14 items-center">
            {/* Image Left + Decorative Champagne Blobs */}
            <Reveal className="lg:col-span-6 relative">
              <div
                className="absolute -top-4 -left-3 sm:-top-5 sm:-left-6 w-32 h-32 sm:w-40 sm:h-40 rounded-[28px] sm:rounded-[32px] bg-gold/20 pointer-events-none"
                aria-hidden="true"
              />
              <div
                className="absolute -bottom-4 -right-3 sm:-bottom-5 sm:-right-4 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-sky-tint/40 pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative z-10 rounded-[24px] overflow-hidden shadow-[var(--shadow-card-hover)] photo-duotone aspect-[4/3] bg-navy">
                <img
                  src="/images/about-story.webp"
                  alt="Trueforce Manpower Solutions recruitment and operations leadership collaborating"
                  width="960"
                  height="720"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>

            {/* Brand Story Copy Right */}
            <Reveal delay={0.1} className="lg:col-span-6 space-y-6">
              <p className="eyebrow-light">Who We Are</p>
              <h2 className="text-[clamp(1.75rem,5vw,2.5rem)] font-bold text-navy leading-[1.18]">
                Raising the Standard of Workforce{' '}
                <span className="script-accent-light">Excellence</span>
              </h2>

              <p className="text-ink text-base sm:text-[17px] leading-[1.75]">
                {ABOUT_CONTENT.story}
              </p>

              <TrustBadgesRow variant="light" className="pt-1" />

              <div className="pt-2">
                <Link
                  to="/services#contact"
                  className="btn-gold inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 rounded-full text-sm font-semibold w-full sm:w-auto"
                >
                  <span>Partner With Trueforce</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================================================================
          MISSION & VISION (Two Large Side-by-Side Rounded Cards)
      ================================================================ */}
      <section className="py-12 md:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
            {/* Mission Card — Midnight Navy with Gold Accent */}
            <Reveal>
              <div className="h-full bg-navy hero-navy-bg text-white rounded-[24px] p-6 sm:p-10 lg:p-12 shadow-[var(--shadow-card-hover)] border border-gold/30 flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  <span className="w-14 h-14 rounded-2xl bg-gold/15 border border-gold/40 text-gold flex items-center justify-center">
                    <Target className="w-7 h-7" aria-hidden="true" />
                  </span>
                  <p className="eyebrow">Our Mission</p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white leading-snug">
                    Delivering Dependable Workforce Value
                  </h2>
                  <p className="text-white/85 text-base sm:text-[17px] leading-[1.75]">
                    {ABOUT_CONTENT.mission}
                  </p>
                </div>
                <div className="h-1 w-20 rounded-full bg-gradient-to-r from-gold to-gold-light" aria-hidden="true" />
              </div>
            </Reveal>

            {/* Vision Card — White with Royal Blue Accent */}
            <Reveal delay={0.1}>
              <div className="h-full bg-white text-ink rounded-[24px] p-6 sm:p-10 lg:p-12 shadow-[var(--shadow-card)] border border-navy/8 flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  <span className="w-14 h-14 rounded-2xl bg-royal/10 border border-royal/20 text-royal flex items-center justify-center">
                    <Compass className="w-7 h-7" aria-hidden="true" />
                  </span>
                  <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-royal">
                    Our Vision
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy leading-snug">
                    Setting the Benchmark for Industry Trust
                  </h2>
                  <p className="text-muted text-base sm:text-[17px] leading-[1.75]">
                    {ABOUT_CONTENT.vision}
                  </p>
                </div>
                <div className="h-1 w-20 rounded-full bg-royal" aria-hidden="true" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================================================================
          CORE VALUES (4 Icon Cards)
      ================================================================ */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-12 md:mb-14">
            <p className="eyebrow-light mb-3">What Guides Us</p>
            <h2 className="text-[clamp(1.75rem,5.2vw,2.625rem)] font-bold text-navy leading-[1.18]">
              Core Values Behind Every{' '}
              <span className="script-accent-light">Placement</span>
            </h2>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ABOUT_CONTENT.values.map((val) => (
              <StaggerItem key={val.id}>
                <div className="h-full bg-white rounded-[24px] p-6 sm:p-7 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] border border-navy/6 transition-all duration-300 hover:-translate-y-1.5 flex flex-col gap-4">
                  <span className="w-12 h-12 rounded-2xl bg-royal/10 text-royal flex items-center justify-center shrink-0">
                    <DynamicIcon name={val.icon} className="w-6 h-6" />
                  </span>
                  <h3 className="font-display text-xl font-bold text-navy">{val.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{val.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ================================================================
          STATS BAND WITH COUNT-UP NUMBERS
      ================================================================ */}
      <section aria-label="Trueforce impact metrics" className="py-12 md:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="bg-navy hero-navy-bg rounded-[28px] px-5 py-10 sm:px-10 sm:py-14 border border-gold/25 shadow-[var(--shadow-card-hover)]">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-6 text-center">
                {ABOUT_CONTENT.stats.map((stat) => (
                  <div key={stat.id} className="space-y-2">
                    <p className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold text-gold-light">
                      <CountUpNumber target={stat.value} suffix={stat.suffix} />
                    </p>
                    <p className="text-xs sm:text-sm font-medium text-white/80 max-w-[180px] mx-auto">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================================================================
          FINAL CTA BAND
      ================================================================ */}
      <FinalCtaBand
        headingStart="Ready for a staffing partner you can"
        headingScript="trust"
        headingEnd="long-term?"
      />
    </PageTransition>
  );
}
