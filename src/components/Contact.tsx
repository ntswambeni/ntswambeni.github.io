'use client';

import { send } from '@emailjs/browser';
import { useState, type FormEvent } from 'react';
import { features, profile, type Locale } from '@/data/content';
import { track } from '@/lib/analytics';
import type { Dictionary } from '@/data/ui';
import { Footer } from './Footer';
import { CopyIcon, GithubIcon, LinkedinIcon, MailIcon, PhoneIcon } from './Icons';
import { SectionHead } from './SectionHead';

/**
 * EmailJS sends the message straight from the browser (GitHub Pages has no server).
 * These IDs are public by design; they are read at build time from .env.local
 * locally and from repository variables in the GitHub Actions workflow.
 * Without them the form falls back to opening the visitor's email app.
 */
const EMAILJS = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? '',
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? '',
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? '',
};
const emailjsReady = Boolean(EMAILJS.serviceId && EMAILJS.templateId && EMAILJS.publicKey);

type Status = 'idle' | 'sending' | 'sent' | 'error';

export function Contact({ lang, t }: { lang: Locale; t: Dictionary }) {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<Status>('idle');

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const from = String(data.get('email') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    // Honeypot: real visitors never see or fill this field.
    if (data.get('company')) {
      setStatus('sent');
      form.reset();
      return;
    }

    if (!emailjsReady) {
      const subject = `${lang === 'en' ? 'Portfolio contact from' : 'Contacto do portefólio de'} ${name}`;
      const body = `${message}\n\n— ${name} (${from})`;
      track('contact_form_submit', { method: 'email_app' });
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus('sending');
    try {
      await send(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        { name, email: from, reply_to: from, message, language: lang.toUpperCase(), time: new Date().toLocaleString('pt-PT') },
        { publicKey: EMAILJS.publicKey, limitRate: { throttle: 10_000 } },
      );
      setStatus('sent');
      form.reset();
      // GA4 recommended event for a lead: mark it as a key event in GA
      track('generate_lead', { method: 'contact_form', language: lang });
    } catch {
      setStatus('error');
      track('contact_form_error');
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      track('email_copy');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the mailto link still works */
    }
  };

  return (
    <section id="contacts" className="panel panel--contact grain" aria-labelledby="contacts-title">
      <div className="container contact">
        <div>
          <SectionHead n={features.portfolio ? 5 : 4} id="contacts-title" title={t.contact.title} intro={t.contact.intro} />

          <ul className="contact__list">
            {profile.phone && (
              <li>
                <span className="contact__icon"><PhoneIcon /></span>
                <span>{t.contact.cell}: <a href={`tel:${profile.phone.replace(/\s/g, '')}`} data-track="phone_click" data-track-location="contacts">{profile.phone}</a></span>
              </li>
            )}
            <li>
              <span className="contact__icon"><MailIcon /></span>
              <span>
                {t.contact.email}: <a href={`mailto:${profile.email}`} data-track="email_click" data-track-location="contacts">{profile.email}</a>
              </span>
              <button type="button" className="icon-btn icon-btn--sm" onClick={copy} aria-label={t.contact.copy}>
                <CopyIcon width={18} height={18} />
              </button>
              <span className="copied" role="status">{copied ? t.contact.copied : ''}</span>
            </li>
          </ul>

          <p className="sub-title">{t.contact.social}</p>
          <ul className="social">
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" data-track="social_click" data-track-network="linkedin" data-track-location="contacts">
                <LinkedinIcon width={26} height={26} />
              </a>
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" data-track="social_click" data-track-network="github" data-track-location="contacts">
                <GithubIcon width={26} height={26} />
              </a>
            </li>
            <li>
              <a href={`mailto:${profile.email}`} aria-label="Email" data-track="email_click" data-track-location="social">
                <MailIcon width={26} height={26} />
              </a>
            </li>
          </ul>
        </div>

        <form className="form reveal" onSubmit={onSubmit}>
          <label className="field">
            <span>{t.contact.name}</span>
            <input name="name" autoComplete="name" required />
          </label>
          <label className="field">
            <span>{t.contact.email}</span>
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label className="field">
            <span>{t.contact.message}</span>
            <textarea name="message" rows={6} maxLength={5000} required />
          </label>
          <label className="hp" aria-hidden="true">
            Company
            <input name="company" tabIndex={-1} autoComplete="off" />
          </label>
          <div className="form__foot">
            <p className={`form__status form__status--${status}`} role="status" aria-live="polite">
              {status === 'sent' && t.contact.sent}
              {status === 'error' && (
                <>
                  {t.contact.error} <a href={`mailto:${profile.email}`} data-track="email_click" data-track-location="form_error">{profile.email}</a>
                </>
              )}
              {status === 'idle' && !emailjsReady && t.contact.note}
            </p>
            <button type="submit" className="btn btn--yellow" disabled={status === 'sending'} aria-busy={status === 'sending'}>
              {status === 'sending' ? t.contact.sending : t.contact.send}
            </button>
          </div>
        </form>
      </div>
      <Footer t={t} />
    </section>
  );
}
