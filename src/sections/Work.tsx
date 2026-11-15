import { PROJECTS, type Project } from '../data/content';
import PhoneCard from '../components/PhoneCard';
import ProjectVisual from '../components/ProjectVisual';
import SplitWords from '../components/SplitWords';

export default function Work({ onOpen }: { onOpen: (p: Project) => void }) {
  return (
    <section id="work" className="bg-[#F4F4F2] py-24 sm:py-32 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 sm:mb-16 grid grid-cols-1 md:grid-cols-12 gap-6 items-end" data-cine>
          <p data-reveal className="label md:col-span-3 text-[#6B6B6B]">(02) Selected work</p>
          <SplitWords text="My Design" className="heading text-5xl sm:text-7xl md:col-span-6" />
          <p className="md:col-span-3 text-[15px] text-[#6B6B6B] leading-snug">Eight of the 15+ products I’ve shipped end to end — across accounting, fintech, mortgage lending, oil & gas and aviation. Open any card for the full story.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
          {PROJECTS.map((p, i) => (
            <div key={p.id} data-cine data-cine-lag={i % 3}>
              <button
                type="button"
                onClick={() => onOpen(p)}
                className="group block w-full text-left rounded-[2.75rem] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F4F4F2]"
                aria-label={`Open case study: ${p.title}`}
              >
                <PhoneCard
                  tab={`${p.num} / ${String(PROJECTS.length).padStart(2, '0')}`}
                  className="transition-transform duration-500 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.02]"
                  innerClassName="h-[470px] sm:h-[540px] flex flex-col"
                >
                  <div className="px-7 pt-20">
                    <p className="label !text-[10.5px] text-white/65 flex items-center gap-2">
                      {p.category}
                      {p.links && (
                        <span className="inline-flex items-center gap-1 text-white/90">
                          <span className="w-1.5 h-1.5 rounded-full bg-white" aria-hidden="true" />
                          Live
                        </span>
                      )}
                    </p>
                    <h3 className={`heading mt-3 ${p.title.length > 20 ? 'text-[1.45rem] sm:text-[1.6rem]' : 'text-[1.85rem] sm:text-[2.1rem]'}`}>{p.title}</h3>
                  </div>

                  <div className="relative mx-7 mt-6 flex-1 min-h-0 rounded-2xl overflow-hidden border border-white/10 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)] bg-[#111]">
                    <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.03]">
                      <ProjectVisual id={p.id} title={p.title} image={p.image} />
                    </div>
                  </div>
                  <p className="px-7 pt-4 text-[13.5px] leading-snug text-white/85">{p.subtitle}</p>

                  <div className="px-7 pt-4 pb-6 flex items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {p.chips.map((c) => (
                        <span key={c} className="label !text-[10px] px-2.5 py-1 rounded-full border border-white/25 text-white/90">
                          {c}
                        </span>
                      ))}
                    </div>
                    <span className="shrink-0 w-10 h-10 rounded-full bg-white text-[#0A0A0A] grid place-items-center transition-transform group-hover:translate-x-1" aria-hidden="true">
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
