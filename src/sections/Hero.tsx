import { HERO, LOOKS, MARQUEE, PROFILE } from '../data/content';
import { TONES } from '../data/tones';
import Photo from '../components/Photo';
import Rich from '../components/Rich';

type Props = {
  photo: string;
  look: string;
  crop: 'headshot' | 'waist';
  onLook: (look: string) => void;
  onCrop: (crop: 'headshot' | 'waist') => void;
  onSwapPhoto: () => void;
  onCopyEmail: () => void;
};

export default function Hero({ photo, look, crop, onLook, onCrop, onSwapPhoto, onCopyEmail }: Props) {
  return (
    <>
      <section
        id="hero"
        className="xl:min-h-screen flex items-center px-4 sm:px-8 pt-24 sm:pt-28 pb-12 sm:pb-16 max-w-7xl mx-auto relative z-10 pointer-events-none"
      >
        <div className="w-full grid grid-cols-1 xl:grid-cols-12 gap-12 items-center">
          <div className="xl:col-span-7 space-y-6 pointer-events-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-blue-200 text-blue-800 font-mono text-[11px] sm:text-xs font-bold shadow-sm">
              <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0" />
              <span>
                {HERO.eyebrow}
                <span className="hidden sm:inline"> {HERO.eyebrowTail}</span>
              </span>
            </div>

            {/* Frosted panel keeps the copy legible over the spheres when the layout is stacked */}
            <div className="space-y-6 max-xl:rounded-3xl max-xl:bg-white/75 max-xl:backdrop-blur-md max-xl:border max-xl:border-white/80 max-xl:shadow-sm max-xl:p-5 sm:max-xl:p-8">
              <h1 className="text-[34px] sm:text-6xl xl:text-[64px] font-black tracking-tight text-slate-950 leading-[1.05] sm:leading-[1.02]">
                I'm a <span className="text-blue-600">UI/UX &amp; Product Designer</span> who codes his own{' '}
                <span className="underline decoration-blue-600 decoration-4 underline-offset-8">Front-End.</span>
              </h1>

              <p className="text-slate-700 text-base sm:text-lg leading-relaxed font-sans-clean">
                <Rich text={HERO.intro} />
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-1">
              {HERO.pillars.map((p) => (
                <div key={p.tag} className="p-4 rounded-2xl bg-white/95 border border-slate-200/90 shadow-sm">
                  <div className={`font-mono text-[10px] font-bold uppercase ${TONES[p.tone].label}`}>{p.tag}</div>
                  <div className="font-black text-base text-slate-950 mt-1">{p.title}</div>
                  <p className="text-xs text-slate-600 mt-1 font-sans-clean">{p.body}</p>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3">
              <a
                href="#what-i-did"
                className="px-7 py-4 rounded-full bg-slate-950 text-white font-bold text-xs uppercase tracking-wider hover:bg-blue-600 transition-all shadow-xl flex items-center justify-center gap-2"
              >
                <span>See What I Did &amp; Built</span>
                <span>↓</span>
              </a>
              <button
                type="button"
                onClick={onCopyEmail}
                title="Copy email"
                className="px-5 py-4 rounded-full bg-white hover:bg-blue-50 border border-slate-300 text-slate-900 font-mono text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-2 max-w-full"
              >
                <span className="truncate">✉ {PROFILE.email}</span>
              </button>
              <a
                href={PROFILE.phoneHref}
                className="px-4 py-4 rounded-full bg-white hover:bg-blue-50 border border-slate-300 text-slate-900 font-mono text-xs font-bold transition-all shadow-sm text-center"
              >
                ☎ {PROFILE.phone}
              </a>
            </div>
          </div>

          <div className="xl:col-span-5 pointer-events-auto">
            <div className="relative mx-auto max-w-md">
              <div className="grid grid-cols-2 gap-2 mb-3 sm:mb-0 sm:block">
                <div className="relative sm:absolute sm:-top-4 sm:-left-4 z-20 px-3 sm:px-4 py-2.5 rounded-2xl bg-slate-950 text-white shadow-xl border border-slate-800 sm:animate-float">
                  <div className="font-mono text-[10px] text-sky-400 font-bold uppercase">{HERO.badgeTop.label}</div>
                  <div className="font-black text-xs mt-0.5">{HERO.badgeTop.value}</div>
                </div>
                <div
                  className="relative sm:absolute sm:top-24 sm:-right-5 z-20 px-3 sm:px-4 py-2.5 rounded-2xl bg-blue-600 text-white shadow-xl border border-blue-400 sm:animate-float"
                  style={{ animationDelay: '1.5s' }}
                >
                  <div className="font-mono text-[10px] text-blue-100 font-bold uppercase">{HERO.badgeBottom.label}</div>
                  <div className="font-black text-xs mt-0.5">{HERO.badgeBottom.value}</div>
                </div>
              </div>

              <div className="glass-card p-4 sm:p-5 overflow-hidden">
                <div data-look={look} data-crop={crop} className="portrait-stage rounded-2xl border border-slate-200/90 aspect-[4/4.5]">
                  <div
                    className="absolute inset-0 pointer-events-none opacity-45"
                    style={{ backgroundImage: 'radial-gradient(#2563EB 1px, transparent 1px)', backgroundSize: '20px 20px' }}
                  />
                  <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full bg-blue-500/20 blur-3xl pointer-events-none" />

                  <Photo
                    src={photo}
                    alt={`${PROFILE.name} — UI/UX & Product Designer`}
                    className="hero-img relative z-10"
                    monogramClass="text-7xl -translate-y-8"
                  />

                  <div className="absolute top-3 right-3 z-20 flex items-center gap-1 bg-slate-950/80 backdrop-blur-md p-1 rounded-full border border-white/15 text-white font-mono text-[10px]">
                    {(['headshot', 'waist'] as const).map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => onCrop(c)}
                        className={`px-2.5 py-1 rounded-full font-bold transition-all ${crop === c ? 'bg-blue-600 text-white' : 'text-slate-300 hover:text-white'}`}
                      >
                        {c === 'headshot' ? 'Close-Up' : 'Half-Body'}
                      </button>
                    ))}
                  </div>

                  <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-slate-950/95 via-slate-950/60 to-transparent p-5 text-white flex items-end justify-between gap-3">
                    <div>
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 font-mono text-[10px] font-bold">
                        ● COIMBATORE, INDIA
                      </span>
                      <h2 className="text-xl font-black mt-1.5">{PROFILE.name}</h2>
                      <p className="text-xs text-slate-300 font-sans-clean">{HERO.caption}</p>
                    </div>
                    <button
                      type="button"
                      onClick={onSwapPhoto}
                      title="Upload a custom photo"
                      className="px-3 py-2 rounded-xl bg-white/15 hover:bg-white hover:text-slate-950 backdrop-blur-md border border-white/25 font-mono text-[10px] font-bold transition-all shrink-0"
                    >
                      📷 Swap
                    </button>
                  </div>
                </div>

                <div className="mt-3.5 pt-3 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-bold text-slate-500 uppercase tracking-wider">STUDIO LOOK</span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {LOOKS.map((l) => (
                      <button
                        key={l.id}
                        type="button"
                        onClick={() => onLook(l.id)}
                        className={`px-2.5 py-1 rounded-lg font-mono text-[10px] font-bold transition-all ${
                          look === l.id ? 'bg-blue-600 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                        }`}
                      >
                        {l.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-3 divide-x divide-slate-200 pt-3.5 mt-3.5 border-t border-slate-200/80 text-center font-sans-clean">
                  {HERO.stats.map((s) => (
                    <div key={s.label}>
                      <div className={`font-display font-black text-lg sm:text-xl ${s.className}`}>{s.value}</div>
                      <div className="text-[10px] sm:text-[11px] text-slate-600 font-medium leading-tight">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="py-4 bg-white/90 backdrop-blur-md border-y border-slate-200/90 overflow-hidden relative z-10">
        <div className="animate-marquee items-center gap-8 font-mono text-xs font-bold text-slate-800">
          {[...MARQUEE, ...MARQUEE].map((item, i) => (
            <span key={i} className="flex items-center gap-8">
              <span>{item}</span>
              <span className="text-blue-600">●</span>
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
