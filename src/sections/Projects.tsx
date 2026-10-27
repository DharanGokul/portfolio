import { PROJECTS, type Project } from '../data/content';
import { TONES } from '../data/tones';
import ProjectImage from '../components/ProjectImage';

export default function Projects({ onOpen }: { onOpen: (p: Project) => void }) {
  return (
    <section id="projects" className="py-14 sm:py-20 lg:py-24 px-4 sm:px-8 max-w-7xl mx-auto relative z-10 pointer-events-none">
      <div className="mb-8 sm:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6 pointer-events-auto" data-cine>
        <div>
          <div className="font-mono text-xs text-blue-700 uppercase tracking-widest font-bold mb-2 text-balance">
            [ 03 // VISUAL PROOF OF WORK · CLICK ANY PROJECT FOR THE FULL STORY ]
          </div>
          <h2 className="text-[28px] leading-tight sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight">
            {PROJECTS.length} Products I Designed &amp; Built
          </h2>
        </div>
        <div className="font-mono text-xs text-slate-700 bg-white px-4 py-2.5 rounded-full border border-slate-200 shadow-sm font-bold self-start md:self-auto">
          ✓ 15+ Products Shipped End-to-End
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7 pointer-events-auto">
        {PROJECTS.map((p, i) => (
          <article
            key={p.id}
            role="button"
            tabIndex={0}
            onClick={() => onOpen(p)}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onOpen(p))}
            className="cursor-pointer glass-card overflow-hidden flex flex-col justify-between group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            data-cine
            data-cine-lag={i % 3}
          >
            <div>
              <div className="relative h-48 overflow-hidden bg-slate-900 border-b border-slate-200">
                <ProjectImage src={p.image} alt={p.title} className="group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-950/85 backdrop-blur-md text-white font-mono text-[10px] font-bold">
                  {p.cardTag}
                </div>
                <div className={`absolute bottom-3 right-3 px-2.5 py-1 rounded-full text-white font-mono text-[10px] font-bold shadow ${TONES[p.tone].solid}`}>
                  {p.cardBadge}
                </div>
              </div>
              <div className="p-6 space-y-2.5">
                <h3 className="text-2xl font-black text-slate-950 group-hover:text-blue-600 transition-colors">{p.title}</h3>
                <p className={`text-xs font-mono font-bold ${TONES[p.tone].label}`}>{p.subtitle}</p>
                <p className="text-sm text-slate-600 leading-relaxed font-sans-clean">
                  <strong>What I Did:</strong> {p.summary}
                </p>
              </div>
            </div>
            <div className="px-6 pb-6 pt-3 border-t border-slate-200/80 space-y-3">
              <div className="flex flex-wrap gap-1.5 font-mono text-[10px]">
                {p.chips.map((c) => (
                  <span key={c.label} className={`px-2.5 py-1 rounded-md border font-bold ${TONES[c.tone].chip}`}>
                    ✓ {c.label}
                  </span>
                ))}
              </div>
              <div className="flex items-center justify-between text-xs font-bold text-blue-700">
                <span>Inspect What I Did</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
