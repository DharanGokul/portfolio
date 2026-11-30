import type { ReactNode } from 'react';

/*
 * Monochrome mini-interfaces for each project, drawn in code so they always load and match the
 * design system. Bars stand in for text; only figures from the résumé appear as real numbers.
 */

const Bar = ({ w, className = 'bg-white/20' }: { w: string; className?: string }) => <span className={`block h-1.5 rounded-full ${className}`} style={{ width: w }} />;

function Window({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-xl border border-white/12 bg-[#151515] shadow-[0_20px_40px_-12px_rgba(0,0,0,0.8)] overflow-hidden ${className}`}>
      <div className="flex gap-1 px-3 py-2 border-b border-white/8" aria-hidden="true">
        <span className="w-1.5 h-1.5 rounded-full bg-white/30" />
        <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
        <span className="w-1.5 h-1.5 rounded-full bg-white/10" />
      </div>
      {children}
    </div>
  );
}

const Label = ({ children }: { children: ReactNode }) => <span className="font-['Roboto',Poppins,sans-serif] uppercase text-[8.5px] tracking-wider text-white/45">{children}</span>;

// Neutral, abstract wireframe (no real product UI is shown, for confidentiality):
// a list of records being checked on the left, one record open for review on the right.
function Integra() {
  const rows = ['64%', '46%', '72%', '54%', '60%'];
  return (
    <div className="absolute inset-4 sm:inset-5 flex items-end justify-center gap-3" aria-hidden="true">
      <Window className="flex-[3] self-stretch">
        <div className="flex h-full">
          <div className="w-8 border-r border-white/8 p-2 space-y-2">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className={`block h-4 rounded-md ${i === 1 ? 'bg-white/25' : 'bg-white/8'}`} />
            ))}
          </div>
          <div className="flex-1 p-2.5 space-y-2">
            <Bar w="40%" className="bg-white/30" />
            {rows.map((w, i) => (
              <div key={i} className={`flex items-center gap-2 rounded-md px-2 py-1.5 ${i === 1 ? 'bg-white/[0.08] border border-white/20' : 'bg-white/[0.03] border border-white/8'}`}>
                <div className="flex-1 space-y-1">
                  <Bar w={w} className="bg-white/30" />
                  <Bar w="28%" className="bg-white/10" />
                </div>
                <span className={`w-3 h-3 rounded-full ${i < 1 ? 'bg-white/80' : i === 1 ? 'border border-white/60' : 'border border-white/20'}`} />
              </div>
            ))}
          </div>
        </div>
      </Window>
      <Window className="flex-[1.7] h-[82%]">
        <div className="p-2.5 space-y-2">
          <span className="block h-12 rounded-md bg-white/10" />
          <Bar w="70%" className="bg-white/30" />
          <Bar w="50%" className="bg-white/12" />
          <div className="grid grid-cols-2 gap-1.5 pt-1">
            <span className="block h-4 rounded-full border border-white/25" />
            <span className="block h-4 rounded-full bg-white/80" />
          </div>
        </div>
      </Window>
    </div>
  );
}

function Iams() {
  const Layout = ({ cols }: { cols: number }) => (
    <div className="p-2 space-y-1.5">
      <Bar w="60%" className="bg-white/30" />
      <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
        {Array.from({ length: cols * 2 }).map((_, i) => (
          <span key={i} className="block h-6 rounded bg-white/10" />
        ))}
      </div>
    </div>
  );
  return (
    <div className="absolute inset-4 sm:inset-5 flex items-end justify-center gap-3">
      <Window className="flex-[3] self-stretch">
        <Layout cols={3} />
      </Window>
      <Window className="flex-[1.6] h-[78%]">
        <Layout cols={2} />
      </Window>
      <Window className="flex-1 h-[62%]">
        <Layout cols={1} />
      </Window>
    </div>
  );
}

function Madison() {
  return (
    <Window className="absolute inset-4 sm:inset-5">
      <div className="p-4 space-y-4">
        <Label>Raise progress</Label>
        <div className="space-y-2">
          <Bar w="70%" className="bg-white/40 h-3" />
          <div className="h-2 rounded-full bg-white/10 overflow-hidden">
            <span className="block h-full w-[64%] bg-white rounded-full" />
          </div>
        </div>
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center gap-2.5">
            <span className="w-6 h-6 rounded-full bg-white/15" />
            <div className="flex-1 space-y-1">
              <Bar w={['55%', '40%', '62%'][i]} className="bg-white/30" />
              <Bar w="25%" className="bg-white/10" />
            </div>
            <Bar w="18%" className="bg-white/25" />
          </div>
        ))}
      </div>
    </Window>
  );
}

function Ics() {
  const roles = ['Admin', 'Staff', 'User'];
  return (
    <div className="absolute inset-4 sm:inset-5 grid grid-cols-3 gap-2.5">
      {roles.map((r, i) => (
        <Window key={r} className="flex flex-col">
          <div className="p-2.5 space-y-2 flex-1">
            <Label>{r}</Label>
            {Array.from({ length: 4 - i }).map((_, k) => (
              <span key={k} className={`block rounded-md ${k === 0 ? 'h-8 bg-white/20' : 'h-4 bg-white/8'}`} />
            ))}
          </div>
        </Window>
      ))}
    </div>
  );
}

function Rigroutes() {
  return (
    <div className="absolute inset-4 sm:inset-5 grid grid-cols-2 gap-2.5">
      <Window>
        <div className="p-3 space-y-2">
          <Label>Marketing site</Label>
          <Bar w="90%" className="bg-white/40 h-2.5" />
          <Bar w="70%" className="bg-white/40 h-2.5" />
          <Bar w="80%" className="bg-white/12" />
          <span className="inline-block mt-1 rounded-full bg-white h-4 w-14" />
        </div>
      </Window>
      <Window>
        <div className="p-3 h-full flex flex-col gap-2">
          <Label>Internal app</Label>
          <svg viewBox="0 0 100 70" className="flex-1 w-full" aria-hidden="true">
            <path d="M8 60 C 30 50, 25 20, 50 28 S 80 12, 92 10" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="1.6" strokeDasharray="3 3" />
            <circle cx="8" cy="60" r="3" fill="#fff" />
            <circle cx="92" cy="10" r="3" fill="none" stroke="#fff" strokeWidth="1.5" />
            {[20, 40, 60, 80].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="70" stroke="rgba(255,255,255,0.06)" />
            ))}
          </svg>
        </div>
      </Window>
    </div>
  );
}

function Exhale() {
  return (
    <div className="absolute inset-4 sm:inset-5 grid grid-cols-5 gap-2.5">
      <Window className="col-span-3">
        <div className="p-3 space-y-3">
          <Label>Mortgage enquiry</Label>
          {['70%', '45%'].map((w) => (
            <div key={w} className="space-y-1.5">
              <Bar w="40%" className="bg-white/15" />
              <div className="relative h-1 rounded-full bg-white/12">
                <span className="absolute -top-1 w-3 h-3 rounded-full bg-white" style={{ left: w }} />
              </div>
            </div>
          ))}
          <span className="block rounded-full bg-white h-5 w-full" />
        </div>
      </Window>
      <div className="col-span-2 flex flex-col gap-2.5">
        <Window className="flex-1">
          <div className="h-full grid place-items-center p-2">
            <div className="text-center">
              <p className="heading text-white text-2xl">&lt;2.5s</p>
              <Label>Mobile load</Label>
            </div>
          </div>
        </Window>
        <Window className="flex-1">
          <div className="h-full grid place-items-center p-2">
            <div className="text-center">
              <p className="heading text-white text-2xl">50</p>
              <Label>Orders · 0 tickets</Label>
            </div>
          </div>
        </Window>
      </div>
    </div>
  );
}

function Sportizee() {
  const taken = new Set([1, 4, 5, 9]);
  return (
    <div className="absolute inset-4 sm:inset-5 flex justify-center">
      <div className="w-[58%] max-w-[180px] h-full rounded-[1.4rem] border border-white/15 bg-[#151515] p-2.5 flex flex-col gap-2 shadow-[0_20px_40px_-12px_rgba(0,0,0,0.8)]">
        <span className="mx-auto w-10 h-1 rounded-full bg-white/20" />
        <Label>Pick a slot</Label>
        <div className="grid grid-cols-3 gap-1.5">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} className={`h-5 rounded-md ${taken.has(i) ? 'bg-white/8' : i === 7 ? 'bg-white' : 'border border-white/20'}`} />
          ))}
        </div>
        <span className="mt-auto rounded-full bg-white h-6" />
      </div>
    </div>
  );
}

function GlobalAces() {
  return (
    <Window className="absolute inset-4 sm:inset-5">
      <div className="p-3 flex flex-col gap-3 h-full" aria-hidden="true">
        <div className="flex items-center justify-between">
          <Label>Global Aces</Label>
          <div className="flex gap-2">
            {['14px', '18px', '12px', '16px'].map((w, i) => (
              <Bar key={i} w={w} className="bg-white/20" />
            ))}
          </div>
        </div>
        <div className="rounded-lg bg-white/[0.06] p-3 space-y-2">
          <Bar w="55%" className="bg-white/60" />
          <Bar w="38%" className="bg-white/25" />
          <span className="block mt-2 rounded-full bg-white h-4 w-16" />
        </div>
        <div className="grid grid-cols-3 gap-2 flex-1">
          {[0, 1, 2].map((i) => (
            <div key={i} className="rounded-lg border border-white/10 p-2 space-y-1.5">
              <span className="block w-4 h-4 rounded-md bg-white/20" />
              <Bar w="70%" className="bg-white/30" />
              <Bar w="50%" className="bg-white/15" />
            </div>
          ))}
        </div>
      </div>
    </Window>
  );
}

const VISUALS: Record<string, () => JSX.Element> = {
  integra: Integra,
  iams: Iams,
  madison: Madison,
  ics: Ics,
  rigroutes: Rigroutes,
  exhale: Exhale,
  globalaces: GlobalAces,
  sportizee: Sportizee,
};

type Props = { id: string; title: string; image?: { src: string; alt: string; position?: string } };

export default function ProjectVisual({ id, title, image }: Props) {
  if (image) {
    return (
      <img
        src={image.src}
        alt={image.alt}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ objectPosition: image.position ?? 'center' }}
      />
    );
  }
  const V = VISUALS[id];
  return (
    <div role="img" aria-label={`${title} interface preview`} className="absolute inset-0 bg-[radial-gradient(120%_90%_at_80%_0%,#2a2a2a_0%,#0d0d0d_60%)]">
      {V && <V />}
    </div>
  );
}
