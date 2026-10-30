import { useCallback, useEffect, useRef, useState } from 'react';
import { TRACKED_SECTIONS, type Project } from './data/content';
import { useCinematicScroll } from './hooks/useCinematicScroll';
import CinemaOverlay from './components/CinemaOverlay';
import Loader from './components/Loader';
import Header from './components/Header';
import CaseModal from './components/CaseModal';
import Toast from './components/Toast';
import ResumeGate, { downloadResume, isResumeUnlocked } from './components/ResumeGate';
import Hero from './sections/Hero';
import About from './sections/About';
import Approach from './sections/Approach';
import Work from './sections/Work';
import Impact from './sections/Impact';
import Process from './sections/Process';
import Services from './sections/Services';
import Experience from './sections/Experience';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export default function App() {
  const [started, setStarted] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [project, setProject] = useState<Project | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [toast, setToast] = useState({ text: '', visible: false });
  const toastTimer = useRef<number>();

  const { lenisRef } = useCinematicScroll(started, project !== null || resumeOpen);

  const showToast = useCallback((text: string) => {
    setToast({ text, visible: true });
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast((t) => ({ ...t, visible: false })), 2800);
  }, []);

  // Hero intro plays once the loader has gone.
  useEffect(() => {
    document.body.classList.toggle('cine-started', started);
  }, [started]);

  // Scroll-spy for the header and scene counter.
  useEffect(() => {
    const onScroll = () => {
      let current = 'hero';
      for (const id of TRACKED_SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) current = id;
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
      const offset = hash === '#hero' ? 0 : 64;
      const y = Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset);
      const lenis = lenisRef.current;
      if (lenis) {
        // A modal may have just closed in this same click; make sure scrolling is live.
        lenis.start();
        lenis.scrollTo(y, { duration: 1.8, easing: easeInOutCubic });
      } else {
        window.scrollTo({ top: y });
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [lenisRef]);

  const book = (prefill: string) => {
    setMessage(prefill);
    showToast('Added to the contact form below');
  };

  const closeModal = useCallback(() => setProject(null), []);
  const closeResume = useCallback(() => setResumeOpen(false), []);

  // Visitors fill the short form once; after that the résumé buttons download directly.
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
      <CinemaOverlay activeSection={activeSection} />
      <Toast message={toast.text} visible={toast.visible} />
      <Loader onDone={() => setStarted(true)} />

      <CaseModal project={project} onClose={closeModal} />
      <ResumeGate open={resumeOpen} onClose={closeResume} />

      <Header activeSection={activeSection} onRequestResume={requestResume} />

      <main>
        <Hero />
        <About />
        <Approach />
        <Work onOpen={setProject} />
        <Impact />
        <Process />
        <Services onBook={book} />
        <Experience onRequestResume={requestResume} />
        <Contact message={message} onMessageChange={setMessage} />
      </main>
      <Footer />
    </>
  );
}
