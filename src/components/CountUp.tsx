import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/*
 * Counts a metric like "−20%", "+60s", "15+" or "100%" up from zero (GSAP) the first time it scrolls
 * into view, ending with a small scale pop. Prefix/suffix stay fixed; reduced-motion shows the value.
 */
export default function CountUp({ value }: { value: string }) {
  const match = value.match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/);
  const numRef = useRef<HTMLSpanElement>(null);
  const wrapRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!match || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const target = parseFloat(match[2]);
    const decimals = match[2].includes('.') ? match[2].split('.')[1].length : 0;
    const counter = { v: 0 };
    numRef.current!.textContent = (0).toFixed(decimals);
    const tl = gsap.timeline({ scrollTrigger: { trigger: wrapRef.current, start: 'top 90%', once: true } });
    tl.to(counter, {
      v: target,
      duration: 2,
      ease: 'power3.out',
      onUpdate: () => {
        if (numRef.current) numRef.current.textContent = counter.v.toFixed(decimals);
      },
    }).fromTo(wrapRef.current, { scale: 0.96 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' }, '-=0.45');
    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, [value]);

  if (!match) return <span>{value}</span>;
  return (
    <span ref={wrapRef} className="inline-block origin-left" aria-label={value}>
      <span aria-hidden="true">
        {match[1]}
        <span ref={numRef}>{match[2]}</span>
        {match[3]}
      </span>
    </span>
  );
}
