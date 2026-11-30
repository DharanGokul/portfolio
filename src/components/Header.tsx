import { useEffect, useState } from 'react';
import { NAV_ITEMS, PROFILE } from '../data/content';

// Every résumé button is a plain link to the PDF: one click downloads it.
const resumeLink = { href: PROFILE.resume, download: PROFILE.resumeFile, target: '_blank', rel: 'noopener' } as const;

export default function Header({ activeSection }: { activeSection: string }) {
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
    <header className={`fixed top-0 inset-x-0 z-50 bg-white transition-shadow duration-300 ${scrolled || open ? 'shadow-[0_6px_24px_-12px_rgba(0,0,0,0.18)]' : 'shadow-[0_2px_12px_-8px_rgba(0,0,0,0.12)]'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-3 sm:gap-4">
        <a href="#hero" className="min-w-0 leading-tight text-[#0A0A0A] py-3" aria-label={`${PROFILE.name} — home`}>
          <span className="block truncate font-['Josefin_Sans',Poppins,sans-serif] font-semibold text-[15px] sm:text-[17px] tracking-tight">{PROFILE.wordmark}</span>
        </a>

        <nav className="hidden xl:flex items-center gap-7" aria-label="Sections">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={activeSection === item.id ? 'true' : undefined}
              className={`label !text-[11.5px] transition-opacity ${activeSection === item.id ? 'opacity-100 underline underline-offset-[6px]' : 'opacity-70 hover:opacity-100'}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          {/* Compact résumé button for phones */}
          <a {...resumeLink} className="sm:hidden pill pill-light pill-outline h-11 !py-0 !px-3.5 !text-[11px] !tracking-[0.04em] border-[#0A0A0A]/20">
            Resume ↓
          </a>
          <a
            {...resumeLink}
            className="hidden sm:inline-flex items-center text-[14px] font-medium px-5 py-2.5 rounded-full border border-[#0A0A0A]/15 hover:border-[#0A0A0A] transition-all duration-300 hover:scale-[1.04]"
          >
            Resume ↓
          </a>
          <a href="#contact" className="pill pill-dark !py-3 !px-5 !text-[11px] hidden sm:inline-flex">
            Hire me
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="xl:hidden pill pill-dark h-11 !py-0 !px-4 sm:!px-5 !text-[11px]"
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {open && (
        <nav data-lenis-prevent className="xl:hidden border-t border-[#D9D9D6] bg-white max-h-[calc(100vh-4rem)] max-h-[calc(100dvh-4rem)] overflow-y-auto" aria-label="Sections">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6 grid gap-1">
            {NAV_ITEMS.map((item, i) => (
              <a key={item.id} href={`#${item.id}`} onClick={close} className="flex items-baseline justify-between py-3 border-b border-dashed border-[#D9D9D6]">
                <span className="heading text-3xl">{item.label}</span>
                <span className="label text-[#6B6B6B]">{String(i + 1).padStart(2, '0')}</span>
              </a>
            ))}
            <div className="flex flex-wrap gap-2 pt-5">
              <a {...resumeLink} onClick={close} className="pill pill-light pill-outline">
                Download résumé ↓
              </a>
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
