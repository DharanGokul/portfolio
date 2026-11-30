import { useState } from 'react';
import { AI_LAB, IMPACT, sectionNo } from '../data/content';
import Rich from '../components/Rich';
import CountUp from '../components/CountUp';
import SplitWords from '../components/SplitWords';

export default function Impact() {
  const [view, setView] = useState<'before' | 'after'>('after');

  return (
    <section id="impact" className="bg-[#F4F4F2] py-24 sm:py-32 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 sm:mb-16 grid grid-cols-1 md:grid-cols-12 gap-6 items-end" data-cine>
          <p data-reveal className="label md:col-span-3 text-[#6B6B6B]">{sectionNo('impact')} Impact</p>
          <SplitWords text="Numbers, not mockups." className="heading text-5xl sm:text-7xl md:col-span-9" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-dashed border-[#D9D9D6]" data-cine>
          {IMPACT.map((m) => (
            <div key={m.label} className="group border-r border-b border-dashed border-[#D9D9D6] p-6 sm:p-8 min-h-[220px] flex flex-col justify-between gap-8 transition-colors hover:bg-white">
              <p className="label text-[#6B6B6B]">{m.label}</p>
              <div>
                <p className="heading text-7xl sm:text-8xl tabular-nums origin-left transition-transform duration-500 group-hover:scale-[1.06]">
                  <CountUp value={m.metric} />
                </p>
                <p className="mt-3 text-[14px] leading-snug text-[#0A0A0A]/70 max-w-xs">{m.body}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Case in focus: Integra Balance AI */}
        <div className="mt-24 sm:mt-32 rounded-[2.4rem] bg-[#0A0A0A] text-white p-6 sm:p-12" data-cine>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <p className="label text-white/50">{AI_LAB.label} · Integra Balance AI</p>
              <SplitWords as="h3" text={AI_LAB.title} className="heading text-4xl sm:text-6xl mt-4" />
              <p className="mt-5 text-[15px] text-white/70 leading-relaxed">
                <Rich text={AI_LAB.intro} />
              </p>
            </div>
            <div className="inline-flex self-start lg:self-auto rounded-full bg-white/10 p-1" role="group" aria-label="Show before or after">
              {(['before', 'after'] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  aria-pressed={view === v}
                  onClick={() => setView(v)}
                  className={`pill !py-2.5 !px-6 !text-[11px] ${view === v ? 'pill-light' : 'text-white/60 hover:text-white'}`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 border-t border-dashed border-white/20">
            {AI_LAB.items.map((item, i) => (
              <div key={item.tag} className={`pt-6 pb-2 md:pr-8 ${i > 0 ? 'md:pl-8 md:border-l border-dashed border-white/20' : ''} ${i > 0 ? 'mt-6 md:mt-0' : ''}`}>
                <p className="label text-white/45">
                  {String(i + 1).padStart(2, '0')} · {item.tag}
                </p>
                <h4 className="text-xl font-semibold mt-3 tracking-tight">{item.title}</h4>
                <p className={`mt-3 text-[14.5px] leading-relaxed ${view === 'before' ? 'text-white/55' : 'text-white/80'}`}>
                  {view === 'before' ? item.problem : <Rich text={item.solution} />}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
