import { NAV_ITEMS, PROFILE } from '../data/content';

export default function Footer() {
  return (
    <footer className="bg-paper px-4 sm:px-8 pt-20 pb-10 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 label border-t border-dashed border-line pt-6">
          <p>
            {PROFILE.name}
            {'\n'}
            {PROFILE.location}
          </p>
          <p>{NAV_ITEMS.slice(0, 4).map((n) => n.label).join('\n')}</p>
          <p>{NAV_ITEMS.slice(4).map((n) => n.label).join('\n')}</p>
          <p className="md:text-right">
            <a href={PROFILE.linkedinHref} target="_blank" rel="noopener noreferrer" className="hover:underline">
              LinkedIn
            </a>
            {'\n'}
            <a href={`mailto:${PROFILE.email}`} className="hover:underline">
              Email
            </a>
          </p>
        </div>
        <p className="wordmark text-[calc((100vw-2rem)/8.7)] sm:text-[calc((100vw-4rem)/8.7)] xl:text-[8.6rem] text-ink mt-16 whitespace-nowrap" aria-hidden="true">
          {PROFILE.wordmark}
        </p>
        <div className="mt-6 flex flex-wrap justify-between gap-3 label text-mute">
          <span>© {new Date().getFullYear()} · All Rights Reserved</span>
          <span>{PROFILE.headline}</span>
        </div>
      </div>
    </footer>
  );
}
