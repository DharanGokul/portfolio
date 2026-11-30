import { PRINCIPLES, PROFILE, type Principle, sectionNo } from '../data/content';
import PhoneCard from '../components/PhoneCard';
import Carousel from '../components/Carousel';
import ChromeSpheres from '../components/ChromeSpheres';
import SplitWords from '../components/SplitWords';

const CODE = `export function ReviewRow({ txn, ai }) {
  return (
    <Row>
      <Cell>{txn.payee}</Cell>
      <Suggestion
        value={ai.category}
        source={txn.id}
        onApprove={approve}
        onCorrect={correct}
      />
    </Row>
  );
}`;

// Each visual fills whatever space is left under the card's text, so the two never overlap.
function Visual({ kind }: { kind: Principle['visual'] }) {
  if (kind === 'spheres') return <ChromeSpheres count={28} />;
  if (kind === 'desk') {
    return (
      <img
        src={PROFILE.photo}
        alt={`${PROFILE.name} smiling, in a white shirt`}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover object-[50%_6%] mix-blend-multiply"
      />
    );
  }
  return (
    <div className="absolute inset-x-6 sm:inset-x-9 top-2 bottom-6 rounded-2xl border border-white/12 bg-white/[0.04] p-5 overflow-hidden">
      <div className="flex gap-1.5 mb-4" aria-hidden="true">
        <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
      </div>
      <pre className="text-[11px] leading-[1.55] text-white/75 font-mono whitespace-pre overflow-hidden">{CODE}</pre>
    </div>
  );
}

export default function Approach() {
  return (
    <section id="approach" className="bg-[#F4F4F2] py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 mb-12 sm:mb-16 grid grid-cols-1 md:grid-cols-12 gap-6 items-end" data-cine>
        <p data-reveal className="label md:col-span-3 text-[#6B6B6B]">{sectionNo('approach')} Approach</p>
        <SplitWords text={'How I work,\nin three cards.'} className="heading text-5xl sm:text-7xl md:col-span-9" />
      </div>

      <Carousel label="Design principles">
        {PRINCIPLES.map((p) => (
          <PhoneCard key={p.title} tone={p.theme} className="transition-transform duration-500 ease-out hover:-translate-y-1.5 hover:scale-[1.015]" innerClassName="h-[600px] sm:h-[640px] flex flex-col">
            <div className="relative z-10 shrink-0 px-6 sm:px-9 pt-20 sm:pt-24 pb-4">
              <h3 className="heading text-[clamp(1.4rem,7vw,1.65rem)] sm:text-[2.3rem]">{p.title}</h3>
              <div className={`mt-5 space-y-3 text-[14px] leading-relaxed ${p.theme === 'dark' ? 'text-white/85' : 'text-[#0A0A0A]/80'}`}>
                {p.paragraphs.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
            </div>
            <div className="relative flex-1 min-h-[150px]">
              <Visual kind={p.visual} />
            </div>
          </PhoneCard>
        ))}
      </Carousel>
    </section>
  );
}
