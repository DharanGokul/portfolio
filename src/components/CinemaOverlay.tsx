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

      <div className="hidden lg:flex fixed left-8 bottom-6 z-30 items-center gap-3 px-4 py-2.5 rounded-full bg-[#0A0A0A] text-white label !text-[10.5px] pointer-events-none">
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
