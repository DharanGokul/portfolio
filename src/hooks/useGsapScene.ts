import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/*
 * Scroll-driven GSAP layer on top of the cinematic scroll engine:
 *  - [data-split-words] headings: words rise out of a mask, line by line
 *  - [data-reveal]: soft rise + fade
 *  - [data-stagger]: children enter one after another
 *  - [data-parallax="n"]: drifts n% of its height while scrolling past
 *  - .hero-char: the hero wordmark builds letter by letter once the loader is gone
 * Nothing runs for visitors who prefer reduced motion.
 */
export function useGsapScene(started: boolean) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-split-words]').forEach((el) => {
        gsap.fromTo(
          el.querySelectorAll('.sw-inner'),
          { yPercent: 115, rotate: 5, opacity: 0 },
          {
            yPercent: 0,
            rotate: 0,
            opacity: 1,
            duration: 1.1,
            ease: 'power4.out',
            stagger: 0.06,
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.fromTo(el, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
      });

      gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((el) => {
        gsap.fromTo(
          el.children,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', stagger: 0.09, scrollTrigger: { trigger: el, start: 'top 85%', once: true } },
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        const amount = Number(el.dataset.parallax || 10);
        gsap.fromTo(el, { yPercent: amount / 2 }, { yPercent: -amount / 2, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
    });

    // Positions shift once web fonts and images settle.
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener('load', refresh);

    return () => {
      window.removeEventListener('load', refresh);
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    if (!started || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const tween = gsap.fromTo(
      '.hero-char',
      { yPercent: 120, rotate: 8, opacity: 0 },
      { yPercent: 0, rotate: 0, opacity: 1, duration: 1.2, ease: 'power4.out', stagger: 0.035, delay: 0.35 },
    );
    ScrollTrigger.refresh();
    return () => {
      tween.kill();
    };
  }, [started]);
}
