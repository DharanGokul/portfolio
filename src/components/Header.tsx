import { useState } from 'react';
import { NAV_ITEMS, PROFILE } from '../data/content';
import Monogram from './Monogram';

type Props = { activeSection: string; onOpenStudio: () => void; onRequestResume: () => void };

export default function Header({ activeSection, onOpenStudio, onRequestResume }: Props) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const close = () => setMobileOpen(false);

  return (
    <header className="fixed top-4 left-0 right-0 z-40 px-4 sm:px-8 pointer-events-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
        <a
          href="#hero"
          className="pointer-events-auto flex items-center gap-3 bg-white/95 backdrop-blur-xl border border-slate-200/90 shadow-lg px-3.5 py-2 rounded-full min-w-0"
        >
          <Monogram className="w-9 h-9 rounded-full ring-2 ring-blue-600" textClass="text-xs" />
          <div className="pr-2 min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-black text-xs leading-none text-slate-950 whitespace-nowrap">{PROFILE.name}</span>
              <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-300 font-mono text-[9px] font-bold text-emerald-800">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-ping" />
                AVAILABLE NOW
              </span>
            </div>
            <div className="hidden sm:block font-mono text-[10px] text-slate-600 mt-0.5 truncate">{PROFILE.shortLocation} · UI/UX + Front-End Dev</div>
          </div>
        </a>

        <nav className="hidden xl:flex pointer-events-auto items-center gap-1 p-1.5 rounded-full bg-white/95 backdrop-blur-xl border border-slate-200/90 shadow-lg text-xs font-bold text-slate-700">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-pill-link whitespace-nowrap px-3.5 py-2 rounded-full hover:bg-blue-50 hover:text-blue-700 ${activeSection === item.id ? 'active' : ''}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="pointer-events-auto flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenStudio}
            title="Change 3D theme colours"
            className="px-3.5 py-2 rounded-full bg-white/95 backdrop-blur-xl border border-slate-200 text-slate-800 hover:border-blue-600 shadow-sm flex items-center gap-1.5 font-mono text-[11px] font-bold transition-all"
          >
            <svg className="w-3.5 h-3.5 text-blue-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 21v-7m0-4V3m8 18v-9m0-4V3m8 18v-5m0-4V3M1 14h6m2-6h6m2 8h6" />
            </svg>
            <span className="hidden sm:inline">Theme</span>
          </button>
          <button
            type="button"
            onClick={onRequestResume}
            className="hidden sm:inline-flex px-4 py-2 rounded-full bg-white/95 backdrop-blur-xl border border-slate-200 text-slate-900 font-mono text-xs font-bold hover:border-blue-600 shadow-sm transition-all"
          >
            CV ↓
          </button>
          <a
            href="#contact"
            className="hidden sm:flex px-5 py-2 rounded-full bg-blue-600 text-white font-bold text-xs hover:bg-slate-950 transition-colors shadow-md shadow-blue-600/25 items-center gap-1.5"
          >
            <span>Hire Me</span>
            <span>→</span>
          </a>
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((o) => !o)}
            className="xl:hidden w-9 h-9 rounded-full bg-white/95 backdrop-blur-xl border border-slate-200 text-slate-900 flex items-center justify-center shadow-sm font-bold text-sm"
          >
            {mobileOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          data-lenis-prevent
          className="xl:hidden pointer-events-auto flex mt-2 max-w-7xl mx-auto max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-3xl bg-white/95 backdrop-blur-2xl border border-slate-200 shadow-2xl p-4 flex-col gap-1.5 text-xs font-bold text-slate-800"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={close}
              className="px-4 py-3 rounded-2xl hover:bg-blue-50 hover:text-blue-700 flex items-center justify-between"
            >
              <span>{item.mobile}</span>
              <span>→</span>
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              close();
              onRequestResume();
            }}
            className="px-4 py-3 rounded-2xl hover:bg-blue-50 hover:text-blue-700 flex items-center justify-between text-left"
          >
            <span>Download CV (PDF)</span>
            <span>↓</span>
          </button>
          <a href="#contact" onClick={close} className="px-4 py-3 rounded-2xl bg-blue-600 text-white flex items-center justify-between">
            <span>07. Hire Me / Contact</span>
            <span>→</span>
          </a>
        </div>
      )}
    </header>
  );
}
