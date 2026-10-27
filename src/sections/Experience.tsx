import { EDUCATION, EXPERIENCE, PROFILE, SKILLS } from '../data/content';
import { TONES } from '../data/tones';
import Rich from '../components/Rich';

export default function Experience() {
  return (
    <section id="experience" className="py-14 sm:py-20 lg:py-24 px-4 sm:px-8 max-w-7xl mx-auto relative z-10 space-y-8 pointer-events-none">
      <div className="pointer-events-auto flex flex-col md:flex-row md:items-end justify-between gap-4" data-cine>
        <div>
          <div className="font-mono text-xs text-blue-600 uppercase tracking-widest font-bold mb-2 text-balance">
            [ 06 // PROVEN OWNERSHIP · 5+ YEARS EXPERIENCE ]
          </div>
          <h2 className="text-[28px] leading-tight sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight">Career Track Record &amp; Skills</h2>
        </div>
        <a
          href={PROFILE.resumeHref}
          download
          target="_blank"
          rel="noopener noreferrer"
          className="self-start md:self-auto px-5 py-3 rounded-full bg-slate-950 text-white font-mono text-xs font-bold hover:bg-blue-600 transition-colors shadow-lg whitespace-nowrap"
        >
          Download Full Resume (PDF) ↓
        </a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pointer-events-auto">
        {EXPERIENCE.map((job) => (
          <div key={job.company} className="lg:col-span-6 glass-card p-5 sm:p-8 space-y-4 flex flex-col justify-between" data-cine>
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                <span className={`px-3 py-1 rounded-full text-white font-bold ${job.periodClass}`}>{job.period}</span>
                <span className="text-slate-500 font-bold">{job.company}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900">{job.role}</h3>
              <p className="text-xs text-slate-500 font-sans-clean italic">{job.context}</p>
              <ul className="space-y-2 text-sm text-slate-600 font-sans-clean list-disc pl-4 leading-relaxed">
                {job.bullets.map((b) => (
                  <li key={b}>
                    <Rich text={b} />
                  </li>
                ))}
              </ul>
            </div>
            <div className={`pt-4 border-t border-slate-200/60 font-mono text-[11px] font-bold ${job.footerClass}`}>{job.footer}</div>
          </div>
        ))}
      </div>

      <div className="glass-card p-5 sm:p-8 pointer-events-auto space-y-6" data-cine>
        <div className="font-mono text-xs font-bold text-blue-600 uppercase">// CORE SKILLS</div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILLS.map((s) => (
            <div key={s.group} className="space-y-2.5">
              <div className="font-black text-sm text-slate-900">{s.group}</div>
              <div className="flex flex-wrap gap-1.5">
                {s.items.map((item) => (
                  <span key={item} className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-800 font-mono text-[11px] font-semibold">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-card p-5 sm:p-8 pointer-events-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6" data-cine>
        <div className="space-y-1">
          <div className="font-mono text-xs font-bold text-blue-600 uppercase">// EDUCATION &amp; CERTIFICATIONS</div>
          <div className="text-lg font-black text-slate-900">{EDUCATION.degree}</div>
        </div>
        <div className="flex flex-wrap gap-2 font-mono text-xs font-bold">
          {EDUCATION.certifications.map((c) => (
            <span key={c.label} className={`px-3.5 py-2 rounded-xl border ${TONES[c.tone].chip}`}>
              {c.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
