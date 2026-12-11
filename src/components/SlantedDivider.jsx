/**
 * Clean straight architectural horizontal section divider for crisp dark-to-light transitions.
 */
export function SlantedDivider({ className = '' }) {
  return (
    <div
      className={`h-[2px] w-full bg-gradient-to-r from-transparent via-gold/70 to-transparent pointer-events-none select-none ${className}`}
      aria-hidden="true"
    />
  );
}
