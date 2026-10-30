import { useEffect } from 'react';
import { PROJECTS, type Project } from '../data/content';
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

  const blocks = [
    { label: 'The problem', text: project.problem },
    { label: 'What I did', text: project.solution },
    { label: 'Result', text: project.outcome },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-modal-title"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
    >
      <div className="pcard w-full max-w-3xl">
        <div data-lenis-prevent className="pcard-inner bg-[#F7F7F5] text-ink max-h-[88vh] overflow-y-auto">
          <div className="pcard-tab">
            {project.num} / {String(PROJECTS.length).padStart(2, '0')}
          </div>

          <div className="px-6 sm:px-10 pt-20 sm:pt-24 pb-10">
            <p className="label text-mute">{project.tag}</p>
            <h3 id="case-modal-title" className="heading text-4xl sm:text-6xl mt-4">
              {project.fullTitle}
            </h3>
            <p className="mt-3 text-[15px] text-mute">{project.role}</p>

            <div className="relative mt-8 h-56 sm:h-72 rounded-2xl overflow-hidden bg-ink">
              <ProjectImage src={project.image} alt={`${project.title} preview`} className="mono-img" />
            </div>

            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 border-t border-l border-dashed border-line">
              {project.metrics.map((m) => (
                <li key={m} className="border-r border-b border-dashed border-line px-4 py-3 text-[14px] font-medium">
                  {m}
                </li>
              ))}
            </ul>

            <div className="mt-10 space-y-8">
              {blocks.map((b) => (
                <div key={b.label} className="grid grid-cols-1 sm:grid-cols-4 gap-2 sm:gap-6">
                  <p className="label text-mute pt-1">{b.label}</p>
                  <p className="sm:col-span-3 text-[15px] leading-relaxed text-ink/85">{b.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 pt-8 border-t border-dashed border-line flex flex-wrap items-center justify-between gap-5">
              <p className="text-[13.5px] text-mute max-w-md">{project.stack.join(' · ')}</p>
              <a href="#contact" onClick={onClose} className="pill pill-dark">
                Work with me
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="absolute left-5 top-5 z-10 w-11 h-11 rounded-full bg-ink text-white grid place-items-center text-sm hover:scale-105 transition-transform"
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  );
}
