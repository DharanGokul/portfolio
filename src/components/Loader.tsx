import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/content';

// Minimal opening card: wordmark + counter. Finishes once fonts are ready (min ~1.1s).
export default function Loader({ onDone }: { onDone: () => void }) {
  const counterRef = useRef<HTMLSpanElement>(null);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    let ready = false;
    let value = 0;
    let last = performance.now();
    let frame = 0;
    const timers: number[] = [];
    const minTime = window.setTimeout(() => {
      (document.fonts?.ready ?? Promise.resolve()).then(() => (ready = true));
    }, 900);
    timers.push(minTime);

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      value += ((ready ? 100 : 90) - value) * (ready ? 7 : 2.2) * dt;
      if (counterRef.current) counterRef.current.textContent = String(Math.floor(value)).padStart(3, '0');
      if (ready && value > 99.5) {
        if (counterRef.current) counterRef.current.textContent = '100';
        timers.push(
          window.setTimeout(() => {
            setLeaving(true);
            timers.push(
              window.setTimeout(() => {
                setGone(true);
                onDoneRef.current();
              }, 600),
            );
          }, 150),
        );
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
    };
  }, []);

  if (gone) return null;
  return (
    <div className={`loader ${leaving ? 'leaving' : ''}`} aria-hidden="true">
      <div className="wordmark text-4xl sm:text-6xl text-[#0A0A0A]">{PROFILE.wordmark}</div>
      <div className="flex items-center gap-6 label text-[#6B6B6B]">
        <span>Loading</span>
        <span ref={counterRef} className="tabular-nums text-[#0A0A0A]">
          000
        </span>
      </div>
    </div>
  );
}
