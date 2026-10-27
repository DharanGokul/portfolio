import { useState } from 'react';
import { STORE } from '../data/content';
import { DARK_TONES, TONES } from '../data/tones';
import Rich from '../components/Rich';

export default function Services({ onBook }: { onBook: (prefill: string) => void }) {
  const [tabId, setTabId] = useState(STORE.tabs[0].id);
  const tab = STORE.tabs.find((t) => t.id === tabId)!;

  return (
    <section id="services-store" className="py-24 px-4 sm:px-8 max-w-7xl mx-auto relative z-10 pointer-events-none">
      <div className="glass-card p-6 sm:p-12 space-y-10 reveal-item pointer-events-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-slate-200 pb-6">
          <div className="space-y-2 max-w-2xl">
            <span className="font-mono text-xs text-blue-700 font-bold uppercase tracking-widest block">{STORE.eyebrow}</span>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight">
              {STORE.title} <span className="text-blue-600">{STORE.accent}</span>
            </h2>
          </div>

          <div role="tablist" className="inline-flex flex-wrap p-1.5 rounded-2xl bg-slate-100 border border-slate-200 self-start">
            {STORE.tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={t.id === tabId}
                onClick={() => setTabId(t.id)}
                className={`px-4 py-2 rounded-xl font-mono text-xs font-bold transition-all ${
                  t.id === tabId ? 'bg-blue-600 text-white shadow' : 'text-slate-700 hover:text-blue-600'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div role="tabpanel" className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tab.items.map((item) => {
            const pill = item.dark ? DARK_TONES[item.badgeTone]?.pill : TONES[item.badgeTone].pill;
            return (
              <div
                key={item.title}
                className={`p-6 rounded-2xl flex flex-col justify-between space-y-5 transition-all ${
                  item.dark ? 'bg-slate-950 text-white shadow-xl' : 'bg-white border border-slate-200 shadow-sm hover:border-blue-600'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 font-mono text-xs">
                    <span className={`px-3 py-1 rounded-full font-bold ${pill}`}>{item.badge}</span>
                    <span className={`font-black text-right ${item.priceClass ?? (item.dark ? 'text-sky-400' : 'text-slate-900')}`}>{item.price}</span>
                  </div>
                  <h3 className={`text-xl font-black ${item.dark ? '' : 'text-slate-950'}`}>{item.title}</h3>
                  <p className={`text-xs sm:text-sm font-sans-clean leading-relaxed ${item.dark ? 'text-slate-300' : 'text-slate-600'}`}>
                    <Rich text={item.body} />
                  </p>
                </div>
                <a
                  href="#contact"
                  onClick={() => onBook(item.prefill)}
                  className={`w-full py-3 rounded-xl text-white font-mono text-xs font-bold text-center transition-colors block ${
                    item.dark ? 'bg-blue-600 hover:bg-emerald-500 hover:text-slate-950' : 'bg-slate-950 hover:bg-blue-600'
                  }`}
                >
                  {item.cta}
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
