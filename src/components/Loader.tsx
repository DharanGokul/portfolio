import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/content';

type Props = { ready: boolean; onDone: () => void };

export default function Loader({ ready, onDone }: Props) {
  const barRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);
  const readyRef = useRef(ready);
  const onDoneRef = useRef(onDone);
  readyRef.current = ready;
  onDoneRef.current = onDone;
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    let value = 0;
    let last = performance.now();
    let frame = 0;
    const timers: number[] = [];

    const update = () => {
      const now = performance.now();
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (!readyRef.current) value += (92 - value) * 1.7 * dt;
      else {
        value += (100 - value) * 6 * dt;
        if (value >= 99.4) value = 100;
      }

      if (barRef.current) barRef.current.style.width = `${value}%`;
      if (counterRef.current) counterRef.current.textContent = `${String(Math.floor(value)).padStart(3, '0')}%`;

      if (value >= 99.9 && readyRef.current) {
        timers.push(
          window.setTimeout(() => {
            setLeaving(true);
            timers.push(
              window.setTimeout(() => {
                setGone(true);
                onDoneRef.current();
              }, 520),
            );
          }, 140),
        );
        return;
      }
      frame = requestAnimationFrame(update);
    };
    frame = requestAnimationFrame(update);

    return () => {
      cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
    };
  }, []);

  if (gone) return null;

  return (
    <div className={`loader ${leaving ? 'leaving' : ''}`}>
      <div className="font-mono text-[11px] uppercase tracking-[0.26em] text-blue-700 font-bold text-center px-4">
        CALIBRATING PORTFOLIO · {PROFILE.name.toUpperCase()}
      </div>
      <div className="w-64 h-1.5 bg-slate-200 rounded-full overflow-hidden relative shadow-inner">
        <div ref={barRef} className="h-full bg-gradient-to-r from-blue-700 to-indigo-600 w-0" />
      </div>
      <div ref={counterRef} className="font-mono text-xs font-bold text-slate-900">
        000%
      </div>
    </div>
  );
}
