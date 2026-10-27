import { useState, type FormEvent } from 'react';
import { CONTACT, PROFILE } from '../data/content';
import Monogram from '../components/Monogram';
import Rich from '../components/Rich';
import { sendForm } from '../lib/sendForm';

type Props = {
  message: string;
  onMessageChange: (msg: string) => void;
};

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function Contact({ message, onMessageChange }: Props) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [honey, setHoney] = useState('');

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    const result = await sendForm({ _subject: `Portfolio enquiry from ${name}`, form: 'Contact', name, email, message, _honey: honey });
    if (result.ok) {
      setStatus('sent');
      setName('');
      setEmail('');
      onMessageChange('');
    } else {
      console.warn('Contact form not delivered:', result.reason);
      setStatus('error');
    }
  };

  const mailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(`Portfolio enquiry from ${name || 'a visitor'}`)}&body=${encodeURIComponent(message)}`;

  const contacts = [
    { label: 'EMAIL:', text: PROFILE.email, href: `mailto:${PROFILE.email}` },
    { label: 'LINKEDIN:', text: PROFILE.linkedin, href: PROFILE.linkedinHref, external: true },
    { label: 'WEBSITE:', text: PROFILE.website, href: PROFILE.websiteHref, external: true },
  ];

  const input = 'w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:border-blue-600 outline-none font-sans-clean';

  return (
    <section id="contact" className="py-14 sm:py-20 lg:py-24 px-4 sm:px-8 max-w-7xl mx-auto relative z-10 pointer-events-none">
      <div
        className="rounded-[2rem] sm:rounded-[2.5rem] bg-slate-950 text-white p-5 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center shadow-2xl pointer-events-auto relative overflow-hidden"
        data-cine
      >
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-blue-600/25 blur-3xl pointer-events-none" />

        <div className="lg:col-span-6 space-y-5 relative z-10 min-w-0">
          <div className="flex items-center gap-4">
            <Monogram className="w-16 h-16 rounded-2xl ring-2 ring-blue-500" textClass="text-lg" />
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 font-mono text-[10px] font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>READY FOR IMMEDIATE IMPACT</span>
              </div>
              <div className="font-black text-xl text-white mt-1">{PROFILE.name}</div>
            </div>
          </div>

          <h2 className="text-[28px] leading-tight sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.05]">
            {CONTACT.title} <span className="text-sky-400">{CONTACT.accent}</span>
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-sans-clean">
            <Rich text={CONTACT.body} />
          </p>

          <div className="pt-2 space-y-2.5 font-mono text-xs text-slate-300">
            {contacts.map((c) => (
              <div key={c.label} className="flex items-center gap-3 min-w-0">
                <span className="text-sky-400 font-bold w-20 shrink-0">{c.label}</span>
                <a
                  href={c.href}
                  {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="text-white hover:text-sky-400 underline truncate"
                >
                  {c.text}
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 relative z-10">
          <form onSubmit={submit} className="bg-white text-slate-900 p-5 sm:p-8 rounded-3xl space-y-4 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs text-blue-600 font-bold uppercase tracking-wider">// INTERVIEW / PROJECT INVITE</span>
              <span className="font-mono text-[10px] text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full font-bold">Direct to Inbox</span>
            </div>

            <div className="space-y-1.5">
              <span className="font-mono text-[10px] text-slate-400 uppercase block">1-Click Recruiter Quick-Fill:</span>
              <div className="flex flex-wrap gap-1.5">
                {CONTACT.quickFill.map((q) => (
                  <button
                    key={q.label}
                    type="button"
                    onClick={() => onMessageChange(q.text)}
                    className="px-3 py-1 rounded-lg bg-slate-100 hover:bg-blue-50 hover:text-blue-600 font-mono text-[10px] font-bold text-slate-700 transition-colors"
                  >
                    {q.label}
                  </button>
                ))}
              </div>
            </div>

            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name & Company"
              aria-label="Your name and company"
              className={input}
            />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your.email@company.com"
              aria-label="Your email"
              className={input}
            />
            <textarea
              rows={4}
              required
              value={message}
              onChange={(e) => onMessageChange(e.target.value)}
              placeholder="Role details, interview slot, or project scope..."
              aria-label="Message"
              className={input}
            />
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
              className={`w-full py-4 rounded-xl text-white font-black text-xs uppercase tracking-wider transition-colors shadow-lg disabled:opacity-70 ${
                status === 'sent' ? 'bg-emerald-600' : 'bg-blue-600 hover:bg-slate-900 shadow-blue-600/25'
              }`}
            >
              {status === 'sending' ? 'Sending…' : status === 'sent' ? '✓ Sent Successfully' : 'Send Interview / Project Invite →'}
            </button>
            {status === 'error' && (
              <p className="text-xs text-rose-700 font-sans-clean">
                Couldn't send right now —{' '}
                <a href={mailto} className="underline font-bold">
                  email me directly instead
                </a>
                .
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
