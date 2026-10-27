import { useState } from 'react';
import { AI_LAB } from '../data/content';
import Rich from '../components/Rich';

export default function AiLab() {
  const [view, setView] = useState<'before' | 'after'>('after');

  return (
    <section id="ai-lab" className="py-24 px-4 sm:px-8 max-w-7xl mx-auto relative z-10 pointer-events-none">
      <div className="glass-card p-6 sm:p-12 space-y-8 reveal-item pointer-events-auto">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-slate-200/80 pb-6">
          <div>
            <span className="font-mono text-xs text-blue-600 font-bold uppercase tracking-widest block mb-2">{AI_LAB.eyebrow}</span>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight">{AI_LAB.title}</h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-2xl font-sans-clean">
              <Rich text={AI_LAB.intro} />
            </p>
          </div>

          <div className="inline-flex flex-wrap p-1.5 rounded-3xl sm:rounded-full bg-slate-900 text-white shrink-0 self-start">
            <button
              type="button"
              onClick={() => setView('before')}
              aria-pressed={view === 'before'}
              className={`px-4 py-2 rounded-full font-mono text-xs font-bold transition-all ${
                view === 'before' ? 'bg-rose-500 text-white shadow' : 'text-slate-300 hover:text-white'
              }`}
            >
              ✗ Before (User Friction)
            </button>
            <button
              type="button"
              onClick={() => setView('after')}
              aria-pressed={view === 'after'}
              className={`px-4 py-2 rounded-full font-mono text-xs font-bold transition-all ${
                view === 'after' ? 'bg-emerald-500 text-slate-950 shadow' : 'text-slate-300 hover:text-white'
              }`}
            >
              ✓ After (My UX + Code Fix)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {AI_LAB.items.map((item) => (
            <div key={item.tag} className="p-6 rounded-2xl bg-white/95 border border-slate-200/90 space-y-3 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] text-blue-600 font-bold uppercase">{item.tag}</span>
                <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0" />
              </div>
              <h3 className="font-black text-lg text-slate-900">{item.title}</h3>
              {view === 'before' ? (
                <p className="text-xs sm:text-sm text-rose-700 bg-rose-50 p-3 rounded-xl border border-rose-200 font-sans-clean">
                  <strong>Friction:</strong> {item.problem}
                </p>
              ) : (
                <p className="text-xs sm:text-sm text-slate-600 font-sans-clean">
                  <strong>Solution:</strong> <Rich text={item.solution} />
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
