import { MessageCircle, Phone } from 'lucide-react';
import { BRAND } from '../data/siteData';

export function FloatingActions() {
  const waHref = `${BRAND.whatsappUrl}?text=${encodeURIComponent(BRAND.whatsappDefaultMessage)}`;

  return (
    <>
      {/* Desktop / Tablet Floating WhatsApp Button (Bottom Right, Safe-Area Aware) */}
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Trueforce Manpower Solutions on WhatsApp"
        className="no-print hidden md:inline-flex fixed bottom-[max(1.5rem,env(safe-area-inset-bottom,0px))] right-[max(1.5rem,env(safe-area-inset-right,0px))] z-40 items-center gap-2.5 h-14 px-5 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-navy-deep font-semibold text-sm wa-pulse transition-transform duration-200 hover:scale-105 focus:outline-none focus-visible:ring-4 focus-visible:ring-gold"
      >
        <MessageCircle className="w-5 h-5 fill-current shrink-0" aria-hidden="true" />
        <span>WhatsApp Us</span>
      </a>

      {/* Mobile Sticky Bottom Bar ("Call Now" + "WhatsApp", Safe-Area Aware for iOS/Android) */}
      <div
        className="no-print md:hidden fixed bottom-0 inset-x-0 z-40 bg-navy/95 backdrop-blur-md border-t border-gold/25 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom,0px))] pl-[max(0.75rem,env(safe-area-inset-left,0px))] pr-[max(0.75rem,env(safe-area-inset-right,0px))] shadow-[0_-8px_24px_rgba(7,18,43,0.35)]"
        role="region"
        aria-label="Quick contact actions"
      >
        <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
          <a
            href={`tel:${BRAND.phoneRaw}`}
            className="min-h-[46px] rounded-full btn-gold flex items-center justify-center gap-2 text-sm font-semibold px-3"
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="truncate">Call Now</span>
          </a>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[46px] rounded-full bg-[#25D366] active:bg-[#20BD5A] text-navy-deep flex items-center justify-center gap-2 text-sm font-semibold shadow-md px-3"
          >
            <MessageCircle className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
            <span className="truncate">WhatsApp</span>
          </a>
        </div>
      </div>
    </>
  );
}
