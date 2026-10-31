import type { CSSProperties } from 'react';
import { POSTER, PROFILE } from '../data/content';

// Stagger index for the opening reveal once the loader finishes.
const intro = (i: number) => ({ '--i': i }) as CSSProperties;

// Dashed Swiss grid: 8 columns on desktop (4 on phones) and an editorial row rhythm.
const COLS = [1, 2, 3, 4, 5, 6, 7];
const ROWS = [13, 22, 33, 42.5, 47, 55.5, 60, 70, 79, 88];

export default function Hero() {
  return (
    <section id="hero" className="relative hero-h overflow-hidden bg-[#F4F4F2]">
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

      <div className="absolute inset-0">
        {/* Upper notes */}
        <div data-cine="hero" data-depth="0.45" className="absolute inset-0 pointer-events-none">
          <p data-intro style={intro(0)} className="label absolute hidden md:block left-[25%] top-[13%] pl-2 pt-2">
            {POSTER.handle.join('\n')}
          </p>
          <p data-intro style={intro(1)} className="label absolute left-0 top-[22%] w-1/2 md:w-1/4 pl-4 sm:pl-6 pt-2">
            {POSTER.notes.topLeft}
          </p>
          <p data-intro style={intro(2)} className="label absolute left-1/2 top-[22%] w-1/2 md:w-1/4 pl-2 pt-2">
            {POSTER.notes.topRight}
          </p>
          <p data-intro style={intro(3)} className="label absolute hidden md:block left-[75%] top-[22%] pl-2 pt-2">
            {POSTER.notes.corner}
          </p>
        </div>

        {/* Wordmark lock-up */}
        <div data-cine="hero" data-depth="0.2" className="absolute inset-x-0 top-[42.5%] md:left-[12.5%] md:right-[12.5%] px-4 md:px-2">
          <div data-intro style={intro(2)}>
            <div className="flex justify-between label pb-2">
              <span>{POSTER.est}</span>
              <span>{POSTER.sign}</span>
            </div>
            <h1 className="wordmark text-[#0A0A0A] text-[calc((100vw-2rem)/9.4)] md:text-[calc((75vw-1rem)/9.4)] whitespace-nowrap">
              <span className="sr-only">
                {PROFILE.name} — {PROFILE.wordmark}
              </span>
              <span aria-hidden="true" className="inline-block overflow-hidden pb-[0.18em] -mb-[0.18em]">
                {PROFILE.wordmark.split('').map((c, i) => (
                  <span key={i} className="hero-char inline-block">
                    {c}
                  </span>
                ))}
              </span>
            </h1>
            <div className="grid grid-cols-3 label pt-4 md:pt-5">
              {POSTER.under.map((u, i) => (
                <span key={u} className={i === 1 ? 'text-center md:text-left md:pl-[0.4em]' : i === 2 ? 'text-right md:text-left md:pl-[0.4em]' : ''}>
                  {u}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Lower notes */}
        <div data-cine="hero" data-depth="0.08" className="absolute inset-0 pointer-events-none">
          <p data-intro style={intro(4)} className="label absolute left-0 top-[70%] w-1/2 md:w-1/4 pl-4 sm:pl-6 pt-2">
            {POSTER.notes.bottomLeft}
          </p>
          <p data-intro style={intro(5)} className="label absolute hidden md:block left-[25%] top-[79%] pl-2 pt-2">
            {POSTER.handle.join('\n')}
          </p>
          <p data-intro style={intro(5)} className="label absolute left-1/2 top-[79%] md:top-[88%] w-1/2 md:w-1/4 pl-2 pt-2">
            {POSTER.notes.bottomRight}
          </p>
        </div>

        <a data-intro style={intro(6)} href="#about" className="pill pill-dark absolute right-4 sm:right-8 bottom-6 sm:bottom-8">
          Scroll
        </a>
      </div>
    </section>
  );
}
