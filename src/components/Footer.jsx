import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND, SERVICES, buildMailtoUrl } from '../data/siteData';
import { useEmailModal } from './EmailModalContext';

export function Footer() {
  const year = new Date().getFullYear();
  const { openEmailModal } = useEmailModal();
  const defaultMailto = buildMailtoUrl();

  const handleOpenEmail = (e) => {
    e.preventDefault();
    openEmailModal();
  };

  return (
    <footer className="bg-navy-deep text-white relative">
      {/* Thin Gold Top Divider */}
      <div
        className="h-[2px] w-full bg-gradient-to-r from-transparent via-gold to-transparent"
        aria-hidden="true"
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16 pb-[calc(6.5rem+env(safe-area-inset-bottom,0px))] md:pb-20 lg:pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.45fr_0.75fr_1fr_1.45fr] gap-10 lg:gap-6 xl:gap-8 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-1 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-white/10 border border-gold/40 flex items-center justify-center shrink-0">
                <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none" aria-hidden="true">
                  <path d="M6 9H30V14H20.8V28H15.2V14H6V9Z" fill="#D4A63A" />
                  <circle cx="28" cy="25" r="3" fill="#F0CF7A" />
                </svg>
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-display text-xl font-bold text-gold">{BRAND.name}</span>
                <span className="text-[11px] font-medium tracking-[0.14em] uppercase text-white/90">
                  {BRAND.subName}
                </span>
              </span>
            </Link>

            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              {BRAND.tagline} Delivering reliable skilled and unskilled manpower, recruitment, and
              workforce outsourcing across Odisha and Pan-India.
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={`${BRAND.whatsappUrl}?text=${encodeURIComponent(BRAND.whatsappDefaultMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-navy-deep font-semibold text-sm transition-colors shadow-lg"
              >
                <MessageCircle className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>

              <a
                href={defaultMailto}
                onClick={handleOpenEmail}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-white/8 hover:bg-white/14 border border-gold/40 text-white font-semibold text-sm transition-colors"
              >
                <Mail className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                <span>Email Us</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              Quick Links
            </h3>
            <ul className="space-y-1.5 sm:space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-white/80 hover:text-gold-light transition-colors inline-flex items-center min-h-[40px] sm:min-h-0 py-1">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-white/80 hover:text-gold-light transition-colors inline-flex items-center min-h-[40px] sm:min-h-0 py-1">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-white/80 hover:text-gold-light transition-colors inline-flex items-center min-h-[40px] sm:min-h-0 py-1">
                  Services
                </Link>
              </li>
              <li>
                <Link
                  to="/services#contact"
                  className="text-white/80 hover:text-gold-light transition-colors inline-flex items-center min-h-[40px] sm:min-h-0 py-1"
                >
                  Request Manpower
                </Link>
              </li>
            </ul>
          </div>

          {/* Services List */}
          <div className="space-y-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              Manpower Supply
            </h3>
            <ul className="space-y-1.5 sm:space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.slug}`}
                    className="text-white/80 hover:text-gold-light transition-colors inline-flex items-center min-h-[40px] sm:min-h-0 py-1"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Block */}
          <div className="sm:col-span-2 lg:col-span-1 space-y-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              Contact Us
            </h3>
            <ul className="space-y-3.5 text-sm text-white/80">
              <li>
                <a
                  href={`tel:${BRAND.phoneRaw}`}
                  className="inline-flex items-start gap-3 hover:text-gold-light transition-colors py-1"
                >
                  <Phone className="w-4 h-4 text-gold mt-1 shrink-0" aria-hidden="true" />
                  <span className="font-medium text-white break-words">{BRAND.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={defaultMailto}
                  onClick={handleOpenEmail}
                  className="inline-flex items-center gap-2.5 sm:gap-3 hover:text-gold-light transition-colors py-1 max-w-full"
                >
                  <Mail className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                  <span className="font-medium text-white text-[clamp(12px,3.6vw,14px)] lg:text-[13px] xl:text-sm whitespace-nowrap">
                    {BRAND.email}
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold mt-1 shrink-0" aria-hidden="true" />
                <span className="min-w-0 break-words">{BRAND.location} (Serving {BRAND.serviceArea})</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-gold mt-1 shrink-0" aria-hidden="true" />
                <span className="min-w-0 break-words">{BRAND.workingHours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 grid grid-cols-1 md:grid-cols-3 items-center gap-3 text-xs text-white/60 text-center">
          <p className="md:text-left">
            © {year} {BRAND.fullName}. All rights reserved.
          </p>
          <p className="text-white/75">
            Built by{' '}
            <a
              href="https://growitate.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold uppercase tracking-wide text-gold hover:text-gold-light underline-offset-4 hover:underline transition-colors inline-block py-1 md:py-0"
            >
              GROWITATE
            </a>
          </p>
          <p className="text-white/55 md:text-right">
            Reliable Workforce Solutions across Odisha &amp; India
          </p>
        </div>
      </div>
    </footer>
  );
}
