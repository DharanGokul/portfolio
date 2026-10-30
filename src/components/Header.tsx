import { useEffect, useState } from 'react';
import { NAV_ITEMS, PROFILE } from '../data/content';

type Props = { activeSection: string; onRequestResume: () => void };

export default function Header({ activeSection, onRequestResume }: Props) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${scrolled || open ? 'bg-paper/90 backdrop-blur-md' : ''}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        <a href="#hero" className="leading-tight text-ink" aria-label={`${PROFILE.name} — home`}>
          <span className="block font-mark font-semibold text-[15px] tracking-tight">{PROFILE.wordmark}</span>
          <span className="block text-[13px] text-mute">All Rights Reserved</span>
        </a>

        <nav className="hidden xl:flex items-center gap-7" aria-label="Sections">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={activeSection === item.id ? 'true' : undefined}
              className={`label !text-[11.5px] transition-opacity ${activeSection === item.id ? 'opacity-100 underline underline-offset-[6px]' : 'opacity-55 hover:opacity-100'}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onRequestResume}
            className="hidden sm:inline-flex label !text-[11.5px] px-4 py-2.5 rounded-full border border-ink/15 hover:border-ink transition-colors"
          >
            Request résumé
          </button>
          <a href="#contact" className="pill pill-dark !py-3 !px-5 !text-[11px] hidden sm:inline-flex">
            Hire me
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="xl:hidden pill pill-dark !py-3 !px-5 !text-[11px]"
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {open && (
        <nav data-lenis-prevent className="xl:hidden border-t border-line bg-paper max-h-[calc(100dvh-4rem)] overflow-y-auto" aria-label="Sections">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6 grid gap-1">
            {NAV_ITEMS.map((item, i) => (
              <a key={item.id} href={`#${item.id}`} onClick={close} className="flex items-baseline justify-between py-3 border-b border-dashed border-line">
                <span className="heading text-3xl">{item.label}</span>
                <span className="label text-mute">{String(i + 1).padStart(2, '0')}</span>
              </a>
            ))}
            <div className="flex flex-wrap gap-2 pt-5">
              <button
                type="button"
                onClick={() => {
                  close();
                  onRequestResume();
                }}
                className="pill pill-light pill-outline"
              >
                Request résumé
              </button>
              <a href="#contact" onClick={close} className="pill pill-dark">
                Hire me
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
