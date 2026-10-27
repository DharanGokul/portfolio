import { useCallback, useEffect, useRef, useState } from 'react';
import { PROFILE, TRACKED_SECTIONS, type Project } from './data/content';
import { useCinematicScroll } from './hooks/useCinematicScroll';
import GravityScene from './components/GravityScene';
import CinemaOverlay from './components/CinemaOverlay';
import Loader from './components/Loader';
import Header from './components/Header';
import StudioDrawer from './components/StudioDrawer';
import CaseModal from './components/CaseModal';
import Toast from './components/Toast';
import ResumeGate, { downloadResume, isResumeUnlocked } from './components/ResumeGate';
import Hero from './sections/Hero';
import WhatIDid from './sections/WhatIDid';
import Projects from './sections/Projects';
import AiLab from './sections/AiLab';
import Services from './sections/Services';
import Experience from './sections/Experience';
import Contact from './sections/Contact';

const BG_STAGES = [
  'radial-gradient(circle at 50% 35%, #FFFFFF 0%, #F1F5F9 48%, #DBEAFE 100%)',
  'radial-gradient(circle at 50% 35%, #FFFFFF 0%, #F0FDF4 48%, #DCFCE7 100%)',
  'radial-gradient(circle at 50% 35%, #FFFFFF 0%, #EEF2FF 48%, #E0E7FF 100%)',
];

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export default function App() {
  const [ballColor, setBallColor] = useState('#2563EB');
  const [sceneReady, setSceneReady] = useState(false);
  const [started, setStarted] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [bgStage, setBgStage] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [project, setProject] = useState<Project | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [toast, setToast] = useState({ text: '', visible: false });

  const progressRef = useRef(0);
  const toastTimer = useRef<number>();
  const { lenisRef, velocityRef } = useCinematicScroll(started, drawerOpen || project !== null || resumeOpen);

  const showToast = useCallback((text: string) => {
    setToast({ text, visible: true });
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast((t) => ({ ...t, visible: false })), 2800);
  }, []);

  // Hero intro plays once the loader has gone.
  useEffect(() => {
    document.body.classList.toggle('cine-started', started);
  }, [started]);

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

  // Glide to in-page anchors.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const anchor = (e.target as HTMLElement).closest?.('a[href^="#"]');
      const hash = anchor?.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = document.querySelector<HTMLElement>(hash);
      if (!target) return;
      e.preventDefault();
      const offset = hash === '#hero' ? 0 : 84;
      const y = Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset);
      const lenis = lenisRef.current;
      if (lenis) {
        // A modal/drawer may have just closed in this same click; make sure scrolling is live.
        lenis.start();
        lenis.scrollTo(y, { duration: 1.8, easing: easeInOutCubic });
      } else {
        window.scrollTo({ top: y });
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [lenisRef]);

  const selectColor = (color: string) => {
    setBallColor(color);
    setStarted(true);
    setDrawerOpen(false);
    showToast('Updated 3D Gravity Shader Palette');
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
  const closeResume = useCallback(() => setResumeOpen(false), []);

  // Visitors fill the short form once; after that the CV buttons download directly.
  const requestResume = () => {
    if (isResumeUnlocked()) {
      downloadResume();
      showToast('Downloading résumé…');
    } else {
      setResumeOpen(true);
    }
  };

  return (
    <>
      <div className="bg-layer" style={{ background: BG_STAGES[bgStage] }} />
      <GravityScene
        key={ballColor}
        color={ballColor}
        started={started}
        progressRef={progressRef}
        velocityRef={velocityRef}
        onReady={() => setSceneReady(true)}
      />
      <CinemaOverlay activeSection={activeSection} />

      <Toast message={toast.text} visible={toast.visible} />
      <Loader ready={sceneReady} onDone={() => setStarted(true)} />

      <StudioDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} ballColor={ballColor} onSelectColor={selectColor} />
      <CaseModal project={project} onClose={closeModal} />
      <ResumeGate open={resumeOpen} onClose={closeResume} />

      <Header activeSection={activeSection} onOpenStudio={() => setDrawerOpen(true)} onRequestResume={requestResume} />

      <main>
        <Hero onCopyEmail={copyEmail} />
        <WhatIDid />
        <Projects onOpen={setProject} />
        <AiLab />
        <Services onBook={book} />
        <Experience onRequestResume={requestResume} />
        <Contact message={message} onMessageChange={setMessage} />
      </main>

      <footer className="relative z-10 pb-10 px-4 text-center font-mono text-[11px] text-slate-500">
        © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.headline}
      </footer>
    </>
  );
}
