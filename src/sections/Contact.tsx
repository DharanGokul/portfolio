import { useState, type FormEvent } from 'react';
import { CONTACT, PROFILE, sectionNo } from '../data/content';
import Rich from '../components/Rich';
import { sendNetlifyForm } from '../lib/sendForm';
import WaveEdge from '../components/WaveEdge';
import SplitWords from '../components/SplitWords';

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
  // The quick-pick chip the visitor chose, sent along as the enquiry topic.
  const [topic, setTopic] = useState('');

  const pickTopic = (label: string, text: string) => {
    if (topic === label) {
      setTopic('');
      return;
    }
    setTopic(label);
    onMessageChange(text);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (honey) return; // bot
    setStatus('sending');
    const result = await sendNetlifyForm('contact', {
      name,
      email,
      topic: topic || 'General enquiry',
      message,
      'bot-field': '',
    });
    if (result.ok) {
      setStatus('sent');
      setName('');
      setEmail('');
      setTopic('');
      onMessageChange('');
    } else {
      console.warn('Contact form not delivered:', result.reason);
      setStatus('error');
    }
  };

  const mailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(`${topic || 'Portfolio enquiry'} from ${name || 'a visitor'}`)}&body=${encodeURIComponent(message)}`;

  const contacts = [
    { label: 'Email', text: PROFILE.email, href: `mailto:${PROFILE.email}` },
    { label: 'LinkedIn', text: PROFILE.linkedin, href: PROFILE.linkedinHref, external: true },
    { label: 'Website', text: PROFILE.website, href: PROFILE.websiteHref, external: true },
  ];

  const input = 'w-full bg-transparent border-0 border-b border-white/25 px-0 py-3.5 text-[15px] text-white placeholder:text-white/40 focus:border-white focus:ring-0 outline-none transition-colors';

  return (
    <section id="contact" className="relative grain-dark text-white pt-36 sm:pt-48 pb-24 sm:pb-32 px-4 sm:px-8">
      <WaveEdge position="top" />
      <div className="relative z-[2] max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14" data-cine>
        <div className="lg:col-span-6">
          <p className="label text-white/50">{sectionNo('contact')} Contact</p>
          <SplitWords text={CONTACT.title} className="heading text-5xl sm:text-7xl mt-6" />
          <p className="mt-6 text-[15.5px] text-white/70 leading-relaxed max-w-md">
            <Rich text={CONTACT.body} />
          </p>

          <div className="mt-10 flex items-center gap-4">
            <img src={PROFILE.photo} alt="" loading="lazy" className="w-16 h-16 rounded-full object-cover object-[50%_10%] bg-white" />
            <div>
              <p className="font-semibold">{PROFILE.name}</p>
              <p className="text-[14px] text-white/55">{PROFILE.location} · available in 15 days</p>
            </div>
          </div>

          <dl className="mt-10 border-t border-dashed border-white/20">
            {contacts.map((c) => (
              <div key={c.label} className="flex items-baseline justify-between gap-4 py-4 border-b border-dashed border-white/20">
                <dt className="label text-white/45">{c.label}</dt>
                <dd className="min-w-0">
                  <a href={c.href} {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="hover:underline underline-offset-4 truncate block py-[11px] -my-[11px]">
                    {c.text}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-6">
          <form
            name="contact"
            method="POST"
            action="/"
            data-netlify="true"
            netlify-honeypot="bot-field"
            onSubmit={submit}
            className="rounded-[2.2rem] border border-white/15 bg-white/[0.03] p-6 sm:p-10"
          >
            <input type="hidden" name="form-name" value="contact" />
            <input type="hidden" name="topic" value={topic || 'General enquiry'} />
            <p className="label text-white/50">Send a message</p>

            {status === 'sent' ? (
              <div role="status" className="mt-6">
                <p className="heading text-3xl sm:text-4xl">Message sent ✓</p>
                <p className="mt-4 text-[15px] text-white/70 leading-relaxed">Thanks for reaching out. I’ll reply within a day, usually sooner.</p>
                <button type="button" onClick={() => setStatus('idle')} className="pill pill-light pill-outline !bg-transparent !text-white mt-8">
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <div className="mt-5 flex flex-wrap gap-2">
                  {CONTACT.quickFill.map((q) => (
                    <button
                      key={q.label}
                      type="button"
                      onClick={() => pickTopic(q.label, q.text)}
                      aria-pressed={topic === q.label}
                      className={`label !text-[10.5px] px-3.5 py-2 min-h-[44px] rounded-full border transition-colors ${
                        topic === q.label ? 'bg-white text-[#0A0A0A] border-white' : 'border-white/20 text-white/75 hover:bg-white hover:text-[#0A0A0A]'
                      }`}
                    >
                      {q.label}
                    </button>
                  ))}
                </div>

                <div className="mt-6 space-y-2">
                  <input
                    type="text"
                    name="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name & company"
                    aria-label="Your name and company"
                    className={input}
                  />
                  <input type="email" name="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your.email@company.com" aria-label="Your email" className={input} />
                  <textarea
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => onMessageChange(e.target.value)}
                    placeholder="Role details, interview slot, or project scope…"
                    aria-label="Message"
                    className={`${input} resize-none`}
                  />
                  {/* Honeypot (netlify-honeypot="bot-field"): hidden from people, filled by bots */}
                  <p className="hidden" aria-hidden="true">
                    <label>
                      Don’t fill this out: <input name="bot-field" value={honey} onChange={(e) => setHoney(e.target.value)} tabIndex={-1} autoComplete="off" />
                    </label>
                  </p>
                </div>

                <button type="submit" disabled={status === 'sending'} className="pill pill-light mt-8 w-full disabled:opacity-60">
                  {status === 'sending' ? 'Sending…' : 'Send message'}
                </button>
                {status === 'error' && (
                  <p role="alert" className="mt-4 text-[13.5px] text-white/80 rounded-2xl border border-white/20 px-4 py-3">
                    Sorry, your message didn’t go through. Please try again, or{' '}
                    <a href={mailto} className="underline underline-offset-4">
                      email me directly
                    </a>
                    .
                  </p>
                )}
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
