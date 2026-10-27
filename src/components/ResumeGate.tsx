import { useEffect, useRef, useState, type FormEvent } from 'react';
import { PROFILE } from '../data/content';
import { sendForm } from '../lib/sendForm';

const UNLOCK_KEY = 'dg_resume_unlocked';
const REASONS = ['Hiring for a full-time role', 'Freelance / contract project', 'Recruiter sourcing', 'Just exploring'];

export const isResumeUnlocked = () => {
  try {
    return localStorage.getItem(UNLOCK_KEY) === '1';
  } catch {
    return false;
  }
};

export function downloadResume() {
  const a = document.createElement('a');
  a.href = PROFILE.resumeHref;
  a.download = 'Dharan_Gokul_R_UIUX_Designer_Resume.pdf';
  document.body.appendChild(a);
  a.click();
  a.remove();
}

type Props = { open: boolean; onClose: () => void };

// Visitors share who they are before the résumé downloads; the details are emailed to Dharan.
export default function ResumeGate({ open, onClose }: Props) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [reason, setReason] = useState(REASONS[0]);
  const [honey, setHoney] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle');
  const firstField = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setStatus('idle');
    const t = window.setTimeout(() => firstField.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    if (!honey) {
      // The visitor has done their part, so the download goes ahead even if delivery fails.
      await sendForm({
        _subject: `Résumé downloaded by ${name}${company ? ` (${company})` : ''}`,
        form: 'Résumé download',
        name,
        email,
        company: company || '—',
        reason,
        _honey: honey,
      });
    }
    try {
      localStorage.setItem(UNLOCK_KEY, '1');
    } catch {
      // Private mode — they'll just be asked again next time.
    }
    downloadResume();
    setStatus('done');
  };

  const input = 'w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:border-blue-600 outline-none font-sans-clean';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-gate-title"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 z-[60] bg-slate-950/65 backdrop-blur-md flex items-center justify-center p-4"
    >
      <div data-lenis-prevent className="w-full max-w-md bg-white rounded-[2rem] border border-slate-200 shadow-2xl p-6 sm:p-8 max-h-[92vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <span className="font-mono text-[11px] font-bold text-blue-700 uppercase tracking-wider">// RÉSUMÉ · PDF</span>
            <h3 id="resume-gate-title" className="text-2xl font-black text-slate-950 mt-1">
              {status === 'done' ? 'Your download has started' : 'Download my résumé'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 font-bold text-sm shrink-0"
          >
            ✕
          </button>
        </div>

        {status === 'done' ? (
          <div className="space-y-4 font-sans-clean text-sm text-slate-600">
            <p>
              Thanks, {name.split(' ')[0] || 'there'}! I'll know you stopped by and may follow up at {email}.
            </p>
            <p>
              Download didn't start?{' '}
              <a href={PROFILE.resumeHref} download className="text-blue-700 font-bold underline">
                Get the PDF here
              </a>
              .
            </p>
            <a
              href="#contact"
              onClick={onClose}
              className="block w-full py-3 rounded-xl bg-slate-950 hover:bg-blue-600 text-white font-mono text-xs font-bold text-center transition-colors"
            >
              Want to talk? Send me a message →
            </a>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-3">
            <p className="text-sm text-slate-600 font-sans-clean pb-1">Tell me who you are and the PDF downloads right away.</p>
            <input
              ref={firstField}
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full name"
              aria-label="Full name"
              autoComplete="name"
              className={input}
            />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Work email"
              aria-label="Work email"
              autoComplete="email"
              className={input}
            />
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Company (optional)"
              aria-label="Company"
              autoComplete="organization"
              className={input}
            />
            <select value={reason} onChange={(e) => setReason(e.target.value)} aria-label="Reason for downloading" className={input}>
              {REASONS.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
            {/* Honeypot: hidden from people, filled by bots */}
            <input
              type="text"
              name="_honey"
              value={honey}
              onChange={(e) => setHoney(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />
            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full py-4 rounded-xl bg-blue-600 hover:bg-slate-900 disabled:opacity-70 text-white font-black text-xs uppercase tracking-wider transition-colors shadow-lg shadow-blue-600/25"
            >
              {status === 'sending' ? 'Preparing…' : 'Download Résumé (PDF) ↓'}
            </button>
            <p className="text-[11px] text-slate-400 font-sans-clean text-center">Your details are only shared with {PROFILE.name}.</p>
          </form>
        )}
      </div>
    </div>
  );
}
