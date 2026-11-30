import { NAV_ITEMS, TRACKED_SECTIONS } from '../data/content';

const LABELS: Record<string, string> = {
  hero: 'Intro',
  ...Object.fromEntries(NAV_ITEMS.map((n) => [n.id, n.label])),
  contact: 'Contact',
};

// Letterbox bars, vignette and the scene counter. Their motion is driven by useCinematicScroll.
export default function CinemaOverlay({ activeSection }: { activeSection: string }) {
  const index = Math.max(0, TRACKED_SECTIONS.indexOf(activeSection));
  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div className="cine-overlay" aria-hidden="true">
      <div id="cine-vignette" className="cine-vignette" />
      <div id="cine-bars" className="cine-bars">
        <div className="cine-bar cine-bar-top" />
        <div className="cine-bar cine-bar-bottom" />
      </div>

      {/* Scene counter: a slim vertical rail that lives in the left page gutter, so it never covers content */}
      <div className="hidden lg:flex fixed left-[3px] bottom-6 z-30 origin-top-left rotate-[-90deg] translate-y-full items-center gap-3 px-3 h-[26px] rounded-full bg-[#0A0A0A] text-white label !text-[10px] pointer-events-none whitespace-nowrap">
        <span>
          {pad(index + 1)} / {pad(TRACKED_SECTIONS.length)}
        </span>
        <span key={activeSection} className="scene-label opacity-70">
          {LABELS[activeSection] ?? ''}
        </span>
        <span className="relative w-16 h-px bg-white/25 overflow-hidden">
          <span id="cine-progress" className="absolute inset-0 bg-white origin-left" style={{ transform: 'scaleX(0)' }} />
        </span>
      </div>
    </div>
  );
}
