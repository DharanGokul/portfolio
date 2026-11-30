import { NAV_ITEMS, PROFILE } from '../data/content';

export default function Footer() {
  return (
    <footer className="bg-[#F4F4F2] px-4 sm:px-8 pt-20 pb-10 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 label border-t border-dashed border-[#D9D9D6] pt-6">
          <p>
            {PROFILE.name}
            {'\n'}
            {PROFILE.location}
          </p>
          <p>{NAV_ITEMS.slice(0, 4).map((n) => n.label).join('\n')}</p>
          <p>{NAV_ITEMS.slice(4).map((n) => n.label).join('\n')}</p>
          {/* Each link gets a full 44px-tall tap target; the text stays the same size */}
          <p className="md:text-right flex flex-col items-start md:items-end -mt-[14.5px]">
            <a href={PROFILE.linkedinHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-[44px] min-w-[44px] hover:underline">
              LinkedIn
            </a>
            <a href={`mailto:${PROFILE.email}`} className="inline-flex items-center min-h-[44px] min-w-[44px] hover:underline">
              Email
            </a>
          </p>
        </div>
        <p className="wordmark text-[calc((100vw-2rem)/9.4)] sm:text-[calc((100vw-4rem)/9.4)] xl:text-[8rem] text-[#0A0A0A] mt-16 whitespace-nowrap" aria-hidden="true">
          {PROFILE.wordmark}
        </p>
        <div className="mt-6 flex flex-wrap justify-between gap-3 label text-[#6B6B6B]">
          <span>© {new Date().getFullYear()} · All Rights Reserved</span>
          <span>{PROFILE.headline}</span>
        </div>
      </div>
    </footer>
  );
}
