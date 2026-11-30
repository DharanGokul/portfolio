import { PROCESS, sectionNo } from '../data/content';
import PhoneCard from '../components/PhoneCard';
import SplitWords from '../components/SplitWords';

// "Simple Workflow" card: numbered steps on a dark grain card.
export default function Process() {
  return (
    <section id="process" className="bg-[#F4F4F2] py-24 sm:py-32 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5" data-cine>
          <p className="label text-[#6B6B6B]">{sectionNo('process')} Process</p>
          <SplitWords text={'Simple\nWorkflow'} className="heading text-5xl sm:text-7xl mt-6" />
          <p className="mt-6 text-[15px] text-[#6B6B6B] leading-relaxed max-w-sm">
            The same four steps whether it’s a two-week sprint or a full product — so you always know what happens next.
          </p>
          <a href="#contact" className="pill pill-dark mt-8">
            Hire me
          </a>
        </div>

        <div className="lg:col-span-7" data-cine>
          <PhoneCard innerClassName="grain-dark">
            <div className="px-6 sm:px-12 pt-24 sm:pt-28 pb-12">
              <h3 className="heading text-4xl sm:text-6xl">Simple Workflow</h3>
              <ol className="mt-10" data-stagger>
                {PROCESS.map((s, i) => (
                  <li key={s.step} className={`py-6 ${i < PROCESS.length - 1 ? 'border-b border-white/80' : ''}`}>
                    <p className="heading text-3xl sm:text-[2.6rem] tracking-[-0.04em]">
                      <span className="mr-3">{s.step}</span>
                      {s.title}
                    </p>
                    <p className="mt-3 text-[14.5px] text-white/60 leading-snug max-w-md">{s.body}</p>
                  </li>
                ))}
              </ol>
            </div>
          </PhoneCard>
        </div>
      </div>
    </section>
  );
}
