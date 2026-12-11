import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import { BRAND } from '../data/siteData';
import { MagneticButton, Reveal } from './MotionPrimitives';
import { SlantedDivider } from './SlantedDivider';
import { TrustBadgesRow } from './TrustBadgesRow';

export function FinalCtaBand({
  topFill = '#FBF8F1',
  headingStart = 'Need a reliable team? Let’s',
  headingScript = 'build',
  headingEnd = 'it.',
  subcopy = 'Share your requirement and get verified shortlists across Odisha & India.',
}) {
  return (
    <section className="relative bg-navy hero-navy-bg text-white overflow-hidden">
      {/* Slanted Top Edge Cutting In From Previous Light Section */}
      <SlantedDivider fill={topFill} direction="right-to-left" position="top" />

      {/* Decorative Soft Gold Glow */}
      <div
        className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-[540px] max-w-[95vw] h-[260px] rounded-full bg-gold/18 blur-[100px]"
        aria-hidden="true"
      />

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center">
        <Reveal>
          <p className="eyebrow mb-4">Fast, Verified Manpower Mobilisation</p>
          <h2 className="text-[clamp(1.75rem,5.5vw,3rem)] font-bold leading-[1.16] tracking-tight max-w-2xl mx-auto">
            {headingStart}{' '}
            <span className="script-accent">{headingScript}</span>{' '}
            {headingEnd}
          </h2>
          <p className="mt-5 text-base sm:text-[17px] text-white/80 max-w-xl mx-auto leading-relaxed">
            {subcopy}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 max-w-md sm:max-w-none mx-auto">
            <MagneticButton className="w-full sm:w-auto">
              <Link
                to="/services#contact"
                className="btn-gold inline-flex items-center justify-center gap-2.5 min-h-[52px] px-8 rounded-full font-semibold text-sm sm:text-base w-full sm:w-auto"
              >
                <span>Request Manpower</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
            </MagneticButton>

            <a
              href={`tel:${BRAND.phoneRaw}`}
              className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 rounded-full border border-white/25 hover:border-gold/70 hover:bg-white/8 text-white font-medium text-sm sm:text-base transition-all w-full sm:w-auto"
            >
              <Phone className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
              <span>Call {BRAND.phoneDisplay}</span>
            </a>
          </div>

          <TrustBadgesRow variant="dark" className="justify-center mt-8" />
        </Reveal>
      </div>
    </section>
  );
}
