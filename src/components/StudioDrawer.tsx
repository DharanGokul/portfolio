import { PALETTES } from '../data/content';

type Props = {
  open: boolean;
  onClose: () => void;
  ballColor: string;
  onSelectColor: (color: string) => void;
  onUploadPhoto: () => void;
  onResetPhoto: () => void;
};

export default function StudioDrawer({ open, onClose, ballColor, onSelectColor, onUploadPhoto, onResetPhoto }: Props) {
  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-slate-950/35 backdrop-blur-sm z-50 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      />
      <aside
        aria-hidden={!open}
        className={`fixed top-0 right-0 bottom-0 w-full sm:w-[410px] bg-white/95 backdrop-blur-2xl border-l border-slate-200 z-50 p-7 flex flex-col justify-between transition-transform duration-500 ease-out overflow-y-auto ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
              <span className="font-display font-black text-xs uppercase tracking-[0.2em] text-slate-900">Color &amp; Photo Studio</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close studio"
              className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 font-bold text-sm"
            >
              ✕
            </button>
          </div>

          <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200/80 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-widest text-blue-700 font-bold">Your Studio Portrait Look</span>
              <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 font-mono text-[9px] font-bold">AUTO-CROPPED</span>
            </div>
            <p className="text-xs text-slate-600 font-sans-clean leading-relaxed">
              Your studio portrait is automatically framed and colour-graded to match the 3D scene. Uploaded photos are saved in this browser only.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={onUploadPhoto}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-slate-900 text-white font-mono text-xs font-bold transition-all"
              >
                Upload Another Photo ↑
              </button>
              <button
                type="button"
                onClick={onResetPhoto}
                className="px-3 py-2 rounded-xl bg-white border border-slate-200 hover:border-slate-400 text-slate-600 font-mono text-[11px] font-semibold transition-all"
              >
                Reset Default
              </button>
            </div>
          </div>

          <div className="space-y-3">
            <div className="font-mono text-[10px] uppercase tracking-widest text-slate-500 font-bold">Color-Accurate 3D Sphere Shaders</div>
            {PALETTES.map((p) => {
              const active = p.color === ballColor;
              return (
                <button
                  key={p.color}
                  type="button"
                  onClick={() => onSelectColor(p.color)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between ${
                    active ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 bg-white hover:border-blue-600 text-slate-900'
                  }`}
                >
                  <div>
                    <div className="font-bold text-xs">{p.name}</div>
                    <div className="text-[11px] opacity-75 mt-0.5">{p.desc}</div>
                  </div>
                  <span className={`w-4 h-4 rounded-full ring-2 ${active ? 'ring-white' : 'ring-slate-200'}`} style={{ backgroundColor: p.color }} />
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-4 border-t border-slate-200 space-y-2 font-mono text-[10px] text-slate-400">
          <div className="flex justify-between">
            <span>COLOR PROFILE</span>
            <span className="text-slate-700 font-bold">sRGB · WCAG AA CONTRAST</span>
          </div>
          <div className="flex justify-between">
            <span>3D ENGINE</span>
            <span className="text-slate-700 font-bold">THREE.JS · REACT</span>
          </div>
        </div>
      </aside>
    </>
  );
}
