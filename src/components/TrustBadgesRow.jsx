import { CheckCircle2 } from 'lucide-react';
import { TRUST_BADGES } from '../data/siteData';

export function TrustBadgesRow({ variant = 'dark', className = '' }) {
  const isDark = variant === 'dark';

  return (
    <div
      className={`flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-[13px] font-medium ${
        isDark ? 'text-white/85' : 'text-ink/80'
      } ${className}`}
    >
      {TRUST_BADGES.map((badge) => (
        <span key={badge} className="inline-flex items-center gap-1.5">
          <CheckCircle2
            className={`w-4 h-4 shrink-0 ${isDark ? 'text-gold' : 'text-royal'}`}
            aria-hidden="true"
          />
          <span>{badge}</span>
        </span>
      ))}
    </div>
  );
}
