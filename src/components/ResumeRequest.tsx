import { useEffect, useRef, useState, type FormEvent } from 'react';
import { PROFILE } from '../data/content';
import { sendForm } from '../lib/sendForm';

const REASONS = ['Hiring for a full-time role', 'Freelance / contract project', 'Recruiter sourcing', 'Other'];

type Props = { open: boolean; onClose: () => void };

/*
 * The résumé is never downloadable from the site (it carries Dharan's phone number).
 * Visitors request it here; the request is emailed to Dharan, who replies with the PDF personally.
 */
export default function ResumeRequest({ open, onClose }: Props) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [reason, setReason] = useState(REASONS[0]);
  const [note, setNote] = useState('');
  const [honey, setHoney] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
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
    if (honey) return; // bot
    setStatus('sending');
    const result = await sendForm({
      _subject: `Résumé request from ${name}${company ? ` (${company})` : ''}`,
      _autoresponse: `Hi ${name.split(' ')[0]}, thanks for your interest — I've received your résumé request and will email it to you personally shortly. — ${PROFILE.name}`,
      form: 'Résumé request',
      name,
      email,
      company: company || '—',
      reason,
      message: note || '—',
    });
    if (result.ok) {
      setStatus('sent');
    } else {
      console.warn('Résumé request not delivered:', result.reason);
      setStatus('error');
    }
  };

  const mailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(`Résumé request from ${name || 'a visitor'}`)}&body=${encodeURIComponent(
    `Hi Dharan,\n\nCould you send me your résumé?\n\nName: ${name}\nCompany: ${company}\nReason: ${reason}\n\n${note}`,
  )}`;

  const input = 'w-full bg-transparent border-0 border-b border-[#D9D9D6] px-0 py-3.5 text-[15px] placeholder:text-[#6B6B6B] focus:border-[#0A0A0A] focus:ring-0 outline-none transition-colors';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-request-title"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
    >
      <div className="pcard w-full max-w-md">
        <div data-lenis-prevent className="pcard-inner has-tab bg-[#F7F7F5] text-[#0A0A0A] px-6 sm:px-9 pt-20 pb-9 max-h-[92vh] overflow-y-auto">
          <div className="pcard-tab">Résumé</div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute left-5 top-5 w-11 h-11 rounded-full bg-[#0A0A0A] text-white grid place-items-center text-sm hover:scale-105 transition-transform"
          >
            ✕
          </button>

          {status === 'sent' ? (
            <div>
              <h3 id="resume-request-title" className="heading text-4xl">
                Request sent.
              </h3>
              <p className="mt-5 text-[15px] leading-relaxed text-[#0A0A0A]/75">
                Thanks{name ? `, ${name.split(' ')[0]}` : ''}. I’ll email my résumé to <strong className="text-[#0A0A0A]">{email}</strong> personally — usually within a day.
              </p>
              <button type="button" onClick={onClose} className="pill pill-dark w-full mt-8">
                Back to the portfolio
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-1">
              <h3 id="resume-request-title" className="heading text-4xl">
                Request my résumé
              </h3>
              <p className="text-[15px] text-[#0A0A0A]/70 pt-3 pb-3">Tell me who you are and I’ll email it to you personally.</p>
              <input ref={firstField} type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" aria-label="Full name" autoComplete="name" className={input} />
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Work email" aria-label="Work email" autoComplete="email" className={input} />
              <input type="text" value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Company (optional)" aria-label="Company" autoComplete="organization" className={input} />
              <select value={reason} onChange={(e) => setReason(e.target.value)} aria-label="Reason" className={input}>
                {REASONS.map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </select>
              <textarea rows={2} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Role or note (optional)" aria-label="Note" className={`${input} resize-none`} />
              {/* Honeypot: hidden from people, filled by bots */}
              <input type="text" name="_honey" value={honey} onChange={(e) => setHoney(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
              <button type="submit" disabled={status === 'sending'} className="pill pill-dark w-full !mt-8 disabled:opacity-60">
                {status === 'sending' ? 'Sending…' : 'Send request'}
              </button>
              {status === 'error' && (
                <p className="!mt-4 text-[13.5px] text-[#0A0A0A]/75">
                  Couldn’t send right now —{' '}
                  <a href={mailto} className="underline underline-offset-4 font-semibold">
                    email your request instead
                  </a>
                  .
                </p>
              )}
              <p className="!mt-4 text-[12px] text-[#6B6B6B] text-center">Your details are only shared with {PROFILE.name}.</p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
