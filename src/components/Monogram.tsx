import { PROFILE } from '../data/content';

// "DG" monogram used everywhere a profile image would go.
export default function Monogram({ className = '', textClass = 'text-sm' }: { className?: string; textClass?: string }) {
  return (
    <div
      role="img"
      aria-label={PROFILE.name}
      className={`monogram flex items-center justify-center shrink-0 font-display font-black text-blue-700 ${className}`}
    >
      <span className={textClass}>DG</span>
    </div>
  );
}
