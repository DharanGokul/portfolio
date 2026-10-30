import { EDUCATION, EXPERIENCE, SKILLS } from '../data/content';
import Rich from '../components/Rich';

export default function Experience({ onRequestResume }: { onRequestResume: () => void }) {
  return (
    <section id="experience" className="bg-paper py-24 sm:py-32 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 sm:mb-16 grid grid-cols-1 md:grid-cols-12 gap-6 items-end" data-cine>
          <p className="label md:col-span-3 text-mute">(06) Career</p>
          <h2 className="heading text-5xl sm:text-7xl md:col-span-6">5+ years, two teams.</h2>
          <div className="md:col-span-3 md:text-right">
            <button type="button" onClick={onRequestResume} className="pill pill-dark">
              Request résumé
            </button>
          </div>
        </div>

        <div className="border-t border-dashed border-line">
          {EXPERIENCE.map((job) => (
            <article key={job.company} className="grid grid-cols-1 md:grid-cols-12 gap-6 py-10 sm:py-14 border-b border-dashed border-line" data-cine>
              <div className="md:col-span-3">
                <p className="label">{job.period}</p>
                <p className="label text-mute mt-2">
                  {job.company}
                  {'\n'}
                  {job.place}
                </p>
              </div>
              <div className="md:col-span-9">
                <h3 className="heading text-3xl sm:text-4xl">{job.role}</h3>
                <p className="mt-3 text-[14.5px] text-mute">{job.context}</p>
                <ul className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-x-10 gap-y-4 text-[14.5px] leading-relaxed text-ink/80">
                  {job.bullets.map((b) => (
                    <li key={b} className="pl-4 border-l border-ink/15">
                      <Rich text={b} />
                    </li>
                  ))}
                </ul>
                <p className="label text-mute mt-8">Key ships — {job.ships}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 py-14" data-cine>
          <p className="label md:col-span-3">Core skills</p>
          <div className="md:col-span-9 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
            {SKILLS.map((s) => (
              <div key={s.group}>
                <p className="font-semibold tracking-tight">{s.group}</p>
                <p className="mt-2 text-[14px] leading-relaxed text-ink/65">{s.items.join(' · ')}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 py-14 border-t border-dashed border-line" data-cine>
          <p className="label md:col-span-3">Education</p>
          <div className="md:col-span-9 grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div>
              <p className="font-semibold tracking-tight">{EDUCATION.degree}</p>
              <p className="mt-1 text-[14px] text-ink/65">{EDUCATION.school}</p>
            </div>
            <ul className="space-y-2 text-[14px]">
              {EDUCATION.certifications.map((c) => (
                <li key={c} className="flex gap-3">
                  <span aria-hidden="true">✓</span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
