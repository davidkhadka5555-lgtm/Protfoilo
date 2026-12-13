'use client';

import { FormEvent, useState } from 'react';
import { ArrowUpRight, Check, Facebook, Github, Instagram, Linkedin, Loader2, Mail } from 'lucide-react';
import { portfolio } from '@/lib/portfolio-content';
import { Reveal } from './Reveal';

const socials = [
  { label: 'LinkedIn', href: portfolio.links.linkedin, icon: Linkedin },
  { label: 'GitHub', href: portfolio.links.github, icon: Github },
  { label: 'Instagram', href: portfolio.links.instagram, icon: Instagram },
  { label: 'Facebook', href: portfolio.links.facebook, icon: Facebook },
];

type FormState = 'idle' | 'sending' | 'sent' | 'error';

function errorFor(status: number) {
  if (status === 400) return 'Some details look incomplete. Check that your name, email, topic, and message (at least 10 characters) are filled in.';
  if (status === 429) return 'Too many messages have been sent from this connection. Try again in an hour, or use email instead.';
  return 'The form could not deliver your message right now. Your text is still here, so you can copy it into an email instead.';
}

function ContactForm() {
  const [state, setState] = useState<FormState>('idle');
  const [message, setMessage] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setState('sending');
    setMessage('');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form).entries())),
      });
      if (!response.ok) {
        setMessage(errorFor(response.status));
        setState('error');
        return;
      }
      form.reset();
      setMessage('Message received. Thanks for reaching out.');
      setState('sent');
    } catch {
      setMessage(errorFor(0));
      setState('error');
    }
  }

  return (
    <form className="contact-form" onSubmit={submit} aria-describedby="form-note">
      <div className="field-row">
        <label className="field">
          <span>Name</span>
          <input required minLength={2} maxLength={100} name="name" autoComplete="name" />
        </label>
        <label className="field">
          <span>Email</span>
          <input required type="email" name="email" autoComplete="email" inputMode="email" />
        </label>
      </div>
      <label className="field">
        <span>Topic</span>
        <select required name="subject" defaultValue="">
          <option value="" disabled>Choose a topic</option>
          <option value="collaboration">A project or collaboration</option>
          <option value="opportunity">An opportunity</option>
          <option value="general">Something else</option>
        </select>
      </label>
      <label className="field">
        <span>Message</span>
        <textarea required minLength={10} maxLength={5000} name="message" rows={5} />
      </label>
      <div className="form-actions">
        <button className="btn btn-accent" type="submit" disabled={state === 'sending'}>
          {state === 'sending' ? (
            <><Loader2 size={16} className="spin" aria-hidden="true" /> Sending…</>
          ) : state === 'sent' ? (
            <><Check size={16} aria-hidden="true" /> Sent</>
          ) : (
            <>Send message <ArrowUpRight size={16} aria-hidden="true" /></>
          )}
        </button>
        <p id="form-note" className="form-note">
          Submissions are saved for David to read. For anything time-sensitive, email him directly.
        </p>
      </div>
      <p className={`form-feedback form-${state}`} role="status" aria-live="polite">
        {message}
      </p>
    </form>
  );
}

export function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="contact-light" aria-hidden="true" />
      <div className="wrap contact-grid">
        <Reveal className="contact-copy">
          <p className="section-kicker">Contact</p>
          <h2 id="contact-title">Have an idea or an opportunity? Let’s talk.</h2>
          <p className="contact-lead">
            Tell me what you’re building or what you have in mind. Email works best for anything detailed.
          </p>
          <a className="contact-email" href={`mailto:${portfolio.email}`}>
            <Mail size={18} aria-hidden="true" />
            {portfolio.email}
          </a>
          <ul className="socials" aria-label="Social profiles">
            {socials.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noreferrer">
                  <Icon size={16} aria-hidden="true" />
                  {label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="contact-card glass-dark" delay={0.06}>
          <h3>Send a message</h3>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
