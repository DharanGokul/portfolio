import { Children, useEffect, useRef, useState, type ReactNode } from 'react';

type Props = { children: ReactNode; label: string; slideClassName?: string };

// Horizontal scroll-snap track with dots and a "SWIPE" pill that advances to the next slide.
export default function Carousel({ children, label, slideClassName = 'w-[86%] sm:w-[440px]' }: Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const slides = Children.toArray(children);

  useEffect(() => {
    const track = trackRef.current!;
    const onScroll = () => {
      const items = Array.from(track.children) as HTMLElement[];
      const center = track.scrollLeft + track.clientWidth / 2;
      let best = 0;
      items.forEach((el, i) => {
        if (Math.abs(el.offsetLeft + el.offsetWidth / 2 - center) < Math.abs(items[best].offsetLeft + items[best].offsetWidth / 2 - center)) best = i;
      });
      setIndex(best);
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => track.removeEventListener('scroll', onScroll);
  }, []);

  const go = (i: number) => {
    const track = trackRef.current!;
    const el = track.children[i] as HTMLElement | undefined;
    if (el) track.scrollTo({ left: el.offsetLeft - (track.clientWidth - el.offsetWidth) / 2, behavior: 'smooth' });
  };

  return (
    <div>
      <div
        ref={trackRef}
        role="region"
        aria-roledescription="carousel"
        aria-label={label}
        data-lenis-prevent-wheel
        className="no-scrollbar flex gap-5 sm:gap-8 overflow-x-auto snap-x snap-mandatory px-[7%] sm:px-[calc(50%-220px)] pb-6 pt-2"
      >
        {slides.map((slide, i) => (
          <div key={i} aria-label={`${i + 1} of ${slides.length}`} className={`snap-center shrink-0 ${slideClassName}`}>
            {slide}
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between gap-4 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="flex items-center gap-2.5 text-ink">
          {slides.map((_, i) => (
            <button key={i} type="button" className="dot" aria-current={i === index} aria-label={`Go to slide ${i + 1}`} onClick={() => go(i)} />
          ))}
        </div>
        <button type="button" className="pill pill-dark" onClick={() => go((index + 1) % slides.length)}>
          {index === slides.length - 1 ? 'Again' : 'Swipe'}
        </button>
      </div>
    </div>
  );
}
