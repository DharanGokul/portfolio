import { DEFINITION, PROFILE, PROFILE_CARD } from '../data/content';
import Rich from '../components/Rich';
import { DGMark, GlobeIcon, LinkedInIcon, MailIcon, VerifiedIcon } from '../components/Icons';
import WaveEdge from '../components/WaveEdge';

export default function About() {
  return (
    <section id="about" className="relative bg-[#F4F4F2] overflow-hidden">
      {/* Dark grain band with a wave edge; the profile card overlaps it */}
      <div className="grain-dark h-[46vh] min-h-[340px] max-h-[480px] relative" aria-hidden="true">
        <WaveEdge position="bottom" />
      </div>

      {/* Profile card — same phone-card frame as the projects */}
      <div className="relative z-10 px-4 -mt-[270px] sm:-mt-[300px]" data-cine>
        <article className="pcard mx-auto max-w-[600px] transition-transform duration-500 ease-out hover:-translate-y-1 hover:scale-[1.01]">
          <div className="pcard-inner has-tab bg-[#FAFAF9] text-[#0A0A0A]">
            <div className="pcard-tab">{PROFILE.wordmark}</div>

            <div className="relative h-64 sm:h-72 overflow-hidden bg-[#ECECE9]">
              <img
                src={PROFILE.photo}
                alt=""
                loading="lazy"
                data-parallax="14"
                className="absolute inset-x-0 -top-[8%] w-full h-[116%] object-cover object-[50%_16%] mix-blend-multiply"
              />
              <div className="absolute right-3 bottom-1 flex items-center">
                <a href={PROFILE.linkedinHref} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-3 transition-transform hover:scale-110">
                  <LinkedInIcon />
                </a>
                <a href={PROFILE.websiteHref} target="_blank" rel="noopener noreferrer" aria-label="Website" className="p-3 transition-transform hover:scale-110">
                  <GlobeIcon />
                </a>
                <a href={`mailto:${PROFILE.email}`} aria-label="Email" className="p-3 transition-transform hover:scale-110">
                  <MailIcon />
                </a>
              </div>
            </div>

            <div className="px-7 sm:px-10 pb-10">
              {/* DG sits across the line where the photo ends, clear of the card's corner, beside "Let's talk" */}
              <div className="relative z-10 flex items-end justify-between gap-4 -mt-14">
                <div className="w-28 h-28 rounded-full ring-[6px] ring-[#FAFAF9] shrink-0 transition-transform duration-500 hover:scale-105 hover:rotate-[-6deg]">
                  <DGMark />
                </div>
                <a href="#contact" className="pill pill-dark !normal-case !tracking-normal !text-[15px] !px-9 mb-1">
                  Let’s talk
                </a>
              </div>
              <h3 className="mt-5 flex items-center gap-2 text-2xl font-semibold tracking-tight">
                {PROFILE.name}
                <VerifiedIcon className="w-6 h-6 text-[#0A0A0A]" />
              </h3>
              <p className="text-lg text-[#6B6B6B]">{PROFILE.handle}</p>
              <div className="mt-7 space-y-4 text-[14.5px] leading-relaxed text-[#0A0A0A]/80">
                {PROFILE_CARD.bio.map((p) => (
                  <p key={p}>
                    <Rich text={p} />
                  </p>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {PROFILE_CARD.facts.map((f) => (
                  <span key={f} className="label !text-[10.5px] px-3 py-1.5 rounded-full border border-[#0A0A0A]/15">
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </article>
      </div>

      {/* "noun" definition + full-length photo */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-20 sm:pt-28 pb-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
        <div className="lg:col-span-7 lg:pb-24" data-cine>
          <h2 className="wordmark text-[calc((100vw-2rem)/9.4)] sm:text-[calc((100vw-4rem)/9.4)] lg:text-[calc((min(100vw,80rem)-4rem)*0.55/9.4)] whitespace-nowrap">
            {PROFILE.wordmark}
          </h2>
          <p data-reveal className="mt-4 text-xl sm:text-2xl italic text-[#6B6B6B] font-light">
            {DEFINITION.phonetic}
          </p>
          <p data-reveal className="mt-8 text-xl sm:text-2xl leading-snug max-w-xl">
            <Rich text={DEFINITION.line} />
          </p>
        </div>
        <div className="lg:col-span-5 flex justify-center lg:justify-end bg-[#F4F4F2]" data-cine>
          <img
            src={PROFILE.photoFull}
            alt={`${PROFILE.name}, standing in a white shirt`}
            loading="lazy"
            className="w-[min(78vw,380px)] h-auto mix-blend-multiply select-none [mask-image:linear-gradient(to_bottom,black_78%,transparent)]"
          />
        </div>
      </div>
    </section>
  );
}
