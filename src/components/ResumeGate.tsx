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

  const input = 'w-full bg-transparent border-0 border-b border-line px-0 py-3.5 text-[15px] placeholder:text-mute focus:border-ink focus:ring-0 outline-none transition-colors';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-gate-title"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
    >
      <div className="pcard w-full max-w-md">
      <div data-lenis-prevent className="pcard-inner bg-[#F7F7F5] text-ink px-6 sm:px-9 pt-20 pb-9 max-h-[92vh] overflow-y-auto">
        <div className="pcard-tab">Résumé · PDF</div>
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <h3 id="resume-gate-title" className="heading text-4xl">
              {status === 'done' ? 'Your download has started' : 'Download my résumé'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute left-5 top-5 w-11 h-11 rounded-full bg-ink text-white grid place-items-center text-sm hover:scale-105 transition-transform"
          >
            ✕
          </button>
        </div>

        {status === 'done' ? (
          <div className="space-y-4 text-[15px] text-ink/75">
            <p>
              Thanks, {name.split(' ')[0] || 'there'}! I'll know you stopped by and may follow up at {email}.
            </p>
            <p>
              Download didn't start?{' '}
              <a href={PROFILE.resumeHref} download className="text-ink font-semibold underline underline-offset-4">
                Get the PDF here
              </a>
              .
            </p>
            <a
              href="#contact"
              onClick={onClose}
              className="pill pill-dark w-full mt-2"
            >
              Send me a message
            </a>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-1">
            <p className="text-[15px] text-ink/70 pb-3">Tell me who you are and the PDF downloads right away.</p>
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
              className="pill pill-dark w-full !mt-8 disabled:opacity-60"
            >
              {status === 'sending' ? 'Preparing…' : 'Download PDF'}
            </button>
            <p className="!mt-4 text-[12px] text-mute text-center">Your details are only shared with {PROFILE.name}.</p>
          </form>
        )}
      </div>
      </div>
    </div>
  );
}
