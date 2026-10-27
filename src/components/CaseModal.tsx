import { useEffect } from 'react';
import type { Project } from '../data/content';
import ProjectImage from './ProjectImage';

type Props = { project: Project | null; onClose: () => void };

export default function CaseModal({ project, onClose }: Props) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-modal-title"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
    >
      <div
        data-lenis-prevent
        className="max-w-3xl w-full bg-white rounded-[2rem] border border-slate-200 shadow-2xl p-6 sm:p-10 space-y-6 max-h-[90vh] overflow-y-auto relative"
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <span className="font-mono text-xs font-bold text-blue-700 uppercase tracking-wider">{project.tag}</span>
            <h3 id="case-modal-title" className="text-2xl sm:text-4xl font-black text-slate-950 mt-1">
              {project.fullTitle}
            </h3>
            <p className="font-mono text-xs text-slate-500 mt-1">{project.role}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="w-10 h-10 rounded-full bg-slate-100 hover:bg-rose-600 hover:text-white transition-colors font-bold flex items-center justify-center shrink-0"
          >
            ✕
          </button>
        </div>

        <div className="h-52 sm:h-64 rounded-2xl overflow-hidden border border-slate-200 relative bg-slate-900">
          <ProjectImage src={project.image} alt={`${project.title} preview`} />
        </div>

        <div className="flex flex-wrap gap-2">
          {project.metrics.map((m) => (
            <span key={m} className="px-3 py-1 rounded-full bg-blue-50 text-blue-800 border border-blue-200 font-mono text-xs font-bold">
              ✓ {m}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-rose-50/80 border border-rose-200 space-y-2">
            <div className="font-mono text-[11px] font-bold text-rose-800 uppercase">// THE PROBLEM</div>
            <p className="text-sm text-slate-800 leading-relaxed font-sans-clean">{project.problem}</p>
          </div>
          <div className="p-5 rounded-2xl bg-emerald-50/80 border border-emerald-200 space-y-2">
            <div className="font-mono text-[11px] font-bold text-emerald-800 uppercase">// WHAT I DID (UX + CODE)</div>
            <p className="text-sm text-slate-800 leading-relaxed font-sans-clean">{project.solution}</p>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-950 text-white space-y-2">
          <div className="font-mono text-[11px] text-sky-400 uppercase font-bold">// RESULT</div>
          <p className="text-sm text-slate-200 leading-relaxed font-sans-clean">{project.outcome}</p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((s) => (
              <span key={s} className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-800 font-mono text-[11px] font-semibold">
                {s}
              </span>
            ))}
          </div>
          <a
            href="#contact"
            onClick={onClose}
            className="px-6 py-3 rounded-full bg-blue-600 text-white font-bold text-xs uppercase tracking-wider hover:bg-slate-900 transition-colors"
          >
            Hire Me For Similar Work →
          </a>
        </div>
      </div>
    </div>
  );
}
