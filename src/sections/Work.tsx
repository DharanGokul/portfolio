import { PROJECTS, type Project } from '../data/content';
import PhoneCard from '../components/PhoneCard';
import ProjectImage from '../components/ProjectImage';

export default function Work({ onOpen }: { onOpen: (p: Project) => void }) {
  return (
    <section id="work" className="bg-paper py-24 sm:py-32 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 sm:mb-16 grid grid-cols-1 md:grid-cols-12 gap-6 items-end" data-cine>
          <p className="label md:col-span-3 text-mute">(02) Selected work</p>
          <h2 className="heading text-5xl sm:text-7xl md:col-span-6">My Design</h2>
          <p className="md:col-span-3 text-[15px] text-mute leading-snug">Seven of the 15+ products I’ve shipped end to end. Open any card for the full story.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
          {PROJECTS.map((p, i) => (
            <div key={p.id} data-cine data-cine-lag={i % 3}>
              <button
                type="button"
                onClick={() => onOpen(p)}
                className="group block w-full text-left rounded-[2.75rem] focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-4 focus-visible:ring-offset-paper"
                aria-label={`Open case study: ${p.title}`}
              >
                <PhoneCard tab={`${p.num} / ${String(PROJECTS.length).padStart(2, '0')}`} innerClassName="h-[470px] sm:h-[540px] flex flex-col">
                  <div className="px-7 pt-20 pr-24">
                    <p className="label !text-[10.5px] text-white/50">{p.category}</p>
                    <h3 className="heading text-[2rem] sm:text-[2.3rem] mt-3">{p.title}</h3>
                  </div>

                  <div className="relative mx-7 mt-6 flex-1 min-h-0 rounded-2xl overflow-hidden border border-white/10 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)] bg-[#111]">
                    <ProjectImage src={p.image} alt={p.title} className="mono-img group-hover:scale-[1.04] transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <p className="absolute left-4 right-4 bottom-4 text-[13px] leading-snug text-white/85">{p.subtitle}</p>
                  </div>

                  <div className="px-7 py-6 flex items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {p.chips.map((c) => (
                        <span key={c} className="label !text-[10px] px-2.5 py-1 rounded-full border border-white/20 text-white/80">
                          {c}
                        </span>
                      ))}
                    </div>
                    <span className="shrink-0 w-10 h-10 rounded-full bg-white text-ink grid place-items-center transition-transform group-hover:translate-x-1" aria-hidden="true">
                      →
                    </span>
                  </div>
                </PhoneCard>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
