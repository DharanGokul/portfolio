import { PRINCIPLES, PROFILE, type Principle } from '../data/content';
import PhoneCard from '../components/PhoneCard';
import Carousel from '../components/Carousel';
import ChromeSpheres from '../components/ChromeSpheres';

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

function Visual({ kind }: { kind: Principle['visual'] }) {
  if (kind === 'spheres') {
    return (
      <div className="absolute inset-x-0 bottom-0 h-[58%]">
        <ChromeSpheres count={30} />
      </div>
    );
  }
  if (kind === 'desk') {
    return (
      <img
        src={PROFILE.photo}
        alt={`${PROFILE.name} smiling, in a white shirt`}
        loading="lazy"
        className="absolute inset-x-0 bottom-0 h-[40%] w-full object-cover object-[50%_8%] mix-blend-multiply"
      />
    );
  }
  return (
    <div className="absolute inset-x-6 sm:inset-x-10 bottom-8 rounded-2xl border border-white/12 bg-white/[0.04] p-5 overflow-hidden">
      <div className="flex gap-1.5 mb-4" aria-hidden="true">
        <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
      </div>
      <pre className="text-[11.5px] leading-[1.55] text-white/75 font-mono whitespace-pre overflow-hidden">{CODE}</pre>
    </div>
  );
}

export default function Approach() {
  return (
    <section id="approach" className="bg-paper py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 mb-12 sm:mb-16 grid grid-cols-1 md:grid-cols-12 gap-6 items-end" data-cine>
        <p className="label md:col-span-3 text-mute">(01) Approach</p>
        <h2 className="heading text-5xl sm:text-7xl md:col-span-9">
          How I work,
          <br />
          in three cards.
        </h2>
      </div>

      <Carousel label="Design principles">
        {PRINCIPLES.map((p) => (
          <PhoneCard key={p.title} tone={p.theme} innerClassName="h-[560px] sm:h-[600px]">
            <div className="relative z-10 px-6 sm:px-10 pt-24 sm:pt-28">
              <h3 className="heading text-[2.6rem] sm:text-5xl">{p.title}</h3>
              <div className={`mt-6 space-y-4 text-[15px] leading-snug ${p.theme === 'dark' ? 'text-white/85' : 'text-ink/80'}`}>
                {p.paragraphs.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
            </div>
            <Visual kind={p.visual} />
          </PhoneCard>
        ))}
      </Carousel>
    </section>
  );
}
