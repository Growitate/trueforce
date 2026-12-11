import { CLIENT_LOGOS } from '../data/siteData';

/**
 * Placeholder Client Logo SVG Marks.
 * CLIENT EDIT: Replace each <ClientLogoSvg /> mark or swap in client <img> assets
 * inside src/data/siteData.js (CLIENT_LOGOS).
 */
function ClientLogoMark({ index, accent }) {
  const shapes = [
    <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
      <rect x="4" y="4" width="28" height="28" rx="8" fill={accent} fillOpacity="0.14" />
      <path d="M11 24L18 11L25 24H11Z" fill={accent} />
    </svg>,
    <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
      <circle cx="18" cy="18" r="14" fill={accent} fillOpacity="0.14" />
      <rect x="11" y="11" width="14" height="14" rx="3" stroke={accent} strokeWidth="2.5" />
      <circle cx="18" cy="18" r="3" fill={accent} />
    </svg>,
    <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
      <rect x="4" y="4" width="28" height="28" rx="8" fill={accent} fillOpacity="0.14" />
      <path d="M10 22H26M13 17H23M16 12H20" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
    </svg>,
    <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
      <circle cx="18" cy="18" r="14" fill={accent} fillOpacity="0.14" />
      <path d="M18 9L25 18L18 27L11 18L18 9Z" fill={accent} />
    </svg>,
    <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
      <rect x="4" y="4" width="28" height="28" rx="8" fill={accent} fillOpacity="0.14" />
      <path d="M19 9L11 20H18L17 27L25 16H18L19 9Z" fill={accent} />
    </svg>,
    <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
      <circle cx="18" cy="18" r="14" fill={accent} fillOpacity="0.14" />
      <path d="M18 11V25M11 18H25" stroke={accent} strokeWidth="3.2" strokeLinecap="round" />
    </svg>,
    <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
      <rect x="4" y="4" width="28" height="28" rx="8" fill={accent} fillOpacity="0.14" />
      <circle cx="14" cy="18" r="5" fill={accent} />
      <circle cx="22" cy="18" r="5" fill={accent} fillOpacity="0.55" />
    </svg>,
    <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
      <circle cx="18" cy="18" r="14" fill={accent} fillOpacity="0.14" />
      <path d="M11 23C11 16 16 12 24 12C24 20 19 24 11 23Z" fill={accent} />
    </svg>,
  ];

  return shapes[index % shapes.length];
}

export function LogoMarquee({
  label = 'Trusted by growing businesses across Odisha & India',
  className = '',
}) {
  // Duplicate array for seamless infinite loop
  const trackLogos = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <section
      aria-label="Client trust logos"
      className={`py-12 sm:py-16 overflow-hidden ${className}`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center">
        <p className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.16em] text-muted">
          {label}
        </p>
      </div>

      <div className="marquee-wrapper relative">
        {/* Soft Edge Fades */}
        <div
          className="hidden sm:block pointer-events-none absolute inset-y-0 left-0 w-24 z-10 bg-gradient-to-r from-ivory to-transparent"
          aria-hidden="true"
        />
        <div
          className="hidden sm:block pointer-events-none absolute inset-y-0 right-0 w-24 z-10 bg-gradient-to-l from-ivory to-transparent"
          aria-hidden="true"
        />

        <div className="marquee-track gap-4 sm:gap-5 px-4">
          {trackLogos.map((logo, idx) => (
            <div
              key={`${logo.id}-${idx}`}
              aria-hidden={idx >= CLIENT_LOGOS.length ? 'true' : undefined}
              className="group shrink-0 bg-white rounded-2xl border border-navy/8 shadow-[0_6px_20px_-6px_rgba(11,27,63,0.08)] px-5 py-3.5 min-w-[215px] flex items-center gap-3.5 grayscale opacity-75 hover:grayscale-0 hover:opacity-100 hover:border-gold/50 hover:shadow-[0_12px_28px_-8px_rgba(11,27,63,0.14)] transition-all duration-300"
            >
              <ClientLogoMark index={idx % CLIENT_LOGOS.length} accent={logo.accent} />
              <div className="leading-tight">
                <p className="font-sans text-sm font-semibold text-navy whitespace-nowrap">
                  {logo.name}
                </p>
                <p className="text-[11px] text-muted uppercase tracking-wider">
                  {logo.sector}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
