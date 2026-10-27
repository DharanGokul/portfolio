import { useCallback, useEffect, useRef, useState } from 'react';
import { PROFILE, TRACKED_SECTIONS, type Project } from './data/content';
import GravityScene from './components/GravityScene';
import Loader from './components/Loader';
import Header from './components/Header';
import StudioDrawer from './components/StudioDrawer';
import CaseModal from './components/CaseModal';
import Toast from './components/Toast';
import Hero from './sections/Hero';
import WhatIDid from './sections/WhatIDid';
import Projects from './sections/Projects';
import AiLab from './sections/AiLab';
import Services from './sections/Services';
import Experience from './sections/Experience';
import Contact from './sections/Contact';

const PHOTO_KEY = 'dharan_custom_portrait_v2';
const BG_STAGES = [
  'radial-gradient(circle at 50% 35%, #FFFFFF 0%, #F1F5F9 48%, #DBEAFE 100%)',
  'radial-gradient(circle at 50% 35%, #FFFFFF 0%, #F0FDF4 48%, #DCFCE7 100%)',
  'radial-gradient(circle at 50% 35%, #FFFFFF 0%, #EEF2FF 48%, #E0E7FF 100%)',
];

const readSavedPhoto = () => {
  try {
    return localStorage.getItem(PHOTO_KEY);
  } catch {
    return null;
  }
};

// easeInOutCubic scroll used for every in-page #anchor link.
let scrollFrame = 0;
function animateScrollTo(targetY: number, duration = 950) {
  cancelAnimationFrame(scrollFrame);
  const startY = window.scrollY;
  const diff = targetY - startY;
  if (Math.abs(diff) < 2) return;
  const start = performance.now();
  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const step = (now: number) => {
    const p = Math.min(1, (now - start) / duration);
    window.scrollTo(0, startY + diff * ease(p));
    if (p < 1) scrollFrame = requestAnimationFrame(step);
  };
  scrollFrame = requestAnimationFrame(step);
}

export default function App() {
  const [ballColor, setBallColor] = useState('#2563EB');
  const [sceneReady, setSceneReady] = useState(false);
  const [started, setStarted] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [bgStage, setBgStage] = useState(0);
  const [photo, setPhoto] = useState(() => readSavedPhoto() ?? PROFILE.photo);
  const [look, setLook] = useState('cobalt');
  const [crop, setCrop] = useState<'headshot' | 'waist'>('headshot');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [project, setProject] = useState<Project | null>(null);
  const [message, setMessage] = useState('');
  const [toast, setToast] = useState({ text: '', visible: false });

  const progressRef = useRef(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const toastTimer = useRef<number>();

  const showToast = useCallback((text: string) => {
    setToast({ text, visible: true });
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast((t) => ({ ...t, visible: false })), 2800);
  }, []);

  // Scroll → 3D progress, background stage and active nav pill.
  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = (window.scrollY / maxScroll) * 3.4;
      progressRef.current = progress;
      setBgStage(progress > 1.7 ? 2 : progress > 0.75 ? 1 : 0);

      let current = 'hero';
      for (const id of TRACKED_SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 220) current = id;
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Smooth-scroll every in-page anchor.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const anchor = (e.target as HTMLElement).closest?.('a[href^="#"]');
      const hash = anchor?.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = document.querySelector(hash);
      if (!target) return;
      e.preventDefault();
      const offset = hash === '#hero' ? 0 : 84;
      animateScrollTo(Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset));
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  // Reveal-on-scroll.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );
    document.querySelectorAll('.reveal-item').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const selectColor = (color: string) => {
    setBallColor(color);
    setStarted(true);
    setDrawerOpen(false);
    showToast('Updated 3D Gravity Shader Palette');
  };

  const onPhotoFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setPhoto(result);
      try {
        localStorage.setItem(PHOTO_KEY, result);
      } catch {
        // Storage full or blocked — photo still applies for this visit.
      }
      showToast('Updated your portrait photo across the portfolio!');
    };
    reader.readAsDataURL(file);
  };

  const resetPhoto = () => {
    try {
      localStorage.removeItem(PHOTO_KEY);
    } catch {
      // ignore
    }
    setPhoto(PROFILE.photo);
    setLook('cobalt');
    setCrop('headshot');
    showToast('Restored your default studio portrait');
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      showToast(`Email copied: ${PROFILE.email}`);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const book = (prefill: string) => {
    setMessage(prefill);
    showToast('Loaded inquiry into the contact form below!');
  };

  const closeModal = useCallback(() => setProject(null), []);
  const openUpload = () => fileInputRef.current?.click();

  return (
    <>
      <div className="bg-layer" style={{ background: BG_STAGES[bgStage] }} />
      <GravityScene key={ballColor} color={ballColor} started={started} progressRef={progressRef} onReady={() => setSceneReady(true)} />

      <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={onPhotoFile} />
      <Toast message={toast.text} visible={toast.visible} />
      <Loader ready={sceneReady} onDone={() => setStarted(true)} />

      <StudioDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        ballColor={ballColor}
        onSelectColor={selectColor}
        onUploadPhoto={openUpload}
        onResetPhoto={resetPhoto}
      />
      <CaseModal project={project} onClose={closeModal} />

      <Header activeSection={activeSection} photo={photo} onOpenStudio={() => setDrawerOpen(true)} />

      <main>
        <Hero photo={photo} look={look} crop={crop} onLook={setLook} onCrop={setCrop} onSwapPhoto={openUpload} onCopyEmail={copyEmail} />
        <WhatIDid photo={photo} />
        <Projects onOpen={setProject} />
        <AiLab />
        <Services onBook={book} />
        <Experience />
        <Contact photo={photo} message={message} onMessageChange={setMessage} />
      </main>

      <footer className="relative z-10 pb-10 px-4 text-center font-mono text-[11px] text-slate-500">
        © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.headline}
      </footer>
    </>
  );
}
