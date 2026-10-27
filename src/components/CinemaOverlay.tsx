import { NAV_ITEMS, TRACKED_SECTIONS } from '../data/content';

const LABELS: Record<string, string> = {
  ...Object.fromEntries(NAV_ITEMS.map((n) => [n.id, n.label.replace(/^\d+\.\s*/, '')])),
  contact: 'Contact',
};

// Letterbox bars, vignette and the scene HUD. Their motion is driven by useCinematicScroll.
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

      <div className="hidden lg:flex fixed left-8 bottom-6 z-30 items-center gap-3 px-3.5 py-2 rounded-full bg-white/85 backdrop-blur-xl border border-slate-200/90 shadow-lg font-mono text-[10px] font-bold text-slate-700 pointer-events-none">
        <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
        <span className="tracking-[0.2em]">
          SC {pad(index + 1)} / {pad(TRACKED_SECTIONS.length)}
        </span>
        <span className="text-slate-400">·</span>
        <span key={activeSection} className="scene-label uppercase tracking-wider text-blue-700">
          {LABELS[activeSection] ?? ''}
        </span>
        <span className="relative w-20 h-[3px] rounded-full bg-slate-200 overflow-hidden">
          <span id="cine-progress" className="absolute inset-0 bg-blue-600 origin-left" style={{ transform: 'scaleX(0)' }} />
        </span>
      </div>
    </div>
  );
}
