import { useEffect, useRef } from 'react';
import Lenis from 'lenis';

/*
 * Cinematic scroll engine:
 *  - Lenis inertial smooth scrolling (wheel + anchor links)
 *  - [data-cine] elements rise in with depth/tilt/focus and recede as they leave
 *  - [data-cine="hero"] elements dolly out with parallax (data-depth = speed)
 *  - letterbox bars + vignette that open with scroll speed (#cine-bars, #cine-vignette)
 *  - scroll progress line (#cine-progress)
 * Everything is skipped when the visitor prefers reduced motion.
 */

type Measured = { el: HTMLElement; mode: string; top: number; height: number; lag: number; depth: number };

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

export function useCinematicScroll(started: boolean, paused: boolean) {
  const lenisRef = useRef<Lenis | null>(null);
  // Smoothed scroll speed in px/frame, shared with the 3D scene.
  const velocityRef = useRef(0);
  const startedRef = useRef(started);
  startedRef.current = started;

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.documentElement.classList.toggle('cine-off', reduced);
    if (reduced) return;

    const lenis = new Lenis({ duration: 1.35, easing: easeOutExpo, wheelMultiplier: 0.9 });
    lenisRef.current = lenis;

    let items: Measured[] = [];
    let vh = window.innerHeight;
    let allowBlur = window.innerWidth >= 768;

    const measure = () => {
      vh = window.innerHeight;
      allowBlur = window.innerWidth >= 768;
      const els = Array.from(document.querySelectorAll<HTMLElement>('[data-cine]'));
      // Read untransformed layout positions.
      els.forEach((el) => {
        el.style.translate = 'none';
        el.style.scale = 'none';
        el.style.rotate = 'none';
      });
      const y = window.scrollY;
      items = els.map((el) => {
        const r = el.getBoundingClientRect();
        return {
          el,
          mode: el.dataset.cine === 'hero' && window.innerWidth < 1280 ? 'rise' : el.dataset.cine || 'rise',
          top: r.top + y,
          height: r.height,
          lag: Number(el.dataset.cineLag || 0),
          depth: Number(el.dataset.depth || 0.3),
        };
      });
      apply(y);
      lastApplied = y;
    };

    const apply = (y: number) => {
      for (const it of items) {
        const { el } = it;
        let ty: number;
        let sc: number;
        let rot: number;
        let op: number;
        let blur: number;

        if (it.mode === 'hero') {
          const p = clamp01(y / (vh * 0.9));
          ty = -y * it.depth;
          sc = 1 - p * 0.06;
          rot = 0;
          op = clamp01(1 - p * 1.15);
          blur = p * 8;
        } else {
          const topV = it.top - y + it.lag * vh * 0.06;
          const bottomV = it.top - y + it.height;
          const enter = easeOutCubic(clamp01((vh - topV) / (vh * 0.62)));
          const exit = clamp01((vh * 0.22 - bottomV) / (vh * 0.55));
          ty = (1 - enter) * 110 - exit * 70;
          sc = 0.86 + 0.14 * enter - 0.06 * exit;
          rot = -(1 - enter) * 16; // bottom edge leans away, so cards never grow past the viewport
          op = clamp01(0.1 + enter * 0.9) * (1 - exit * 0.6);
          blur = (1 - enter) * 7 + exit * 4;
        }

        el.style.translate = `0 ${ty.toFixed(1)}px`;
        el.style.scale = sc.toFixed(4);
        el.style.rotate = Math.abs(rot) > 0.05 ? `1 0 0 ${rot.toFixed(2)}deg` : 'none';
        el.style.opacity = op.toFixed(3);
        el.style.filter = allowBlur && blur > 0.15 ? `blur(${blur.toFixed(1)}px)` : '';
      }
    };

    const bars = document.getElementById('cine-bars');
    const vignette = document.getElementById('cine-vignette');
    const progressEl = document.getElementById('cine-progress');

    let lastY = window.scrollY;
    let lastApplied = -1;
    let speed = 0; // 0..1, eased
    let intro = 1; // opening letterbox, released once the loader is done
    let lastBars = -1;
    let lastTime = performance.now();
    let frame = 0;
    // Frame-rate independent easing: `rate` is the per-frame factor at 60fps.
    const ease = (rate: number, dt: number) => 1 - Math.pow(1 - rate, dt * 60);

    const tick = (time: number) => {
      lenis.raf(time);
      const dt = Math.min(0.1, Math.max(0.001, (time - lastTime) / 1000));
      lastTime = time;
      const y = window.scrollY;
      const delta = (y - lastY) / (dt * 60); // px per 60fps frame
      lastY = y;
      velocityRef.current += (delta - velocityRef.current) * ease(0.18, dt);

      if (Math.abs(y - lastApplied) > 0.25) {
        apply(y);
        lastApplied = y;
        if (progressEl) {
          const max = Math.max(1, document.documentElement.scrollHeight - vh);
          progressEl.style.transform = `scaleX(${clamp01(y / max).toFixed(4)})`;
        }
      }

      const targetSpeed = clamp01(Math.abs(velocityRef.current) / 38);
      speed += (targetSpeed - speed) * ease(targetSpeed > speed ? 0.12 : 0.05, dt);
      if (startedRef.current) intro -= intro * ease(0.035, dt);
      const barAmount = Math.max(speed, intro);
      if (Math.abs(barAmount - lastBars) > 0.002) {
        lastBars = barAmount;
        if (bars) bars.style.setProperty('--bars', barAmount.toFixed(3));
        if (vignette) vignette.style.opacity = (speed * 0.9).toFixed(3);
      }

      frame = requestAnimationFrame(tick);
    };

    measure();
    frame = requestAnimationFrame(tick);

    // Layout changes (fonts, tabs, resize) shift element positions.
    const ro = new ResizeObserver(() => measure());
    ro.observe(document.body);
    window.addEventListener('resize', measure);

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      window.removeEventListener('resize', measure);
      lenis.destroy();
      lenisRef.current = null;
      items.forEach(({ el }) => {
        el.style.translate = '';
        el.style.scale = '';
        el.style.rotate = '';
        el.style.opacity = '';
        el.style.filter = '';
      });
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (paused) lenis.stop();
    else lenis.start();
  }, [paused]);

  return { lenisRef, velocityRef };
}
