import { useState, type FormEvent } from 'react';
import { FaCheck, FaEnvelope, FaLocationDot, FaPaperPlane, FaWhatsapp } from 'react-icons/fa6';
import { profile, socials } from '../data/profile';
import { Reveal } from './Reveal';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const field =
  'w-full rounded-xl border border-line bg-bg/60 px-4 py-3 text-fg placeholder:text-muted/60 outline-none transition-colors focus:border-accent';

export function Contact() {
  const [status, setStatus] = useState<Status>('idle');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (data._honey) return; // bot
    setStatus('sending');
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          _subject: `Portfolio: ${data.subject}`,
          message: data.message,
          _template: 'table',
          _captcha: 'false',
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || String(json.success) !== 'true') throw new Error(json.message);
      setStatus('sent');
      form.reset();
    } catch {
      setStatus('error');
    }
  }

  const channels = [
    { icon: FaEnvelope, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: FaWhatsapp, label: 'Phone / WhatsApp', value: profile.phone, href: profile.whatsapp },
    { icon: FaLocationDot, label: 'Location', value: `${profile.location} · ${profile.languages.join(' & ')}` },
  ];

  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="container-page">
        <Reveal className="card relative overflow-hidden p-6 sm:p-10 lg:p-14">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{ background: 'radial-gradient(40rem 26rem at 0% 0%, var(--glow), transparent 70%)' }}
          />
          <div className="relative grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="mb-4 inline-flex items-center gap-3 font-display text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                <span className="h-px w-8 bg-accent" />
                Contact
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl">
                Let's build your next app.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted text-pretty">
                Have a project, a role, or just want to say hi? Send a message and I'll get back to you as soon as I can.
              </p>

              <ul className="mt-10 space-y-5">
                {channels.map(({ icon: Icon, label, value, href }) => (
                  <li key={label} className="flex items-center gap-3 sm:gap-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-2xl border border-line bg-surface-2 text-accent sm:size-12 sm:text-lg">
                      <Icon />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold uppercase tracking-wider text-muted">{label}</span>
                      {href ? (
                        <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="text-sm font-medium [overflow-wrap:anywhere] hover:text-accent sm:text-base">
                          {value}
                        </a>
                      ) : (
                        <span className="text-sm font-medium sm:text-base">{value}</span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>

              <ul className="mt-10 flex gap-2">
                {socials.map(({ label, href, icon: Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer"
                      aria-label={label}
                      className="grid size-11 place-items-center rounded-full border border-line bg-surface-2 text-muted transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                    >
                      <Icon />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <form onSubmit={onSubmit} className="grid gap-4 self-start rounded-3xl border border-line bg-surface-2/50 p-5 sm:p-7">
              <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-medium">
                  Name
                  <input name="name" required autoComplete="name" placeholder="Your name" className={field} />
                </label>
                <label className="grid gap-2 text-sm font-medium">
                  Email
                  <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={field} />
                </label>
              </div>
              <label className="grid gap-2 text-sm font-medium">
                Subject
                <input name="subject" required placeholder="What's it about?" className={field} />
              </label>
              <label className="grid gap-2 text-sm font-medium">
                Message
                <textarea name="message" required rows={6} placeholder="Tell me a bit about your project…" className={`${field} resize-y`} />
              </label>

              <button type="submit" disabled={status === 'sending'} className="btn-primary mt-2 disabled:opacity-60">
                {status === 'sending' ? 'Sending…' : status === 'sent' ? 'Sent' : 'Send message'}
                {status === 'sent' ? <FaCheck /> : <FaPaperPlane className="text-xs" />}
              </button>
              <p aria-live="polite" className="min-h-5 text-center text-sm">
                {status === 'sent' && <span className="text-accent">Thanks! Your message is on its way — I'll reply soon.</span>}
                {status === 'error' && (
                  <span className="text-red-400">
                    Couldn't send right now — please email me at{' '}
                    <a href={`mailto:${profile.email}`} className="underline">
                      {profile.email}
                    </a>
                    .
                  </span>
                )}
              </p>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
