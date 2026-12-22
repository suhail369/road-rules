/** Neutral outline used when a picture can't be verified yet. The card shows the "Being checked" words. */
export function PendingIllustration() {
  return (
    <g fill="none" stroke="#8a858d" strokeWidth="3" strokeDasharray="8 7" strokeLinecap="round">
      <rect x="60" y="30" width="120" height="120" rx="14" /><path d="M104 74c0-22 32-22 32 0 0 14-16 14-16 28M120 118v.1" strokeDasharray="none" strokeWidth="5" />
    </g>
  );
}
