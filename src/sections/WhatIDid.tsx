import { PROFILE, WHAT_I_DID } from '../data/content';
import { DARK_TONES, TONES } from '../data/tones';
import Photo from '../components/Photo';
import Rich from '../components/Rich';

export default function WhatIDid({ photo }: { photo: string }) {
  return (
    <section id="what-i-did" className="py-24 px-4 sm:px-8 max-w-7xl mx-auto relative z-10 pointer-events-none">
      <div className="glass-card p-6 sm:p-12 pointer-events-auto reveal-item space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-slate-200 pb-8">
          <div className="space-y-2 max-w-2xl">
            <span className="font-mono text-xs font-bold text-blue-700 uppercase tracking-widest block">{WHAT_I_DID.eyebrow}</span>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight leading-tight">
              {WHAT_I_DID.title} <span className="text-blue-600">{WHAT_I_DID.accent}</span>
            </h2>
          </div>

          <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 shrink-0">
            <div className="avatar-crop w-14 h-14 rounded-xl ring-2 ring-blue-600 shrink-0">
              <Photo src={photo} alt={PROFILE.name} monogramClass="text-base" />
            </div>
            <div className="text-xs font-sans-clean">
              <div className="font-black text-slate-950">{WHAT_I_DID.guarantee.title}</div>
              <div className="text-slate-600">{WHAT_I_DID.guarantee.body}</div>
              <div className="font-mono text-[10px] text-emerald-700 font-bold mt-0.5">{WHAT_I_DID.guarantee.proof}</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHAT_I_DID.items.map((item) => {
            const dark = 'dark' in item && item.dark;
            const tone = dark ? DARK_TONES[item.tone]! : TONES[item.tone];
            return (
              <div
                key={item.tag}
                className={`p-6 rounded-2xl space-y-3 ${
                  dark ? 'bg-slate-950 text-white shadow-xl' : 'bg-white border border-slate-200/90 shadow-sm hover:border-blue-600 transition-colors'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`px-3 py-1 rounded-full font-mono text-xs font-bold ${tone.pill}`}>{item.tag}</span>
                  <span className={`font-display font-black text-xl sm:text-2xl text-right ${tone.text}`}>{item.metric}</span>
                </div>
                <h3 className={`text-lg font-black ${dark ? '' : 'text-slate-950'}`}>{item.title}</h3>
                <p className={`text-xs sm:text-sm leading-relaxed font-sans-clean ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
                  <Rich text={item.body} />
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
