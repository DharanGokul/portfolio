import { DEFINITION, PROFILE, PROFILE_CARD } from '../data/content';
import Rich from '../components/Rich';
import { DGMark, GlobeIcon, LinkedInIcon, MailIcon, VerifiedIcon } from '../components/Icons';

export default function About() {
  return (
    <>
      {/* "noun" definition — slide with the angled rock band */}
      <section id="about" className="relative bg-paper overflow-hidden">
        <div
          className="grain-dark h-[30vh] min-h-[200px] max-h-[340px] relative"
          style={{ clipPath: 'polygon(0 0, 100% 0, 100% 52%, 77% 100%, 50% 70%, 0 50%)' }}
          aria-hidden="true"
        />
        {/* Cursor at the apex of the cut */}
        <svg className="absolute left-[77%] top-[min(30vh,340px)] w-5 h-6 -translate-x-[2px] translate-y-1" viewBox="0 0 20 24" aria-hidden="true">
          <path d="M1 1v19l5-5 3.5 7.5 3-1.4L9 14h7L1 1Z" fill="#0A0A0A" stroke="#fff" strokeWidth="1.2" />
        </svg>

        <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-16 sm:pt-24 pb-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-7 lg:pb-24" data-cine>
            <h2 className="wordmark text-[calc((100vw-2rem)/8.7)] sm:text-[calc((100vw-4rem)/8.7)] lg:text-[calc((min(100vw,80rem)-4rem)*0.55/8.7)] whitespace-nowrap">{PROFILE.wordmark}</h2>
            <p className="mt-4 text-xl sm:text-2xl italic text-mute font-light">{DEFINITION.phonetic}</p>
            <p className="mt-8 text-xl sm:text-2xl leading-snug max-w-xl">
              <Rich text={DEFINITION.line} />
            </p>
          </div>
          <div className="lg:col-span-5 flex justify-center lg:justify-end" data-cine>
            <img
              src={PROFILE.photoFull}
              alt={`${PROFILE.name}, standing in a white shirt`}
              loading="lazy"
              className="w-[min(78vw,380px)] h-auto mix-blend-multiply select-none [mask-image:linear-gradient(to_bottom,black_78%,transparent)]"
            />
          </div>
        </div>
      </section>

      {/* Profile card on a dark chrome backdrop */}
      <section className="chrome-dark relative text-white py-24 sm:py-32 px-4 overflow-hidden">
        <div className="absolute left-4 sm:left-8 top-8 rounded-full border border-white/25 px-5 py-2.5 font-mark font-semibold text-[15px] bg-white/5 backdrop-blur">
          {PROFILE.wordmark}
        </div>

        <article data-cine className="relative mx-auto max-w-[560px] bg-[#FAFAF9] text-ink rounded-[2.4rem] overflow-hidden shadow-[0_60px_120px_-40px_rgba(0,0,0,0.8)]">
          <div className="relative h-60 sm:h-72 bg-white">
            <img src={PROFILE.photo} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover object-[50%_18%]" />
            <div className="absolute right-5 bottom-4 flex items-center gap-3 text-ink">
              <a href={PROFILE.linkedinHref} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:opacity-60">
                <LinkedInIcon />
              </a>
              <a href={PROFILE.websiteHref} target="_blank" rel="noopener noreferrer" aria-label="Website" className="hover:opacity-60">
                <GlobeIcon />
              </a>
              <a href={`mailto:${PROFILE.email}`} aria-label="Email" className="hover:opacity-60">
                <MailIcon />
              </a>
            </div>
          </div>

          <div className="px-6 sm:px-10 pb-10">
            <div className="relative z-10 flex items-end justify-between gap-4 -mt-14 sm:-mt-16">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full ring-[6px] ring-[#FAFAF9] shrink-0">
                <DGMark />
              </div>
              <a href="#contact" className="pill pill-dark !normal-case !font-sans !font-semibold !tracking-normal !text-base !px-10" style={{ fontStretch: '100%' }}>
                Let’s talk
              </a>
            </div>
            <h3 className="mt-5 flex items-center gap-2 text-2xl font-bold tracking-tight">
              {PROFILE.name}
              <VerifiedIcon className="w-6 h-6 text-ink" />
            </h3>
            <p className="text-lg text-mute">{PROFILE.handle}</p>
            <div className="mt-7 space-y-4 text-[14.5px] leading-relaxed text-ink/80">
              {PROFILE_CARD.bio.map((p) => (
                <p key={p}>
                  <Rich text={p} />
                </p>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {PROFILE_CARD.facts.map((f) => (
                <span key={f} className="label !text-[10.5px] px-3 py-1.5 rounded-full border border-ink/15">
                  {f}
                </span>
              ))}
            </div>
          </div>
        </article>

        <div className="max-w-7xl mx-auto mt-16 flex items-end justify-between gap-4">
          <p className="leading-tight text-white/45">
            <span className="block font-mark font-semibold text-[15px]">{PROFILE.wordmark}</span>
            <span className="block text-[13px]">All Rights Reserved</span>
          </p>
          <a href="#approach" className="pill pill-light">
            Swipe
          </a>
        </div>
      </section>
    </>
  );
}
