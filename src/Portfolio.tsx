import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';

// Curated Exhibition & Archive Dataset
const EXHIBITION_PROJECTS = [
  {
    id: 'integra',
    num: '01',
    title: 'INTEGRA BALANCE AI',
    subtitle: 'AI & RPA Bookkeeping SaaS Dashboard',
    role: 'Sole Designer & Front-End Engineer',
    year: '2024—2026',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=85',
    telemetryTag: 'LAZY LOAD: -20% INIT TIME · 0 REGRESSIONS',
    metrics: ['~20% Faster Load', '3 UX Bottlenecks Fixed', '4 Browsers Verified'],
    description: 'Designed the entire AI bookkeeping and automated bank reconciliation platform from scratch in Figma and coded the production front-end in HTML5, CSS3 (Bootstrap 5), and JS with zero handoff friction.',
    challenge: 'Accounting firms struggled with high-density reconciliation tables and slow page hydration, while traditional design-to-dev handoffs caused endless UI discrepancies.',
    execution: 'Conducted usability testing with accountants to eliminate 3 critical workflow bottlenecks pre-launch, created a modular Figma component system, and directly engineered the responsive front-end.'
  },
  {
    id: 'iams',
    num: '02',
    title: 'IAMS ENTERPRISE PLATFORM',
    subtitle: 'Legacy Application UI Modernization & Responsive Rebuild',
    role: 'Lead UI/UX & Front-End Architect',
    year: '2023—2024',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85',
    telemetryTag: '12+ BREAKPOINTS FIXED · BOOTSTRAP 5',
    metrics: ['12+ Breakpoints Fixed', '0 Known UI Bugs', 'Zero Downtime'],
    description: 'Diagnosed and resolved 12+ responsiveness failures in a complex legacy application UI, rebuilding the interface from the ground up using Bootstrap 5 to ensure flawless cross-device parity.',
    challenge: 'Enterprise users experienced severe layout breakage and table clipping across tablet and mobile viewports on legacy views.',
    execution: 'Conducted a comprehensive audit of all responsive breakpoints, purged legacy CSS bloat, and rebuilt the component grid in Bootstrap 5.'
  },
  {
    id: 'ics',
    num: '03',
    title: 'INTERACTIVE CONTROL SYSTEMS (ICS)',
    subtitle: 'Role-Based Enterprise Portal & Admin Dashboard',
    role: 'Sole Product Designer & Front-End Developer',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1542744094-3a31243324d0?auto=format&fit=crop&w=1200&q=85',
    telemetryTag: '3 ROLE-BASED FLOWS · 0 POST-LAUNCH BUGS',
    metrics: ['Admin / Staff / User Flows', 'Zero Layout Bugs', 'Client Praised Admin UI'],
    description: 'Designed 3 distinct role-based user flows (Admin, Staff, User) and implemented the entire front-end. Zero post-launch layout bugs reported; client praised the Admin dashboard as exact to vision.',
    challenge: 'Managing complex hierarchical permissions across Admin, Staff, and User roles without cluttering operational workflows.',
    execution: 'Mapped role-based state models in Figma, built intuitive navigation tabs, and shipped responsive front-end components.'
  },
  {
    id: 'rigroutes',
    num: '04',
    title: 'RIGROUTES LOGISTICS SUITE',
    subtitle: 'Rig Logistics Marketing Site & Web App UI',
    role: 'Lead UX/UI Designer & Front-End Developer',
    year: '2022—2023',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=85',
    telemetryTag: 'DUAL PRODUCT DELIVERY · SINGLE TIMELINE',
    metrics: ['Marketing Site + Web App', 'Shipped On Schedule', 'Unified Design Language'],
    description: 'Delivered both the high-converting marketing site and the internal web application UI for a rig logistics platform — 2 distinct products, 1 designer, shipped within a single project timeline.',
    challenge: 'Balancing public-facing brand storytelling with high-density operational logistics tracking in a unified design system.',
    execution: 'Created a scalable token library that powered both the public marketing pages and the secure internal web application.'
  },
  {
    id: 'exhale',
    num: '05',
    title: 'EXHALELENDING MORTGAGE PORTAL',
    subtitle: 'Fintech Lead-Capture Site & WordPress/Elementor Pro',
    role: 'Web Designer & Front-End Engineer',
    year: '2022',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=85',
    telemetryTag: 'LIGHTHOUSE <2.5S MOBILE LOAD',
    metrics: ['<2.5s Mobile Load', 'Custom Lead-Capture Forms', 'Elementor Pro Architecture'],
    description: 'Built mortgage services site on WordPress/Elementor Pro with custom lead-capture forms; page load time under 2.5s on mobile, validated via Lighthouse performance audits.',
    challenge: 'Optimizing heavy media and mortgage calculator widgets without sacrificing mobile conversion rates.',
    execution: 'Streamlined script loading, optimized asset compression, and configured high-converting lead capture funnels.'
  },
  {
    id: 'paisa',
    num: '06',
    title: 'PAISA EXPENSE TRACKER',
    subtitle: 'UPI-Native Personal Finance App for India',
    role: 'Product Designer (Mobile-First UX/UI)',
    year: '2026',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=85',
    telemetryTag: '8 MOBILE SCREENS · UPI MICRO-FLOWS',
    metrics: ['8 Core Screens', 'Full Component Library', 'Tap-Through Prototype'],
    description: 'High-craft mobile-first Figma UI/UX architecture tailored for high-frequency Indian UPI transactions, instant merchant tagging, and real-time budget velocity rings.',
    challenge: 'Indian users execute dozens of daily UPI micro-payments that generic Western finance apps fail to categorize effortlessly.',
    execution: 'Built an 8-screen mobile system in Figma with smart auto-categorization gestures, dark/high-contrast legibility, and an interactive tap-through prototype.'
  },
  {
    id: 'dg-system',
    num: '07',
    title: 'DG DESIGN SYSTEM',
    subtitle: 'Open-Source Figma + Tailwind Component Library',
    role: 'Design Systems Architect',
    year: '2026',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=85',
    telemetryTag: '15 COMPONENTS · GITHUB OPEN SOURCE',
    metrics: ['15 Accessible Components', 'Figma Variants + Auto-Layout', 'HTML/Tailwind Shipped'],
    description: 'Open-source design system uniting multi-variant Figma Auto-Layout components 1:1 with semantic HTML, CSS, and Tailwind CSS code published on GitHub.',
    challenge: 'Designers and front-end developers frequently waste hours reconciling naming mismatches between Figma tokens and CSS utility classes.',
    execution: 'Engineered 15 foundational components with strict token parity, WCAG keyboard focus states, and full developer usage documentation.'
  },
  {
    id: 'notion-redesign',
    num: '08',
    title: 'NOTION ONBOARDING',
    subtitle: 'Heuristic UX Teardown & Activation Redesign',
    role: 'UX Researcher & Product Designer',
    year: '2026',
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1200&q=85',
    telemetryTag: 'HEURISTIC AUDIT · BEHANCE CASE STUDY',
    metrics: ['10-Point Heuristic Audit', '3 Onboarding Flows Rebuilt', 'Annotated Rationale'],
    description: 'In-depth UX teardown documenting cognitive overload during first-time workspace creation, paired with 3 redesigned progressive-disclosure onboarding screens.',
    challenge: 'New users face blank-canvas paralysis when presented with too many database and template primitives simultaneously.',
    execution: 'Mapped user pain points against Nielsen heuristics and redesigned the 3 core activation screens in Figma with clear annotated rationale.'
  }
];

const BOTTLENECK_DATA = {
  1: {
    kicker: 'CASE 01 // INTEGRA BALANCE AI — EXPLAINABLE AI LEDGER UI',
    title: 'Inline Confidence Pill & OCR Provenance Drawer',
    method: 'Moderated Usability Testing (Accountants)',
    stack: 'Figma Auto-Layout + HTML5 / Bootstrap 5 / JS',
    outcome: '100% Auditor Trust · 3x Faster Batch Approval',
    beforeHTML: `
      <div class="p-5 rounded-2xl bg-[#0c0b09]/90 border border-[#ff3e1d]/50 space-y-4 font-mono text-xs text-[#f4f0ea]">
        <div class="flex items-center justify-between text-[#ff3e1d] font-bold">
          <span>⚠ PRE-TEST FRICTION: OPAQUE "BLACK-BOX" AI TABLE</span>
          <span>USER HESITATION: HIGH</span>
        </div>
        <div class="p-4 rounded-xl bg-[#171512] border border-white/10 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div class="text-[#f4f0ea] font-bold">TXN #9041 — AWS CLOUD SERVICES INDIA</div>
            <div class="text-[#e2d9c8]/60 text-[11px]">Amount: ₹48,200.00 · AI Category: [6120 - IT Infrastructure]</div>
          </div>
          <div class="flex items-center gap-2">
            <span class="px-2.5 py-1 rounded bg-white/5 text-[#e2d9c8]/60">Why 6120? (No Context)</span>
            <span class="px-3 py-1.5 rounded bg-[#ff3e1d]/20 text-[#ff3e1d] border border-[#ff3e1d]/40">
              Manual Check Required
            </span>
          </div>
        </div>
        <p class="text-[#e2d9c8]/75 font-sans text-xs leading-relaxed">
          <strong class="text-[#ff3e1d]">Diagnosis:</strong> During usability testing, accountants refused to click "Approve All" because the AI gave zero visibility into OCR receipt line items or historical rule confidence.
        </p>
      </div>
    `,
    afterHTML: `
      <div class="p-5 rounded-2xl bg-[#0c0b09]/95 border-2 border-[#d4ff33]/60 space-y-4 text-[#f4f0ea]">
        <div class="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
          <span class="text-[#d4ff33] font-bold">✓ DHARAN'S UX SOLUTION: EXPLAINABLE AI CONFIDENCE HUD</span>
          <span class="px-2.5 py-0.5 rounded-full bg-[#d4ff33]/15 text-[#d4ff33] border border-[#d4ff33]/30">99.2% AI MATCH</span>
        </div>
        <div class="p-4 rounded-xl bg-[#171512] border border-[#d4ff33]/30 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div class="font-display font-bold text-base text-[#f4f0ea]">AWS Cloud Services India Pvt Ltd</div>
              <div class="font-mono text-[11px] text-[#e2d9c8]/70">₹48,200.00 · Auto-Mapped → <span class="text-[#d4ff33] font-bold">GL 6120 (Cloud &amp; Hosting)</span></div>
            </div>
            <span class="px-4 py-2 rounded-xl bg-[#d4ff33] text-[#0c0b09] font-mono text-xs font-bold shadow">
              1-Click Approve ↵
            </span>
          </div>
          <div class="p-3 rounded-lg bg-[#0c0b09]/80 border border-white/10 font-mono text-[11px] grid grid-cols-1 sm:grid-cols-3 gap-2 text-[#e2d9c8]/85">
            <div><span class="text-[#d4ff33]">● OCR Source:</span> INV-2026-884 (GST Verified)</div>
            <div><span class="text-[#d4ff33]">● Past History:</span> 42/42 Identical Vendor Matches</div>
            <div><span class="text-[#d4ff33]">● Anomaly Risk:</span> 0.0% Variance</div>
          </div>
        </div>
      </div>
    `
  },
  2: {
    kicker: 'CASE 02 // INTEGRA BALANCE AI — SMART BANK RECONCILIATION',
    title: 'Split-Pane Fuzzy Match Workbench (6 Steps → 1 Click)',
    method: 'Task-Completion Time & Click-Path Audit',
    stack: 'Interactive Figma Prototype + Vanilla JS DOM Events',
    outcome: 'Eliminated 5 Modal Hops per Exception',
    beforeHTML: `
      <div class="p-5 rounded-2xl bg-[#0c0b09]/90 border border-[#ff3e1d]/50 space-y-4 font-mono text-xs text-[#f4f0ea]">
        <div class="flex items-center justify-between text-[#ff3e1d] font-bold">
          <span>⚠ PRE-TEST FRICTION: 6-STEP MODAL LABYRINTH</span>
          <span>AVG TIME: 84s / ROW</span>
        </div>
        <div class="grid grid-cols-3 gap-2 text-center">
          <div class="p-3 rounded-lg bg-[#171512] border border-white/10 text-[#e2d9c8]/70">1. Open Bank Row</div>
          <div class="p-3 rounded-lg bg-[#171512] border border-white/10 text-[#e2d9c8]/70">2. Launch Search Modal</div>
          <div class="p-3 rounded-lg bg-[#171512] border border-white/10 text-[#e2d9c8]/70">3. Filter Date Range</div>
          <div class="p-3 rounded-lg bg-[#171512] border border-white/10 text-[#e2d9c8]/70">4. Compare Tax Split</div>
          <div class="p-3 rounded-lg bg-[#171512] border border-white/10 text-[#e2d9c8]/70">5. Confirm Popup</div>
          <div class="p-3 rounded-lg bg-[#ff3e1d]/20 border border-[#ff3e1d]/40 text-[#ff3e1d]">6. Reload Table</div>
        </div>
        <p class="text-[#e2d9c8]/75 font-sans text-xs leading-relaxed">
          <strong class="text-[#ff3e1d]">Diagnosis:</strong> Users lost their scroll context every time a reconciliation modal opened, causing severe cognitive fatigue during month-end closing.
        </p>
      </div>
    `,
    afterHTML: `
      <div class="p-5 rounded-2xl bg-[#0c0b09]/95 border-2 border-[#d4ff33]/60 space-y-4 text-[#f4f0ea]">
        <div class="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
          <span class="text-[#d4ff33] font-bold">✓ DHARAN'S UX SOLUTION: INLINE SPLIT-PANE AUTO-RECONCILE</span>
          <span class="px-2.5 py-0.5 rounded-full bg-[#d4ff33]/15 text-[#d4ff33]">AVG TIME: 9s / ROW</span>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
          <div class="p-3.5 rounded-xl bg-[#171512] border border-white/15">
            <div class="text-[10px] text-[#e2d9c8]/60">BANK FEED STATEMENT</div>
            <div class="font-bold text-[#f4f0ea] mt-1">HDFC NEFT · ₹1,18,000</div>
            <div class="text-[11px] text-[#d4ff33] mt-1">Date: 14 Oct · Ref: #HDFC9921</div>
          </div>
          <div class="p-3.5 rounded-xl bg-[#171512] border border-[#d4ff33]/40">
            <div class="text-[10px] text-[#d4ff33]">AI SUGGESTED SPLIT (2 INVOICES)</div>
            <div class="font-bold text-[#f4f0ea] mt-1">INV #401 (₹1,00,000) + GST (₹18,000)</div>
            <div class="mt-2 w-full py-1.5 px-3 text-center rounded-lg bg-[#d4ff33] text-[#0c0b09] font-bold">
              Merge &amp; Reconcile [Spacebar]
            </div>
          </div>
        </div>
      </div>
    `
  },
  3: {
    kicker: 'CASE 03 // FRONT-END PERFORMANCE & LEGACY UI RESCUE',
    title: 'Lazy Hydration (-20% Load) & 20+ Breakpoint Fixes (IAMS / MADISON)',
    method: 'Chrome Lighthouse & Cross-Browser Device Lab',
    stack: 'HTML5 · Bootstrap 5 · Tailwind · Lazy Loading JS',
    outcome: '-20% Initial Load · 0 Bugs Across 4 Browsers',
    beforeHTML: `
      <div class="p-5 rounded-2xl bg-[#0c0b09]/90 border border-[#ff3e1d]/50 space-y-4 font-mono text-xs text-[#f4f0ea]">
        <div class="flex items-center justify-between text-[#ff3e1d] font-bold">
          <span>⚠ LEGACY FRICTION: RENDER-BLOCKING DOM &amp; BROKEN GRIDS</span>
          <span>20+ UI FAILURES</span>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div class="p-3.5 rounded-xl bg-[#171512] border border-[#ff3e1d]/30">
            <div class="text-[#ff3e1d] font-bold">IAMS &amp; MADISON Legacy UIs</div>
            <div class="text-[#e2d9c8]/70 text-[11px] mt-1">12+ responsiveness failures in IAMS &amp; 8+ critical mobile/tablet overflows in MADISON capital platform.</div>
          </div>
          <div class="p-3.5 rounded-xl bg-[#171512] border border-[#ff3e1d]/30">
            <div class="text-[#ff3e1d] font-bold">Unoptimized Asset Payload</div>
            <div class="text-[#e2d9c8]/70 text-[11px] mt-1">Eager-loading all dashboard widgets simultaneously spiked Time-to-Interactive on accounting laptops.</div>
          </div>
        </div>
      </div>
    `,
    afterHTML: `
      <div class="p-5 rounded-2xl bg-[#0c0b09]/95 border-2 border-[#d4ff33]/60 space-y-4 text-[#f4f0ea]">
        <div class="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
          <span class="text-[#d4ff33] font-bold">✓ DHARAN'S ENGINEERING FIX: LAZY LOADING + BOOTSTRAP 5 REBUILD</span>
          <span class="px-2.5 py-0.5 rounded-full bg-[#d4ff33]/15 text-[#d4ff33]">0 REGRESSIONS</span>
        </div>
        <div class="grid grid-cols-3 gap-2.5 font-mono text-xs">
          <div class="p-3 rounded-xl bg-[#171512] border border-[#d4ff33]/30">
            <div class="text-[10px] text-[#e2d9c8]/60">INTEGRA LOAD TIME</div>
            <div class="text-lg font-bold text-[#d4ff33] mt-0.5">-20.0%</div>
            <div class="text-[10px] text-[#e2d9c8]/60">Lazy Asset Hydration</div>
          </div>
          <div class="p-3 rounded-xl bg-[#171512] border border-[#d4ff33]/30">
            <div class="text-[10px] text-[#e2d9c8]/60">IAMS + MADISON</div>
            <div class="text-lg font-bold text-[#f4f0ea] mt-0.5">20+ Fixed</div>
            <div class="text-[10px] text-[#e2d9c8]/60">Responsive Breakpoints</div>
          </div>
          <div class="p-3 rounded-xl bg-[#171512] border border-[#d4ff33]/30">
            <div class="text-[10px] text-[#e2d9c8]/60">CROSS-BROWSER QA</div>
            <div class="text-lg font-bold text-[#d4ff33] mt-0.5">4 / 4 Pass</div>
            <div class="text-[10px] text-[#e2d9c8]/60">Chrome·Safari·FF·Edge</div>
          </div>
        </div>
      </div>
    `
  }
};

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('hero');
  const [shaderMode, setShaderMode] = useState('LIQUID');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bottleneckTab, setBottleneckTab] = useState(1);
  const [bottleneckView, setBottleneckView] = useState('after');
  const [workbenchStage, setWorkbenchStage] = useState(2);
  const [workbenchSlider, setWorkbenchSlider] = useState(55);
  const [lightboxProject, setLightboxProject] = useState(null);
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  
  // Contact Form State
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formMsg, setFormMsg] = useState('');
  const [formStatus, setFormStatus] = useState('idle');

  const canvasRef = useRef(null);
  const sculptureMeshRef = useRef(null);
  const orbitalShardsRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const rendererRef = useRef(null);
  const geomIndexRef = useRef(0);
  const mousePosRef = useRef({ x: 0, y: 0 });

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  // Three.js 3D Liquid Metal Sculpture Setup
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 9.5;
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    rendererRef.current = renderer;

    const ambientLight = new THREE.AmbientLight(0x221f1b, 1.4);
    scene.add(ambientLight);

    const vermilionLight = new THREE.PointLight(0xff3e1d, 4.5, 25);
    vermilionLight.position.set(6, 5, 5);
    scene.add(vermilionLight);

    const limeLight = new THREE.PointLight(0xd4ff33, 3.2, 25);
    limeLight.position.set(-6, -4, 4);
    scene.add(limeLight);

    const warmGoldLight = new THREE.DirectionalLight(0xf4f0ea, 1.8);
    warmGoldLight.position.set(0, 8, -5);
    scene.add(warmGoldLight);

    buildSculpture(0);

    const shardsGroup = new THREE.Group();
    const shardGeo = new THREE.OctahedronGeometry(0.18, 0);
    const shardMat = new THREE.MeshStandardMaterial({
      color: 0xff3e1d,
      metalness: 0.9,
      roughness: 0.15
    });

    for (let i = 0; i < 28; i++) {
      const shard = new THREE.Mesh(shardGeo, shardMat);
      const angle = (i / 28) * Math.PI * 2;
      const radius = 3.6 + Math.random() * 2.4;
      shard.position.set(
        Math.cos(angle) * radius,
        (Math.random() - 0.5) * 5,
        Math.sin(angle) * radius
      );
      shard.scale.setScalar(0.5 + Math.random() * 1.1);
      shardsGroup.add(shard);
    }
    scene.add(shardsGroup);
    orbitalShardsRef.current = shardsGroup;

    let animationFrameId;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      if (sculptureMeshRef.current && sculptureMeshRef.current.userData.basePositions) {
        const mesh = sculptureMeshRef.current;
        const posAttr = mesh.geometry.attributes.position;
        const arr = posAttr.array;
        const base = mesh.userData.basePositions;

        for (let i = 0; i < arr.length; i += 3) {
          const bx = base[i];
          const by = base[i + 1];
          const bz = base[i + 2];
          const wave = 0.14 * Math.sin(bx * 2.2 + elapsed * 2.1) * Math.cos(by * 2.2 + elapsed * 1.7);
          arr[i] = bx + bx * wave;
          arr[i + 1] = by + by * wave;
          arr[i + 2] = bz + bz * wave;
        }
        posAttr.needsUpdate = true;
        mesh.geometry.computeVertexNormals();

        const { x: mx, y: my } = mousePosRef.current;
        mesh.rotation.y = elapsed * 0.22 + mx * 0.55;
        mesh.rotation.x = elapsed * 0.14 + my * 0.4;
      }

      if (orbitalShardsRef.current) {
        const { x: mx } = mousePosRef.current;
        orbitalShardsRef.current.rotation.y = -elapsed * 0.12 + mx * 0.25;
        orbitalShardsRef.current.rotation.z = Math.sin(elapsed * 0.3) * 0.15;
      }

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!cameraRef.current || !rendererRef.current) return;
      cameraRef.current.aspect = window.innerWidth / window.innerHeight;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(window.innerWidth, window.innerHeight);
    };

    const handleMouseMove = (e) => {
      mousePosRef.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1
      };
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
      renderer.dispose();
    };
  }, []);

  const buildSculpture = (index) => {
    const scene = sceneRef.current;
    if (!scene) return;

    if (sculptureMeshRef.current) {
      scene.remove(sculptureMeshRef.current);
      sculptureMeshRef.current.geometry.dispose();
    }

    let geo;
    if (index === 0) {
      geo = new THREE.TorusKnotGeometry(1.75, 0.52, 140, 24, 2, 3);
      setShaderMode('LIQUID');
    } else if (index === 1) {
      geo = new THREE.IcosahedronGeometry(2.25, 24);
      setShaderMode('SPHERE');
    } else {
      geo = new THREE.TorusGeometry(2.0, 0.65, 48, 120);
      setShaderMode('TORUS');
    }

    const posAttr = geo.attributes.position;
    const basePositions = new Float32Array(posAttr.array.length);
    basePositions.set(posAttr.array);

    const mat = new THREE.MeshPhysicalMaterial({
      color: 0x1a1815,
      metalness: 0.92,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      reflectivity: 1.0
    });

    const mesh = new THREE.Mesh(geo, mat);
    mesh.userData = { basePositions };
    mesh.position.x = window.innerWidth > 1024 ? 2.2 : 0;
    scene.add(mesh);
    sculptureMeshRef.current = mesh;
  };

  const cycleShaderSculpture = () => {
    geomIndexRef.current = (geomIndexRef.current + 1) % 3;
    buildSculpture(geomIndexRef.current);
    triggerToast('Switched WebGL 3D Sculpture Geometry');
  };

  // Scrollspy & Theme Background Morph Setup
  useEffect(() => {
    let lastScroll = 0;
    const handleScrollSpy = () => {
      const st = window.pageYOffset || document.documentElement.scrollTop;
      lastScroll = st;

      const header = document.getElementById('main-header');
      if (header) {
        if (st > 40) header.classList.add('header-scrolled');
        else header.classList.remove('header-scrolled');
      }

      const sections = ['exhibition', 'ai-problem-solving', 'workbench', 'archive', 'chronicle', 'contact'];
      for (const s of sections) {
        const el = document.getElementById(s);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 240 && rect.bottom >= 200) {
            setActiveSection(s);
            break;
          }
        }
      }
      if (st < 300) setActiveSection('hero');

      const archiveSec = document.getElementById('archive');
      if (archiveSec) {
        const r = archiveSec.getBoundingClientRect();
        if (r.top <= window.innerHeight * 0.5 && r.bottom >= window.innerHeight * 0.2) {
          document.body.classList.add('theme-alabaster');
        } else {
          document.body.classList.remove('theme-alabaster');
        }
      }
    };

    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, []);

  // IST Clock in Header
  const [istTime, setIstTime] = useState('20:07:00');
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const timeStr = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Kolkata',
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      }).format(now);
      setIstTime(timeStr);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleWorkbenchSlider = (val) => {
    const v = parseInt(val, 10);
    setWorkbenchSlider(v);
    if (v < 34) setWorkbenchStage(1);
    else if (v < 68) setWorkbenchStage(2);
    else setWorkbenchStage(3);
  };

  const handleWorkbenchStageClick = (stageNum) => {
    setWorkbenchStage(stageNum);
    if (stageNum === 1) setWorkbenchSlider(15);
    else if (stageNum === 2) setWorkbenchSlider(55);
    else setWorkbenchSlider(95);
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('submitting');

    try {
      const res = await fetch('https://formspree.io/f/xlgkqrqz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: formName, email: formEmail, message: formMsg })
      });

      if (res.ok) {
        setFormStatus('success');
        triggerToast('Transmission Successful! Message sent to Dharan.');
        setFormName('');
        setFormEmail('');
        setFormMsg('');
      } else {
        setFormStatus('idle');
        triggerToast('Transmission failed. Please use direct email button.');
      }
    } catch (err) {
      setFormStatus('idle');
      triggerToast('Network error. Falling back to mailto.');
      window.location.href = `mailto:dharangokulcse143@gmail.com?subject=Portfolio Inquiry from ${formName}&body=${formMsg}`;
    }
  };

  const downloadCVSummary = () => {
    const dossier = `DHARAN GOKUL R — WEB DESIGNER · UX/UI DESIGNER · FRONT-END DEVELOPER
Location: Coimbatore, TN | Email: dharangokulcse143@gmail.com | Phone: +91 96889 44771
LinkedIn: linkedin.com/in/dharangokul | Portfolio: dharangokuldesigner.netlify.app

SUMMARY
Web Designer, UX/UI Designer, and Front-End Developer with 5+ years of sole-designer ownership across AI, fintech, and enterprise platforms, shipping 15+ end-to-end products — from user research and Figma prototyping through production HTML/CSS/JS. Increased average time-on-page by 60+ seconds across 10 websites and reduced handoff revision cycles by ~40%.

EXPERIENCE
- Web Designer (Sole Designer) @ Integra Global Solutions (Mar 2024 – Present)
  Integra Balance AI SaaS dashboard (-20% initial load time, 3 workflow bottlenecks solved pre-launch, 0 layout bugs across 4 browsers) & IAMS responsive Bootstrap 5 rebuild (12+ failures fixed).
- Web Designer & Front-End Developer @ App Innovation Technologies (Sep 2021 – Feb 2024)
  +60s session duration across 10 client websites, mentored 2 junior designers, shipped 15+ builds with 0 missed deadlines (MADISON, ICS, ExhaleLending, Premiumsafetydocs, Rigroutes).

2026 PROJECTS
- DG Design System (2026): 15-component open-source Figma + HTML/CSS/Tailwind library on GitHub.
- Paisa Expense Tracker (2026): 8-screen UPI-native personal finance mobile UI & tap-through prototype.
- Notion Onboarding Redesign (2026): Full UX heuristic teardown & 3-screen redesign on Behance.`;

    const blob = new Blob([dossier], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Dharan_Gokul_R_Portfolio_Dossier.txt';
    a.click();
    URL.revokeObjectURL(url);
    triggerToast('Downloaded Resume Dossier (.TXT)');
  };

  return (
    <div className="antialiased selection:bg-[#ff3e1d] selection:text-[#f4f0ea] bg-[#0c0b09] text-[#f4f0ea] min-h-screen relative font-sans transition-colors duration-700">
      
      {/* Tactile Film Grain Overlay */}
      <div className="fixed inset-0 w-screen h-screen pointer-events-none z-50 opacity-[0.055] bg-[url('data:image/svg+xml,%3Csvg viewBox=%270 0 200 200%27 xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cfilter id=%27noiseFilter%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%270.85%27 numOctaves=%273%27 stitchTiles=%27stitch%27/%3E%3C/filter%3E%3Crect width=%27100%25%27 height=%27100%25%27 filter=%27url(%23noiseFilter)%27/%3E%3C/svg%3E')]"></div>

      {/* Fixed WebGL Three.js Canvas */}
      <canvas ref={canvasRef} id="webgl-canvas" className="fixed top-0 left-0 w-screen h-screen z-1 pointer-events-none transition-opacity duration-600"></canvas>

      {/* Toast Notification Stack */}
      <div id="toast-container" className="fixed bottom-6 right-6 z-[150] flex flex-col gap-2 pointer-events-none">
        {toastMessage && (
          <div className="px-5 py-3 rounded-full bg-[#0c0b09] text-[#f4f0ea] border-2 border-[#d4ff33] font-mono text-xs shadow-2xl flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#d4ff33]"></span>
            <span>{toastMessage}</span>
          </div>
        )}
      </div>

      {/* ================= FLOATING ARCHITECTURAL PILL HEADER ================= */}
      <header id="main-header" className="fixed top-0 left-0 right-0 z-50 pt-3 sm:pt-4 px-3 sm:px-6 lg:px-8 pointer-events-none transition-all duration-500">
        <div className="max-w-[1540px] mx-auto">
          <div className="header-shell pointer-events-auto rounded-2xl sm:rounded-full backdrop-blur-2xl px-3.5 sm:px-5 py-2.5 flex items-center justify-between gap-3 bg-[rgba(12,11,9,0.78)] border border-[rgba(244,240,234,0.14)] shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
            
            <div className="flex items-center gap-3">
              <a href="#hero" onClick={() => setActiveSection('hero')} className="flex items-center gap-3 group">
                <div className="w-10 h-10 rounded-full bg-[#ff3e1d] text-[#f4f0ea] flex items-center justify-center font-bold text-xs tracking-tighter group-hover:bg-[#d4ff33] group-hover:text-[#0c0b09] transition-all duration-300 shadow-md shrink-0">
                  DG/R
                </div>
                <div className="leading-tight">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm sm:text-base tracking-tight font-display">Dharan Gokul R</span>
                    <span className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#d4ff33]/15 border border-[#d4ff33]/40 font-mono text-[10px] text-[#d4ff33]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#d4ff33] animate-pulse"></span>
                      AVAILABLE
                    </span>
                  </div>
                  <div className="font-mono text-[10px] opacity-65 flex items-center gap-1.5">
                    <span>COIMBATORE, IN</span>
                    <span>·</span>
                    <span>IST {istTime}</span>
                  </div>
                </div>
              </a>
            </div>

            <nav className="hidden lg:flex items-center relative p-1 rounded-full bg-white/[0.05] border border-white/10">
              {[
                { id: 'exhibition', label: 'Work (08)' },
                { id: 'ai-problem-solving', label: 'AI & Problem Solving', dot: true },
                { id: 'workbench', label: 'Craft & Code' },
                { id: 'archive', label: 'Archive' },
                { id: 'chronicle', label: 'Experience' },
                { id: 'contact', label: 'Contact' },
              ].map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setActiveSection(item.id)}
                  className={`relative z-10 px-3.5 py-1.5 rounded-full font-sans text-xs font-medium tracking-wide transition-colors ${
                    activeSection === item.id ? 'text-[#f4f0ea] font-semibold bg-white/10' : 'text-[#f4f0ea]/72 hover:text-[#f4f0ea]'
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    {item.dot && <span className="w-1.5 h-1.5 rounded-full bg-[#d4ff33]"></span>}
                    {item.label}
                  </span>
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <button
                onClick={cycleShaderSculpture}
                className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/[0.06] hover:bg-[#ff3e1d]/20 border border-white/15 hover:border-[#ff3e1d] font-mono text-[11px] transition-all"
                title="Switch 3D Geometry"
              >
                <span className="text-[#ff3e1d] font-bold">3D:</span>
                <span className="font-bold text-[#d4ff33]">{shaderMode}</span>
              </button>

              <button
                onClick={downloadCVSummary}
                className="hidden xl:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/15 hover:border-[#d4ff33] hover:text-[#d4ff33] font-mono text-[11px] transition-all"
              >
                <span>Resume</span>
              </button>

              <a
                href="#contact"
                onClick={() => setActiveSection('contact')}
                className="px-4 sm:px-5 py-2 rounded-full bg-[#ff3e1d] text-[#f4f0ea] font-display font-semibold text-xs uppercase tracking-wider hover:bg-[#d4ff33] hover:text-[#0c0b09] transition-all flex items-center gap-1.5 shadow-md"
              >
                <span>Let's Talk</span>
              </a>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-[#ff3e1d] transition-colors"
              >
                {mobileMenuOpen ? '✕' : '☰'}
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#0c0b09]/95 backdrop-blur-2xl flex flex-col justify-between pt-28 pb-10 px-6 text-[#f4f0ea]">
          <div className="space-y-2 border-b border-white/10 pb-6">
            <div className="font-mono text-[11px] text-[#d4ff33] uppercase tracking-widest">// NAVIGATION DIRECTORY</div>
            <div className="flex flex-col space-y-3 pt-2">
              {[
                { href: '#exhibition', label: '01. Selected Work', note: '(08)' },
                { href: '#ai-problem-solving', label: '02. AI & Problem Solving', note: '3 Bottlenecks Fixed' },
                { href: '#workbench', label: '03. Craft & Code', note: 'Zero Handoff' },
                { href: '#archive', label: '04. Client Archive', note: '15+ Ships' },
                { href: '#chronicle', label: '05. Experience', note: '5+ Yrs' },
                { href: '#contact', label: '06. Contact & Hire', note: '↗' },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-display font-bold text-3xl tracking-tight hover:text-[#ff3e1d] transition-colors flex items-center justify-between"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-stone-400">{item.note}</span>
                </a>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <button onClick={cycleShaderSculpture} className="px-4 py-2.5 rounded-full bg-white/10 border border-white/15 font-mono text-xs flex items-center gap-2">
                <span>Switch 3D Mode</span>
              </button>
              <button onClick={downloadCVSummary} className="px-4 py-2.5 rounded-full bg-[#d4ff33] text-[#0c0b09] font-mono text-xs font-bold flex items-center gap-2">
                <span>Download Resume (.TXT)</span>
              </button>
            </div>
            <div className="font-mono text-xs text-stone-400">
              dharangokulcse143@gmail.com · +91 96889 44771 · Coimbatore, TN
            </div>
          </div>
        </div>
      )}

      {/* ================= MAIN CONTENT ================= */}
      <main className="relative z-10">

        {/* 1. HERO SECTION */}
        <section id="hero" className="min-h-screen pt-28 sm:pt-32 pb-16 px-4 sm:px-8 flex flex-col justify-between max-w-[1600px] mx-auto relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start pt-2 border-b border-white/15 pb-6">
            <div className="lg:col-span-5 font-mono text-xs uppercase tracking-widest space-y-1 opacity-80">
              <div className="text-[#ff3e1d] font-bold">// FOLIO EDITION '26 — 5+ YEARS OWNERSHIP</div>
              <div>WEB DESIGNER · UX/UI ARCHITECT · FRONT-END DEVELOPER</div>
            </div>
            <div className="lg:col-span-4 font-sans text-sm sm:text-base opacity-85 leading-relaxed">
              Sole-designer ownership across <span className="text-[#ff3e1d] font-semibold">AI, Fintech &amp; Enterprise SaaS</span>. Shipping 15+ end-to-end products from user research &amp; Figma systems directly to production <code className="font-mono text-xs bg-white/10 px-1.5 py-0.5 rounded text-[#d4ff33]">HTML5/CSS3/Tailwind/JS</code>.
            </div>
            <div className="lg:col-span-3 flex lg:justify-end">
              <button onClick={() => setShowreelOpen(true)} className="group flex items-center gap-3 p-1.5 pr-4 rounded-full bg-[#171512] border border-white/15 hover:border-[#d4ff33] transition-all">
                <div className="w-12 h-8 rounded-full overflow-hidden relative bg-[#0c0b09]">
                  <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=300&q=80" alt="Showreel" className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-[#0c0b09]/40 flex items-center justify-center">
                    <span className="text-[#d4ff33] text-xs font-bold">▶</span>
                  </div>
                </div>
                <div className="text-left">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#d4ff33] block">MOTION SHOWREEL '26</span>
                  <span className="font-display font-semibold text-xs text-[#f4f0ea]">Interactive Reel (01:15)</span>
                </div>
              </button>
            </div>
          </div>

          <div className="my-auto py-10 lg:py-14 relative">
            <h1 className="font-display font-bold text-[clamp(2.65rem,6.8vw,6.75rem)] leading-[0.96] tracking-tight uppercase">
              <span className="block">ARCHITECTING <span className="font-serif italic font-semibold text-[#ff3e1d] lowercase tracking-normal text-[1.08em]">living</span></span>
              <span className="block pl-[2vw] sm:pl-[6vw]">DIGITAL <span className="text-transparent [-webkit-text-stroke:1.5px_rgba(244,240,234,0.35)]">SYSTEMS</span></span>
              <span className="block text-[5.8vw] sm:text-[4.6vw] lg:text-[3.8vw] mt-3 font-normal font-serif italic text-stone-300 leading-tight">
                Where <span className="text-[#d4ff33] not-italic font-display font-bold uppercase tracking-tight">Figma Craft</span> Ships as Production Code.
              </span>
            </h1>

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              <div 
                onClick={() => setLightboxProject(EXHIBITION_PROJECTS[0])}
                className="lg:col-span-5 rounded-2xl border border-white/15 bg-[#171512]/80 p-3 group cursor-pointer"
              >
                <div className="relative h-52 sm:h-60 rounded-xl overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=85" alt="Integra Balance AI" className="w-full h-full object-cover group-hover:scale-109 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c0b09] via-[#0c0b09]/30 to-transparent p-4 flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-full bg-[#0c0b09]/80 backdrop-blur-md border border-white/15 font-mono text-[10px] text-[#d4ff33] flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#d4ff33] animate-ping"></span>
                        FEATURED SHIP · 2024–PRESENT
                      </span>
                    </div>
                    <div>
                      <div className="font-mono text-[11px] text-stone-300">SOLE DESIGNER &amp; FRONT-END ENGINEER</div>
                      <div className="font-display font-bold text-xl text-[#f4f0ea] flex items-center justify-between">
                        <span>Integra Balance AI SaaS</span>
                        <span>↗</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { label: '01 / OUTPUT', val: '15+', sub: 'End-to-End Products', color: 'text-[#ff3e1d]' },
                  { label: '02 / ENGAGEMENT', val: '+60s', sub: 'Avg Time-on-Page (10 Sites)', color: 'text-[#d4ff33]' },
                  { label: '03 / VELOCITY', val: '~40%', sub: 'Fewer Handoff Cycles', color: 'text-[#ff3e1d]' },
                  { label: '04 / QUALITY', val: '0 Bugs', sub: 'WCAG & 4-Browser QA', color: 'text-[#d4ff33]' },
                ].map((stat, idx) => (
                  <div key={idx} className="p-4 sm:p-5 rounded-2xl border border-white/15 bg-[#0c0b09]/60 backdrop-blur-md">
                    <div className={`font-mono text-[10px] uppercase tracking-widest ${stat.color}`}>{stat.label}</div>
                    <div className="font-display font-extrabold text-3xl sm:text-4xl mt-1">{stat.val}</div>
                    <div className="font-mono text-[11px] opacity-70 mt-1">{stat.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 2. VELOCITY MARQUEE */}
        <section className="py-6 border-y-2 border-[#0c0b09] bg-[#ff3e1d] text-[#0c0b09] overflow-hidden relative z-20">
          <div id="velocity-marquee" className="flex whitespace-nowrap gap-10 font-display font-extrabold text-2xl sm:text-4xl uppercase tracking-tight">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex gap-10 items-center shrink-0">
                <span>SOLE DESIGNER OWNERSHIP</span>
                <span className="font-serif italic font-normal text-3xl sm:text-5xl">×</span>
                <span>FIGMA AUTO-LAYOUT &amp; DESIGN SYSTEMS</span>
                <span className="font-serif italic font-normal text-3xl sm:text-5xl">×</span>
                <span>PRODUCTION HTML5 · CSS3 · TAILWIND · REACT</span>
                <span className="font-serif italic font-normal text-3xl sm:text-5xl">×</span>
                <span>ZERO HANDOFF FRICTION</span>
                <span className="font-serif italic font-normal text-3xl sm:text-5xl">×</span>
                <span>WCAG ACCESSIBILITY &amp; LIGHTHOUSE 98+</span>
                <span className="font-serif italic font-normal text-3xl sm:text-5xl">×</span>
              </div>
            ))}
          </div>
        </section>

        {/* 3. SELECTED WORK EXHIBITION */}
        <section id="exhibition" className="py-28 px-4 sm:px-8 max-w-[1600px] mx-auto relative">
          <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="font-mono text-xs text-[#ff3e1d] uppercase tracking-widest mb-1">// CURATED EXHIBITION (01 — 08)</div>
              <h2 className="font-display font-extrabold text-4xl sm:text-6xl uppercase tracking-tight">
                SELECTED <span className="font-serif italic font-normal text-[#d4ff33] lowercase">Motion</span> WORKS
              </h2>
            </div>
            <div className="font-mono text-xs opacity-70">
              SHIPPING END-TO-END PRODUCTS ACROSS AI, FINTECH &amp; ENTERPRISE
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {EXHIBITION_PROJECTS.map((p) => (
              <article 
                key={p.id}
                onClick={() => setLightboxProject(p)}
                className="rounded-3xl border border-white/15 bg-[#171512]/90 p-5 sm:p-6 flex flex-col justify-between group cursor-pointer hover:border-[#ff3e1d] transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4 font-mono text-xs">
                    <span className="text-[#ff3e1d] font-bold">{p.num} // {p.year}</span>
                    <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-stone-300">{p.role}</span>
                  </div>

                  <div className="relative h-56 sm:h-64 rounded-2xl overflow-hidden bg-[#0c0b09] mb-6">
                    <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c0b09]/95 via-[#0c0b09]/20 to-transparent p-4 flex flex-col justify-between">
                      <div className="flex items-center justify-between">
                        <span className="px-3 py-1 rounded-full bg-[#0c0b09]/80 backdrop-blur-md border border-white/15 font-mono text-[10px] text-[#d4ff33]">
                          ● {p.telemetryTag}
                        </span>
                        <div className="w-9 h-9 rounded-full bg-[#ff3e1d] text-[#f4f0ea] flex items-center justify-center group-hover:bg-[#d4ff33] group-hover:text-[#0c0b09] transition-colors">
                          <span>↗</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-display font-extrabold text-2xl text-[#f4f0ea] group-hover:text-[#ff3e1d] transition-colors">{p.title}</h3>
                  <p className="font-serif italic text-base text-stone-300 mt-0.5">{p.subtitle}</p>
                  <p className="text-xs sm:text-sm text-stone-400 mt-3 line-clamp-2 leading-relaxed">{p.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 4. AI UX & PROBLEM-SOLVING LAB */}
        <section id="ai-problem-solving" className="py-28 px-4 sm:px-8 max-w-[1600px] mx-auto relative border-t border-white/15">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ff3e1d]/15 border border-[#ff3e1d]/40 font-mono text-xs text-[#ff3e1d]">
                <span>HUMAN-IN-THE-LOOP AI UX · USABILITY DIAGNOSTICS · LEGACY UI RESCUE</span>
              </div>
              <h2 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl uppercase tracking-tight leading-[0.94]">
                AI PRODUCT <span className="font-serif italic font-normal text-[#d4ff33] lowercase">Intelligence</span> &amp; PROBLEM SOLVING.
              </h2>
            </div>
            <div className="lg:col-span-5 text-stone-300 text-sm sm:text-base leading-relaxed">
              <p>
                Great design isn't decoration—it is <strong className="text-[#f4f0ea]">measurable friction removal</strong>. As the Sole Designer on <strong className="text-[#d4ff33]">Integra Balance AI</strong>, I ran structured usability testing sessions, diagnosed <strong className="text-[#ff3e1d]">3 critical pre-launch workflow bottlenecks</strong>, and engineered the production fixes.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-20">
            <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
              <div className="font-mono text-xs uppercase tracking-widest text-stone-400 mb-1">
                // USABILITY TESTING LAB: SELECT A DIAGNOSED BOTTLENECK (01—03)
              </div>

              {[
                { id: 1, badge: 'RESOLVED PRE-LAUNCH', title: 'Black-Box AI Distrust in Tax Categorization', desc: 'Accountants hesitated to bulk-approve AI-categorized ledger rows because they lacked visibility into GL tax code provenance.' },
                { id: 2, badge: '6 CLICKS → 1 CLICK', title: 'Multi-Modal Bank Reconciliation Fatigue', desc: 'Reconciling mismatched bank feeds against OCR invoices required 6 modal hops and manual cross-referencing.' },
                { id: 3, badge: '-20% INITIAL LOAD', title: 'DOM Freeze on 10,000+ AI Rows & Legacy UI', desc: 'Heavy RPA data payloads stalled page hydration, while legacy enterprise tools suffered 20+ responsive breakpoint failures.' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => { setBottleneckTab(tab.id); setBottleneckView('after'); }}
                  className={`text-left p-5 sm:p-6 rounded-2xl border transition-all relative overflow-hidden ${
                    bottleneckTab === tab.id ? 'border-2 border-[#ff3e1d] bg-[#171512]/95' : 'border-white/15 bg-[#171512]/50 hover:border-white/35'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-xs mb-2">
                    <span className={bottleneckTab === tab.id ? 'text-[#ff3e1d] font-bold' : 'text-stone-400 font-bold'}>BOTTLENECK 0{tab.id}</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-stone-300 text-[10px]">{tab.badge}</span>
                  </div>
                  <h3 className="font-display font-bold text-xl text-[#f4f0ea]">{tab.title}</h3>
                  <p className="text-xs sm:text-sm text-stone-400 mt-2 leading-relaxed">{tab.desc}</p>
                </button>
              ))}
            </div>

            <div className="lg:col-span-7">
              <div className="h-full rounded-3xl border-2 border-white/15 bg-[#171512]/90 p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden shadow-2xl">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/10">
                  <div>
                    <div className="font-mono text-[11px] text-[#d4ff33] uppercase tracking-widest">
                      {BOTTLENECK_DATA[bottleneckTab].kicker}
                    </div>
                    <h4 className="font-display font-bold text-xl sm:text-2xl text-[#f4f0ea] mt-0.5">
                      {BOTTLENECK_DATA[bottleneckTab].title}
                    </h4>
                  </div>

                  <div className="inline-flex items-center p-1 rounded-full bg-[#0c0b09] border border-white/15">
                    <button
                      onClick={() => setBottleneckView('before')}
                      className={`px-3.5 py-1.5 rounded-full font-mono text-xs transition-all ${
                        bottleneckView === 'before' ? 'bg-[#ff3e1d] text-[#f4f0ea] font-bold shadow' : 'text-stone-400 hover:text-[#f4f0ea]'
                      }`}
                    >
                      ✗ Before (Friction)
                    </button>
                    <button
                      onClick={() => setBottleneckView('after')}
                      className={`px-3.5 py-1.5 rounded-full font-mono text-xs transition-all ${
                        bottleneckView === 'after' ? 'bg-[#d4ff33] text-[#0c0b09] font-bold shadow' : 'text-stone-400 hover:text-[#f4f0ea]'
                      }`}
                    >
                      ✓ After (AI UX Fix)
                    </button>
                  </div>
                </div>

                <div 
                  className="my-auto py-6"
                  dangerouslySetInnerHTML={{ __html: bottleneckView === 'before' ? BOTTLENECK_DATA[bottleneckTab].beforeHTML : BOTTLENECK_DATA[bottleneckTab].afterHTML }}
                ></div>

                <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
                  <div className="p-3 rounded-xl bg-[#0c0b09]/70 border border-white/10">
                    <span className="text-[10px] text-stone-400 block">RESEARCH METHOD</span>
                    <span className="text-[#f4f0ea] font-bold">{BOTTLENECK_DATA[bottleneckTab].method}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#0c0b09]/70 border border-white/10">
                    <span className="text-[10px] text-stone-400 block">ENGINEERING STACK</span>
                    <span className="text-[#d4ff33] font-bold">{BOTTLENECK_DATA[bottleneckTab].stack}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#0c0b09]/70 border border-white/10">
                    <span className="text-[10px] text-stone-400 block">MEASURED OUTCOME</span>
                    <span className="text-[#ff3e1d] font-bold">{BOTTLENECK_DATA[bottleneckTab].outcome}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. DESIGN-TO-CODE WORKBENCH */}
        <section id="workbench" className="py-28 px-4 sm:px-8 max-w-[1600px] mx-auto relative border-t border-white/15">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="font-mono text-xs text-[#d4ff33] uppercase tracking-widest">// THE HYBRID SUPERPOWER</div>
              <h2 className="font-display font-extrabold text-4xl sm:text-6xl uppercase tracking-tight leading-[0.95]">
                ZERO HANDOFF <span className="font-serif italic font-normal text-[#ff3e1d] lowercase">Friction</span> WORKBENCH.
              </h2>
              <p className="text-stone-300 text-base leading-relaxed">
                Most teams lose 40% of their velocity translating static Figma mockups into broken front-end code. Because I own the <strong className="text-[#f4f0ea]">entire pipeline from UX research to production code</strong>, what I design in Figma is what ships.
              </p>

              <div className="space-y-3 pt-2">
                <div className="font-mono text-xs uppercase tracking-wider text-stone-400">SELECT PIPELINE STAGE OR DRAG DIAL:</div>
                <div className="grid grid-cols-3 gap-2 p-1.5 rounded-2xl bg-[#171512] border border-white/10">
                  {[
                    { num: 1, title: 'UX Blueprint' },
                    { num: 2, title: 'Figma Tokens' },
                    { num: 3, title: 'Live Code' }
                  ].map((st) => (
                    <button
                      key={st.num}
                      onClick={() => handleWorkbenchStageClick(st.num)}
                      className={`py-3 px-3 rounded-xl font-mono text-xs font-semibold transition-all text-left ${
                        workbenchStage === st.num ? 'bg-[#ff3e1d] text-[#f4f0ea]' : 'text-stone-400 hover:text-[#f4f0ea]'
                      }`}
                    >
                      <span className="block text-[10px] opacity-60">STAGE 0{st.num}</span>
                      <span>{st.title}</span>
                    </button>
                  ))}
                </div>

                <div className="pt-3">
                  <div className="flex justify-between font-mono text-[11px] text-stone-400 mb-1.5">
                    <span>WIREFRAME RESEARCH</span>
                    <span>FIGMA AUTO-LAYOUT</span>
                    <span>PRODUCTION DOM</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="100"
                    value={workbenchSlider}
                    onChange={(e) => handleWorkbenchSlider(e.target.value)}
                    className="w-full accent-[#ff3e1d] h-2 bg-[#171512] rounded-lg cursor-pointer"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-3xl border-2 border-white/15 bg-[#171512]/90 p-6 sm:p-10 relative overflow-hidden shadow-2xl min-h-[460px] flex flex-col justify-between">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#ff3e1d]"></span>
                    <span className="w-3 h-3 rounded-full bg-[#d4ff33]"></span>
                    <span className="font-mono text-xs text-stone-300 ml-2">Integra_Reconcile_Card.fig → .tsx</span>
                  </div>
                  <span className="px-3 py-1 rounded-full font-mono text-[11px] bg-[#ff3e1d]/20 text-[#ff3e1d] border border-[#ff3e1d]/40">
                    {workbenchStage === 1 ? 'STAGE 01 // UX RESEARCH' : workbenchStage === 2 ? 'STAGE 02 // FIGMA SPEC' : 'STAGE 03 // LIVE CODE'}
                  </span>
                </div>

                <div className="my-auto py-6">
                  {workbenchStage === 1 && (
                    <div className="p-6 rounded-2xl border-2 border-dashed border-stone-500/40 bg-[#0c0b09]/60 space-y-4 font-mono text-alabaster">
                      <div className="flex justify-between text-xs text-stone-400">
                        <span>[WIREFRAME_BLOCK: AI_BANK_RECONCILE]</span>
                        <span>USABILITY SESSION #03</span>
                      </div>
                      <div className="h-8 w-2/3 bg-white/10 rounded animate-pulse"></div>
                      <div className="grid grid-cols-3 gap-3">
                        <div className="h-20 border border-dashed border-stone-500/30 rounded-xl p-3 flex flex-col justify-between">
                          <span className="text-[10px] text-[#ff3e1d]">BOTTLENECK #1 FIXED</span>
                          <span className="text-xs">1-Click Batch Match</span>
                        </div>
                        <div className="h-20 border border-dashed border-stone-500/30 rounded-xl p-3 flex flex-col justify-between">
                          <span className="text-[10px] text-[#d4ff33]">BOTTLENECK #2 FIXED</span>
                          <span className="text-xs">Inline Exception Flag</span>
                        </div>
                        <div className="h-20 border border-dashed border-stone-500/30 rounded-xl p-3 flex flex-col justify-between">
                          <span className="text-[10px] text-[#ff3e1d]">BOTTLENECK #3 FIXED</span>
                          <span className="text-xs">Keyboard Shortcut Nav</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {workbenchStage === 2 && (
                    <div className="p-6 rounded-2xl border-2 border-[#ff3e1d] bg-[#0c0b09]/90 relative space-y-5 text-alabaster">
                      <span className="absolute -top-3 left-4 px-2 py-0.5 bg-[#ff3e1d] text-[#f4f0ea] font-mono text-[10px] font-bold">
                        ❖ Component / AI-Reconcile-Card · Padding: 24px
                      </span>
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="font-mono text-[11px] text-[#ff3e1d]">$text-accent-vermilion</span>
                          <h4 className="font-display font-bold text-xl text-[#f4f0ea]">Automated Ledger Categorisation</h4>
                        </div>
                        <span className="px-3 py-1 rounded-full bg-[#d4ff33]/20 text-[#d4ff33] border border-[#d4ff33]/40 font-mono text-xs">99.4% Confidence</span>
                      </div>
                      <div className="grid grid-cols-3 gap-3 font-mono text-xs">
                        <div className="p-3 rounded-xl bg-white/5 border border-[#ff3e1d]/40">
                          <div className="text-[10px] text-stone-400">MATCHED TXNS</div>
                          <div className="text-lg font-bold text-[#f4f0ea] mt-1">1,428</div>
                        </div>
                        <div className="p-3 rounded-xl bg-white/5 border border-[#ff3e1d]/40">
                          <div className="text-[10px] text-stone-400">LOAD DELTA</div>
                          <div className="text-lg font-bold text-[#d4ff33] mt-1">-20.4%</div>
                        </div>
                        <div className="p-3 rounded-xl bg-white/5 border border-[#ff3e1d]/40">
                          <div className="text-[10px] text-stone-400">WCAG SCORE</div>
                          <div className="text-lg font-bold text-[#f4f0ea] mt-1">AA Pass</div>
                        </div>
                      </div>
                    </div>
                  )}

                  {workbenchStage === 3 && (
                    <div className="space-y-4 text-alabaster">
                      <pre className="p-4 rounded-2xl bg-[#0c0b09] border border-[#d4ff33]/30 font-mono text-xs text-stone-300 overflow-x-auto leading-relaxed"><code>{`<article class="dg-card lazy-hydrate" aria-label="Integra AI Reconcile">
  <header class="flex justify-between items-center gap-4">
    <h4 class="font-display text-xl">Batch #842 Ready</h4>
    <button onclick="commitBatch()" class="dg-btn-lime">Approve 142 Txns</button>
  </header>
</article>`}</code></pre>
                      <div className="p-4 rounded-2xl bg-gradient-to-r from-[#ff3e1d]/20 via-[#171512] to-[#d4ff33]/20 border border-[#d4ff33]/40 flex items-center justify-between">
                        <div>
                          <div className="font-display font-bold text-base text-[#f4f0ea]">Live Rendered Production Component</div>
                          <div className="font-mono text-xs text-stone-300">Zero handoff drift · Interactive state ready</div>
                        </div>
                        <button onClick={() => triggerToast('Batch #842 Reconciled! 0 Layout Bugs.')} className="px-4 py-2.5 rounded-xl bg-[#d4ff33] text-[#0c0b09] font-mono text-xs font-bold">
                          Approve 142 Txns →
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-stone-400">
                  <span>Spacing: 24px ($space-6) · Contrast: AAA (14.2:1)</span>
                  <button onClick={() => triggerToast('Copied Production Component Markup!')} className="text-[#d4ff33] hover:underline flex items-center gap-1">
                    Copy Production Markup
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. CLIENT ARCHIVE */}
        <section id="archive" className="py-28 px-4 sm:px-8 max-w-[1600px] mx-auto relative">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 border-b border-current pb-8 gap-6 opacity-90">
            <div>
              <div className="font-mono text-xs text-[#ff3e1d] uppercase tracking-widest mb-2">// COMPLETE CLIENT &amp; PRODUCT INDEX</div>
              <h2 className="font-display font-extrabold text-4xl sm:text-6xl uppercase tracking-tight">
                SHIPPED <span className="font-serif italic font-normal text-[#ff3e1d] lowercase">Archive</span> &amp; IMPACT
              </h2>
            </div>
            <p className="font-mono text-xs uppercase tracking-wider opacity-75 max-w-sm">
              CLICK ANY ARCHIVE ROW TO INSPECT DEEP-DIVE CASE STUDY &amp; METRICS
            </p>
          </div>

          <div className="divide-y divide-current border-b border-current">
            {EXHIBITION_PROJECTS.map((p) => (
              <div
                key={p.id}
                onClick={() => setLightboxProject(p)}
                className="py-6 sm:py-8 px-3 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center hover:bg-[#ff3e1d] hover:text-[#f4f0ea] transition-all duration-300 cursor-pointer group rounded-xl"
              >
                <div className="lg:col-span-1 font-mono text-xs opacity-60 group-hover:opacity-100">{p.num}/</div>
                <div className="lg:col-span-4 font-display font-extrabold text-2xl sm:text-3xl tracking-tight">{p.title}</div>
                <div className="lg:col-span-3 font-serif italic text-lg sm:text-xl opacity-80 group-hover:opacity-100">{p.subtitle}</div>
                <div className="lg:col-span-3 font-mono text-xs opacity-75 group-hover:opacity-100">{p.metrics[0]} · {p.metrics[1]}</div>
                <div className="lg:col-span-1 flex lg:justify-end">
                  <span>↗</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 7. EXPERIENCE CHRONICLE */}
        <section id="chronicle" className="py-28 px-4 sm:px-8 max-w-[1600px] mx-auto relative border-t border-white/15">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28 space-y-6">
                <div className="font-mono text-xs text-[#ff3e1d] uppercase tracking-widest">// CAREER CHRONICLE</div>
                <h2 className="font-display font-extrabold text-4xl sm:text-5xl uppercase tracking-tight leading-none">
                  5+ YEARS OF <span className="font-serif italic font-normal text-[#d4ff33] lowercase">End-to-End</span> OWNERSHIP.
                </h2>
                <p className="text-sm opacity-80 leading-relaxed">
                  From leading agency design teams and shipping 15+ client builds with zero missed deadlines, to serving as the Sole Product &amp; Front-End Designer for an AI bookkeeping SaaS platform.
                </p>
                <div className="pt-2">
                  <button onClick={downloadCVSummary} className="px-6 py-3.5 rounded-full bg-[#ff3e1d] text-[#f4f0ea] font-display font-bold text-xs uppercase tracking-wider hover:bg-[#d4ff33] hover:text-[#0c0b09] transition-all inline-flex items-center gap-2">
                    <span>Download Full Resume Dossier (.TXT)</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-12">
              <div className="p-6 sm:p-10 rounded-3xl border border-white/15 bg-[#171512]/40 backdrop-blur-md space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                  <span className="font-mono text-xs px-3 py-1 rounded-full bg-[#ff3e1d] text-[#f4f0ea] font-semibold">MAR 2024 — PRESENT</span>
                  <span className="font-mono text-xs opacity-70">COIMBATORE, TN · SOLE DESIGNER</span>
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-2xl sm:text-4xl">Integra Global Solutions</h3>
                  <p className="font-serif italic text-xl sm:text-2xl text-[#ff3e1d] mt-1">Web Designer (Sole Designer) — AI &amp; RPA Bookkeeping SaaS</p>
                </div>
                <ul className="space-y-3 text-sm sm:text-base opacity-90 leading-relaxed">
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-xs text-[#d4ff33] mt-1">01/</span>
                    <span><strong>Sole End-to-End Ownership:</strong> Applied design thinking from user research, personas, and wireframes through Figma component libraries, usability testing, and production front-end code with zero handoff dependency.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-xs text-[#d4ff33] mt-1">02/</span>
                    <span><strong>~20% Faster Initial Load &amp; ~40% Fewer Revisions:</strong> Engineered front-end screens using HTML5, CSS3 (Bootstrap 5), and JavaScript with lazy loading; eliminated traditional designer-to-dev handoff friction.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-xs text-[#d4ff33] mt-1">03/</span>
                    <span><strong>Usability Testing &amp; Legacy IAMS Rebuild:</strong> Resolved 3 critical accounting workflow bottlenecks pre-launch and rebuilt the legacy IAMS interface in Bootstrap 5, fixing 12+ cross-device responsiveness failures.</span>
                  </li>
                </ul>
              </div>

              <div className="p-6 sm:p-10 rounded-3xl border border-white/15 bg-[#171512]/40 backdrop-blur-md space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                  <span className="font-mono text-xs px-3 py-1 rounded-full bg-[#d4ff33] text-[#0c0b09] font-semibold">SEP 2021 — FEB 2024</span>
                  <span className="font-mono text-xs opacity-70">COIMBATORE, TN · DESIGN LEAD &amp; FRONT-END</span>
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-2xl sm:text-4xl">App Innovation Technologies</h3>
                  <p className="font-serif italic text-xl sm:text-2xl text-[#d4ff33] mt-1">Web Designer &amp; Front-End Developer — Digital Product Agency</p>
                </div>
                <ul className="space-y-3 text-sm sm:text-base opacity-90 leading-relaxed">
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-xs text-[#ff3e1d] mt-1">01/</span>
                    <span><strong>+60s Session Duration Across 10 Websites:</strong> Conducted A/B testing, image optimization, and render-blocking script audits measured via Google Analytics before/after cohorts.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-xs text-[#ff3e1d] mt-1">02/</span>
                    <span><strong>Mentored 2 Junior Designers &amp; 100% On-Time Delivery:</strong> Led weekly design critiques, built a shared Figma component library, and shipped 15+ custom WordPress/HTML builds (Elementor Pro, Divi, WP Bakery, WooCommerce + Stripe/PayPal) with zero missed deadlines across 2.5 years.</span>
                  </li>
                </ul>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 rounded-3xl border border-white/15 bg-[#171512]/40">
                  <div className="font-mono text-xs text-[#ff3e1d] uppercase mb-2">// EDUCATION · GRADUATED 2020</div>
                  <h4 className="font-display font-bold text-xl">B.E., Computer Science &amp; Engineering</h4>
                  <p className="text-sm opacity-75 mt-1">Velalar College of Engineering and Technology, Erode, Tamil Nadu</p>
                </div>
                <div className="p-6 rounded-3xl border border-white/15 bg-[#171512]/40">
                  <div className="font-mono text-xs text-[#d4ff33] uppercase mb-2">// INDUSTRY CERTIFICATIONS</div>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <span className="text-[#ff3e1d] font-bold">✓</span>
                      <span><strong>Google:</strong> Foundations of User Experience (UX) Design</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-[#d4ff33] font-bold">✓</span>
                      <span><strong>ETS Academy:</strong> Certified Web Designer</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. CONTACT & HIRE CONSOLE */}
        <section id="contact" className="py-28 px-4 sm:px-8 max-w-[1600px] mx-auto relative border-t border-white/15">
          <div className="rounded-[32px] bg-[#171512] border-2 border-white/15 p-8 sm:p-16 relative overflow-hidden">
            <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-[#ff3e1d]/20 blur-[120px] pointer-events-none"></div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#d4ff33]/15 border border-[#d4ff33]/40 font-mono text-xs text-[#d4ff33]">
                  <span className="w-2 h-2 rounded-full bg-[#d4ff33] animate-ping"></span>
                  <span>OPEN FOR SENIOR PRODUCT DESIGN &amp; UI ENGINEERING ROLES</span>
                </div>
                <h2 className="font-display font-extrabold text-4xl sm:text-7xl uppercase tracking-tighter leading-[0.92] text-[#f4f0ea]">
                  READY TO SHIP <span className="font-serif italic font-normal text-[#ff3e1d] lowercase">Without</span> FRICTION?
                </h2>
                <div className="flex flex-wrap gap-3 pt-4">
                  <button onClick={() => { navigator.clipboard.writeText('dharangokulcse143@gmail.com'); triggerToast('Copied email to clipboard!'); }} className="px-6 py-4 rounded-full bg-[#f4f0ea] text-[#0c0b09] font-mono text-xs sm:text-sm font-semibold hover:bg-[#d4ff33] transition-all flex items-center gap-2">
                    <span>dharangokulcse143@gmail.com</span>
                  </button>
                  <a href="tel:+919688944771" className="px-6 py-4 rounded-full border border-white/20 text-[#f4f0ea] font-mono text-xs sm:text-sm hover:border-[#ff3e1d] hover:text-[#ff3e1d] transition-all flex items-center gap-2">
                    <span>+91 96889 44771</span>
                  </a>
                  <a href="https://linkedin.com/in/dharangokul" target="_blank" rel="noopener noreferrer" className="px-5 py-4 rounded-full border border-white/20 text-[#f4f0ea] font-mono text-xs sm:text-sm hover:border-[#d4ff33] hover:text-[#d4ff33] transition-all">
                    LinkedIn ↗
                  </a>
                  <a href="https://dharangokuldesigner.netlify.app" target="_blank" rel="noopener noreferrer" className="px-5 py-4 rounded-full border border-white/20 text-[#f4f0ea] font-mono text-xs sm:text-sm hover:border-[#d4ff33] hover:text-[#d4ff33] transition-all">
                    Live Netlify ↗
                  </a>
                </div>
              </div>

              {/* Formspree Functional Form */}
              <div className="lg:col-span-5">
                <form onSubmit={handleContactSubmit} className="p-6 sm:p-8 rounded-2xl bg-[#0c0b09]/90 border border-white/15 space-y-4">
                  <div className="font-mono text-xs text-[#ff3e1d] uppercase tracking-widest">// DIRECT DISPATCH CONSOLE</div>
                  
                  {formStatus === 'success' ? (
                    <div className="py-12 text-center space-y-3">
                      <div className="w-12 h-12 rounded-full bg-[#d4ff33] text-[#0c0b09] flex items-center justify-center mx-auto font-bold">
                        ✓
                      </div>
                      <div className="font-display font-bold text-xl text-[#f4f0ea]">Transmission Successful</div>
                      <p className="font-mono text-xs text-stone-400">Message dispatched to Dharan Gokul R at dharangokulcse143@gmail.com</p>
                      <button type="button" onClick={() => setFormStatus('idle')} className="mt-4 px-4 py-2 rounded-xl bg-white/10 font-mono text-xs text-[#f4f0ea]">
                        Send Another Inquiry
                      </button>
                    </div>
                  ) : (
                    <>
                      <div>
                        <label className="block font-mono text-[11px] text-stone-400 mb-1" htmlFor="hire-name">YOUR NAME &amp; ORGANIZATION</label>
                        <input
                          id="hire-name"
                          type="text"
                          required
                          value={formName}
                          onChange={(e) => setFormName(e.target.value)}
                          placeholder="e.g. Ananya Rao — VP Product"
                          className="w-full px-4 py-3 rounded-xl bg-[#171512] border border-white/15 text-[#f4f0ea] text-sm focus:outline-none focus:border-[#ff3e1d]"
                        />
                      </div>
                      <div>
                        <label className="block font-mono text-[11px] text-stone-400 mb-1" htmlFor="hire-email">WORK EMAIL</label>
                        <input
                          id="hire-email"
                          type="email"
                          required
                          value={formEmail}
                          onChange={(e) => setFormEmail(e.target.value)}
                          placeholder="ananya@company.com"
                          className="w-full px-4 py-3 rounded-xl bg-[#171512] border border-white/15 text-[#f4f0ea] text-sm focus:outline-none focus:border-[#ff3e1d]"
                        />
                      </div>
                      <div>
                        <label className="block font-mono text-[11px] text-stone-400 mb-1" htmlFor="hire-msg">ROLE OR PROJECT BRIEF</label>
                        <textarea
                          id="hire-msg"
                          rows={3}
                          required
                          value={formMsg}
                          onChange={(e) => setFormMsg(e.target.value)}
                          placeholder="Looking for a Senior UX/UI Designer & Front-End Engineer..."
                          className="w-full px-4 py-3 rounded-xl bg-[#171512] border border-white/15 text-[#f4f0ea] text-sm focus:outline-none focus:border-[#ff3e1d]"
                        ></textarea>
                      </div>
                      <button
                        type="submit"
                        disabled={formStatus === 'submitting'}
                        className="w-full py-4 rounded-xl bg-[#ff3e1d] text-[#f4f0ea] font-display font-extrabold text-sm uppercase tracking-wider hover:bg-[#d4ff33] hover:text-[#0c0b09] transition-all flex items-center justify-center gap-2"
                      >
                        <span>{formStatus === 'submitting' ? 'Transmitting Telemetry...' : 'Transmit Direct Message'}</span>
                      </button>
                    </>
                  )}
                </form>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs opacity-60">
            <div>© 2026 DHARAN GOKUL R · REACT KINETIC EDITION</div>
            <div>DESIGNED &amp; ENGINEERED WITH REACT, THREE.JS &amp; TAILWIND CSS</div>
          </div>
        </section>

      </main>

      {/* ================= LIGHTBOX MODAL ================= */}
      {lightboxProject && (
        <div className="fixed inset-0 z-[180] flex items-center justify-center p-4 sm:p-8 bg-[#0c0b09]/90 backdrop-blur-xl">
          <div className="max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-3xl bg-[#171512] border-2 border-white/20 p-6 sm:p-10 relative text-[#f4f0ea] shadow-2xl">
            <button
              onClick={() => setLightboxProject(null)}
              className="sticky top-2 float-right w-11 h-11 rounded-full bg-[#ff3e1d] text-[#f4f0ea] flex items-center justify-center hover:bg-[#d4ff33] hover:text-[#0c0b09] transition-colors z-20"
            >
              ✕
            </button>
            <div className="space-y-6">
              <div className="font-mono text-xs text-[#ff3e1d] uppercase tracking-widest">{lightboxProject.num} // {lightboxProject.role} · {lightboxProject.year}</div>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl uppercase tracking-tight">{lightboxProject.title}</h2>
              <p className="font-serif italic text-2xl text-stone-300">{lightboxProject.subtitle}</p>

              <div className="relative h-64 sm:h-80 rounded-2xl overflow-hidden border border-white/15">
                <img src={lightboxProject.image} alt={lightboxProject.title} className="w-full h-full object-cover" />
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
                  {lightboxProject.metrics.map((m, idx) => (
                    <span key={idx} className="px-3 py-1.5 rounded-full bg-[#0c0b09]/90 border border-[#d4ff33]/40 font-mono text-xs text-[#d4ff33]">✓ {m}</span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="p-5 rounded-2xl bg-[#0c0b09]/80 border border-white/10">
                  <div className="font-mono text-xs text-[#ff3e1d] uppercase mb-2">// THE FRICTION &amp; PROBLEM</div>
                  <p className="text-sm text-stone-300 leading-relaxed">{lightboxProject.challenge}</p>
                </div>
                <div className="p-5 rounded-2xl bg-[#0c0b09]/80 border border-[#d4ff33]/30">
                  <div className="font-mono text-xs text-[#d4ff33] uppercase mb-2">// DESIGN-TO-CODE EXECUTION</div>
                  <p className="text-sm text-stone-300 leading-relaxed">{lightboxProject.execution}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= SHOWREEL MODAL ================= */}
      {showreelOpen && (
        <div className="fixed inset-0 z-[180] flex items-center justify-center p-4 sm:p-8 bg-[#0c0b09]/90 backdrop-blur-xl">
          <div className="max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-3xl bg-[#171512] border-2 border-white/20 p-6 sm:p-10 relative text-[#f4f0ea] shadow-2xl">
            <button
              onClick={() => setShowreelOpen(false)}
              className="sticky top-2 float-right w-11 h-11 rounded-full bg-[#ff3e1d] text-[#f4f0ea] flex items-center justify-center hover:bg-[#d4ff33] hover:text-[#0c0b09] transition-colors z-20"
            >
              ✕
            </button>
            <div className="space-y-6">
              <div className="font-mono text-xs text-[#d4ff33] uppercase tracking-widest">// INTERACTIVE MOTION REEL — 2021 TO 2026</div>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl uppercase">DESIGN-TO-CODE <span className="font-serif italic font-normal text-[#ff3e1d] lowercase">Anthology</span></h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {EXHIBITION_PROJECTS.slice(0, 3).map((p) => (
                  <div key={p.id} onClick={() => { setShowreelOpen(false); setLightboxProject(p); }} className="rounded-2xl overflow-hidden border border-white/15 bg-[#0c0b09] cursor-pointer group">
                    <div className="h-40 overflow-hidden">
                      <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div className="p-4">
                      <div className="font-mono text-[10px] text-[#d4ff33]">{p.num} / {p.year}</div>
                      <div className="font-display font-bold text-base mt-1">{p.title}</div>
                      <div className="font-mono text-xs text-stone-400 mt-1">{p.metrics[0]}</div>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-sm text-stone-300 leading-relaxed">
                Click any featured production reel above to inspect the full UX research, Figma component architecture, and front-end engineering metrics.
              </p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}