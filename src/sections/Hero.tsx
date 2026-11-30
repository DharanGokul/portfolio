import type { CSSProperties } from 'react';
import { HERO, POSTER, PROFILE } from '../data/content';

// Stagger index for the opening reveal once the loader finishes.
const intro = (i: number) => ({ '--i': i }) as CSSProperties;

// Dashed Swiss grid: 8 columns on desktop (4 on phones) and an editorial row rhythm.
const COLS = [1, 2, 3, 4, 5, 6, 7];
const ROWS = [13, 22, 33, 42.5, 47, 55.5, 60, 70, 79, 88];

/*
 * The role statement is the hero now. The poster notes stay as quiet texture in a top and a
 * bottom row, laid out in normal flow so they can never collide with the headline or buttons.
 */
export default function Hero() {
  const words = HERO.headline.split(' ');

  return (
    <section id="hero" className="relative hero-h overflow-hidden bg-[#F4F4F2] flex flex-col">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {COLS.map((c) => (
          <div
            key={c}
            className={`absolute top-0 bottom-0 border-l border-dashed border-[#D9D9D6] ${c % 2 ? 'hidden md:block' : ''}`}
            style={{ left: `${c * 12.5}%` }}
          />
        ))}
        {ROWS.map((r) => (
          <div key={r} className="absolute left-0 right-0 border-t border-dashed border-[#D9D9D6]" style={{ top: `${r}%` }} />
        ))}
      </div>

      {/* Upper notes (texture) */}
      <div data-cine="hero" data-depth="0.45" aria-hidden="true" className="relative pointer-events-none grid grid-cols-2 md:grid-cols-4 pt-[5.5rem] sm:pt-[6.5rem] text-[#0A0A0A]/55">
        <p data-intro style={intro(0)} className="label pl-4 sm:pl-6 lg:pl-10 pr-2">
          {POSTER.notes.topLeft}
        </p>
        <p data-intro style={intro(1)} className="label pl-2 md:col-start-3">
          {POSTER.notes.topRight}
        </p>
        <p data-intro style={intro(2)} className="label hidden md:block pl-2">
          {POSTER.notes.corner}
        </p>
      </div>

      {/* Role statement */}
      <div data-cine="hero" data-depth="0.2" className="relative flex-1 flex flex-col justify-center px-4 md:px-2 md:mx-[12.5%] py-8 sm:py-10 lg:py-5">
        <div data-intro style={intro(2)} className="flex justify-between label pb-3 text-[#0A0A0A]/55" aria-hidden="true">
          <span>{POSTER.est}</span>
          <span>{POSTER.sign}</span>
        </div>

        <h1 className="wordmark hero-headline text-[#0A0A0A]">
          <span className="sr-only">{HERO.headline}</span>
          <span aria-hidden="true">
            {words.map((w, i) => (
              <span key={i}>
                <span className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em]">
                  <span className="hero-char inline-block">{w}</span>
                </span>
                {i < words.length - 1 && ' '}
              </span>
            ))}
          </span>
        </h1>

        <div data-intro style={intro(3)} className="hidden sm:grid grid-cols-3 label pt-4 text-[#0A0A0A]/55" aria-hidden="true">
          {POSTER.under.map((u) => (
            <span key={u}>{u}</span>
          ))}
        </div>

        <p data-intro style={intro(3)} className="mt-5 sm:mt-7 lg:mt-5 max-w-2xl text-[15px] sm:text-lg leading-relaxed text-[#0A0A0A]/80">
          {HERO.subline}
        </p>

        <ul data-intro style={intro(4)} className="mt-5 sm:mt-6 flex flex-wrap gap-2" aria-label="Highlights">
          {HERO.chips.map((c) => (
            <li key={c} className="label !text-[10.5px] px-3 py-1.5 rounded-full border border-[#0A0A0A]/20 bg-[#F4F4F2]">
              {c}
            </li>
          ))}
        </ul>

        <div data-intro style={intro(5)} className="mt-6 sm:mt-8 flex flex-wrap items-center gap-2 sm:gap-3">
          <a href={PROFILE.resume} download={PROFILE.resumeFile} target="_blank" rel="noopener" className="pill pill-dark !px-5 sm:!px-[1.9rem]">
            Download résumé
          </a>
          <a href="#work" className="pill pill-outline text-[#0A0A0A] bg-[#F4F4F2] !px-5 sm:!px-[1.9rem] hover:bg-[#0A0A0A] hover:text-[#F4F4F2]">
            See my work →
          </a>
        </div>

        <p data-intro style={intro(5)} className="mt-4 text-[13px] text-[#6B6B6B]">
          {HERO.availability}
        </p>
      </div>

      {/* Lower notes (texture) + scroll cue, in flow so the button never sits on top of content */}
      <div className="relative grid grid-cols-2 md:grid-cols-4 items-end pb-6 sm:pb-8">
        <p data-intro style={intro(4)} aria-hidden="true" className="label hidden md:block pl-4 sm:pl-6 lg:pl-10 pr-2 text-[#0A0A0A]/55 pointer-events-none">
          {POSTER.notes.bottomLeft}
        </p>
        <p data-intro style={intro(5)} aria-hidden="true" className="label hidden md:block pl-2 md:col-start-3 text-[#0A0A0A]/55 pointer-events-none">
          {POSTER.notes.bottomRight}
        </p>
        <div className="col-start-2 md:col-start-4 flex justify-end pr-4 sm:pr-8">
          <a data-intro style={intro(6)} href="#about" className="pill pill-dark">
            Scroll
          </a>
        </div>
      </div>
    </section>
  );
}
