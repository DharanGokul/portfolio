import { useState } from 'react';
import { STORE } from '../data/content';
import Rich from '../components/Rich';

export default function Services({ onBook }: { onBook: (prefill: string) => void }) {
  const [tabId, setTabId] = useState(STORE.tabs[0].id);
  const tab = STORE.tabs.find((t) => t.id === tabId)!;

  return (
    <section id="services" className="bg-paper py-24 sm:py-32 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 sm:mb-16 grid grid-cols-1 md:grid-cols-12 gap-6 items-end" data-cine>
          <p className="label md:col-span-3 text-mute">(05) {STORE.label}</p>
          <h2 className="heading text-5xl sm:text-7xl md:col-span-9 max-w-4xl">{STORE.title}</h2>
        </div>

        <div role="tablist" aria-label="Offer type" className="flex flex-wrap gap-2 mb-8" data-cine>
          {STORE.tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={t.id === tabId}
              onClick={() => setTabId(t.id)}
              className={`pill !py-3 !px-6 !text-[11px] ${t.id === tabId ? 'pill-dark' : 'pill-outline text-ink hover:bg-ink hover:text-paper'}`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div role="tabpanel" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:max-lg:[&>*:last-child]:col-span-2" data-cine>
          {tab.items.map((item) => (
            <article
              key={item.title}
              className={`rounded-[2.2rem] p-7 sm:p-8 flex flex-col justify-between gap-10 min-h-[360px] ${
                item.dark ? 'bg-ink text-white' : 'bg-white text-ink border border-line'
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 label !text-[10.5px]">
                  <span className={item.dark ? 'text-white/55' : 'text-mute'}>{item.badge}</span>
                  <span>{item.price}</span>
                </div>
                <h3 className="heading text-3xl mt-8">{item.title}</h3>
                <p className={`mt-4 text-[14.5px] leading-relaxed ${item.dark ? 'text-white/70' : 'text-ink/70'}`}>
                  <Rich text={item.body} />
                </p>
              </div>
              <a href="#contact" onClick={() => onBook(item.prefill)} className={`pill self-start ${item.dark ? 'pill-light' : 'pill-dark'}`}>
                {item.cta}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
