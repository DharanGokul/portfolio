import { useEffect } from 'react';
import { PROJECTS, type Project } from '../data/content';
import ProjectVisual from './ProjectVisual';
import Rich from './Rich';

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
      className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
    >
      <div className="pcard relative w-full max-w-3xl">
        <div data-lenis-prevent className="pcard-inner has-tab bg-[#F7F7F5] text-[#0A0A0A] max-h-[88vh] overflow-y-auto">
          <div className="px-6 sm:px-10 pt-20 sm:pt-24 pb-10">
            <p className="label text-[#6B6B6B]">{project.tag}</p>
            <h3
              id="case-modal-title"
              className={`heading ${Math.max(...project.fullTitle.split(/\s+/).map((w) => w.length)) > 12 ? 'text-[1.6rem]' : 'text-3xl'} sm:text-5xl mt-4 [overflow-wrap:anywhere]`}
            >
              {project.fullTitle}
            </h3>
            <p className="mt-3 text-[15px] text-[#6B6B6B]">{project.role}</p>

            <div className="relative mt-8 h-56 sm:h-72 rounded-2xl overflow-hidden bg-[#0A0A0A]">
              <ProjectVisual id={project.id} title={project.title} image={project.image} />
            </div>

            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 border-t border-l border-dashed border-[#D9D9D6]">
              {project.metrics.map((m) => (
                <li key={m} className="border-r border-b border-dashed border-[#D9D9D6] px-4 py-3 text-[14px] font-medium">
                  {m}
                </li>
              ))}
            </ul>

            <div className="mt-10 space-y-8">
              {blocks.map((b) => (
                <div key={b.label} className="grid grid-cols-1 sm:grid-cols-4 gap-2 sm:gap-6">
                  <p className="label text-[#6B6B6B] pt-1">{b.label}</p>
                  <p className="sm:col-span-3 text-[15px] leading-relaxed text-[#0A0A0A]/85">{b.text}</p>
                </div>
              ))}
            </div>

            {project.updates && (
              <section className="mt-12 pt-10 border-t border-dashed border-[#D9D9D6]" aria-labelledby="case-updates-title">
                <p id="case-updates-title" className="label text-[#6B6B6B]">{project.updates.label}</p>
                <p className="mt-4 text-[15px] leading-relaxed text-[#0A0A0A]/85">
                  <Rich text={project.updates.intro} />
                </p>

                <ol className="mt-8 space-y-4">
                  {project.updates.items.map((u, i) => (
                    <li key={u.title} className="rounded-2xl border border-dashed border-[#D9D9D6] bg-white p-5 sm:p-6">
                      <p className="label text-[#6B6B6B]">{String(i + 1).padStart(2, '0')}</p>
                      <h4 className="mt-2 text-[17px] font-semibold tracking-tight">{u.title}</h4>
                      <dl className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-[14px] leading-relaxed">
                        <div>
                          <dt className="label text-[#6B6B6B]">Before</dt>
                          <dd className="mt-1 text-[#0A0A0A]/60">{u.before}</dd>
                        </div>
                        <div>
                          <dt className="label text-[#6B6B6B]">After</dt>
                          <dd className="mt-1 text-[#0A0A0A]/85">{u.after}</dd>
                        </div>
                        <div>
                          <dt className="label text-[#6B6B6B]">Impact</dt>
                          <dd className="mt-1 font-medium text-[#0A0A0A]">{u.impact}</dd>
                        </div>
                      </dl>
                    </li>
                  ))}
                </ol>

                {project.updates.principles && (
                  <div className="mt-10 grid grid-cols-1 sm:grid-cols-4 gap-2 sm:gap-6">
                    <p className="label text-[#6B6B6B] pt-1">Rules applied everywhere</p>
                    <ul className="sm:col-span-3 space-y-2 text-[14.5px] leading-relaxed text-[#0A0A0A]/85 list-disc pl-5">
                      {project.updates.principles.map((p) => (
                        <li key={p}>
                          <Rich text={p} />
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {project.updates.note && <p className="mt-8 text-[12.5px] text-[#6B6B6B]">{project.updates.note}</p>}
              </section>
            )}

            <div className="mt-10 pt-8 border-t border-dashed border-[#D9D9D6] flex flex-wrap items-center justify-between gap-5">
              <p className="text-[13.5px] text-[#6B6B6B] max-w-md">{project.stack.join(' · ')}</p>
              <div className="flex flex-wrap gap-2">
                {project.links?.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pill pill-light pill-outline !normal-case !tracking-normal !text-[14px]"
                    aria-label={`Visit ${l.label} (opens in a new tab)`}
                  >
                    {project.links!.length > 1 ? `Visit ${l.label}` : 'Visit live site'} ↗
                  </a>
                ))}
                <a href="#contact" onClick={onClose} className="pill pill-dark">
                  Work with me
                </a>
              </div>
            </div>
          </div>

        </div>
        {/* Counter tab + close button sit outside the scrolling area, so they stay pinned top-right */}
        <div className="pcard-tab !top-4 !right-4 flex items-center gap-3 !py-2.5 !pr-3">
          <span>
            {project.num} / {String(PROJECTS.length).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="w-10 h-10 rounded-full bg-[#0A0A0A] text-white grid place-items-center text-sm hover:scale-105 transition-transform"
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  );
}
