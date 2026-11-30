import { Children, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';

type Props = { children: ReactNode; label: string; slideClassName?: string };

/*
 * Horizontal scroll-snap track with dots and a "SWIPE" pill.
 * Touch and trackpads scroll it natively, a mouse can drag it, arrow keys step through it,
 * and the vertical wheel keeps scrolling the page.
 */
export default function Carousel({ children, label, slideClassName = 'w-[86vw] sm:w-[440px]' }: Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const [index, setIndex] = useState(0);
  const [dragging, setDragging] = useState(false);
  const slides = Children.toArray(children);

  const nearest = () => {
    const track = trackRef.current!;
    const items = Array.from(track.children) as HTMLElement[];
    const center = track.scrollLeft + track.clientWidth / 2;
    let best = 0;
    items.forEach((el, i) => {
      if (Math.abs(el.offsetLeft + el.offsetWidth / 2 - center) < Math.abs(items[best].offsetLeft + items[best].offsetWidth / 2 - center)) best = i;
    });
    return best;
  };

  useEffect(() => {
    const track = trackRef.current!;
    const onScroll = () => setIndex(nearest());
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => track.removeEventListener('scroll', onScroll);
  }, []);

  const go = (i: number) => {
    const track = trackRef.current!;
    const el = track.children[Math.max(0, Math.min(slides.length - 1, i))] as HTMLElement | undefined;
    if (el) track.scrollTo({ left: el.offsetLeft - (track.clientWidth - el.offsetWidth) / 2, behavior: 'smooth' });
  };

  // Mouse drag (touch and pens already scroll natively)
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    drag.current = { x: e.clientX, left: trackRef.current!.scrollLeft, moved: false };
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 4) {
      d.moved = true;
      setDragging(true);
      trackRef.current!.setPointerCapture(e.pointerId);
    }
    if (d.moved) trackRef.current!.scrollLeft = d.left - dx;
  };
  const endDrag = () => {
    const d = drag.current;
    drag.current = null;
    if (!d?.moved) return;
    setDragging(false);
    const dx = trackRef.current!.scrollLeft - d.left;
    // A deliberate flick moves at least one slide; otherwise settle on the closest one.
    const start = nearest();
    go(Math.abs(dx) > 60 && start === index ? index + Math.sign(dx) : start);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(index + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(index - 1);
    }
  };

  return (
    <div>
      <div
        ref={trackRef}
        role="region"
        aria-roledescription="carousel"
        aria-label={`${label} — use arrow keys or drag to browse`}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={(e) => dragging && e.stopPropagation()}
        className={`no-scrollbar flex gap-5 sm:gap-8 overflow-x-auto px-[7vw] sm:px-[calc(50%-220px)] pb-6 pt-2 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F4F4F2] ${
          dragging ? 'cursor-grabbing' : 'cursor-grab snap-x snap-mandatory'
        }`}
      >
        {slides.map((slide, i) => (
          <div key={i} aria-label={`${i + 1} of ${slides.length}`} className={`snap-center shrink-0 ${slideClassName}`}>
            {slide}
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between gap-4 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="flex items-center -ml-[17.5px] text-[#0A0A0A]">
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
