import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { LINKS, SOCIALS } from '../constants/links';
import { personalInfo } from '../data/portfolioData';

const initialState = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);
  const successRef = useRef(null);

  useEffect(() => {
    if (status === 'sent') successRef.current?.focus();
  }, [status]);

  const update = (field) => (event) => {
    setForm((previous) => ({ ...previous, [field]: event.target.value }));
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.email);
      setCopied(true);
    } catch {
      // Fallback for browsers without clipboard permissions (e.g. plain http)
      const field = document.createElement('textarea');
      field.value = LINKS.email;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      setCopied(document.execCommand('copy'));
      document.body.removeChild(field);
    }

    window.setTimeout(() => setCopied(false), 2200);
  };

  const onSubmit = async (event) => {
    event.preventDefault();

    if (status === 'sending') return;

    setStatus('sending');
    setFeedback('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'The message could not be sent.');
      }

      setStatus('sent');
      setForm(initialState);
    } catch (error) {
      setStatus('error');
      setFeedback(
        error?.message ||
          `Something went wrong. You can email me directly at ${LINKS.email}.`
      );
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <Reveal>
          <SectionHeading
            index="08"
            label="Contact"
            title="Let's talk."
            note="Open to Java backend internships and entry-level roles, and always up for a conversation about systems, APIs or code."
          />
        </Reveal>

        <Reveal className="contact-email-row" delay={0.04}>
          <a className="contact-email" href={`mailto:${LINKS.email}`}>
            {LINKS.email}
          </a>
          <button type="button" className="copy-btn" onClick={copyEmail}>
            {copied ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
            {copied ? 'Copied' : 'Copy address'}
          </button>
        </Reveal>

        <div className="contact-grid">
          <Reveal className="contact-aside" delay={0.06}>
            <p className="contact-availability">
              <span className="dot" aria-hidden="true" />
              Open to Java backend internships now, and full-time roles from 2028.
            </p>

            <p>{personalInfo.shortIntro}</p>

            <div className="contact-details">
              <div className="contact-detail">
                <span className="lbl">Location</span>
                <span>Nashik, Maharashtra · open to relocate</span>
              </div>
              <div className="contact-detail">
                <span className="lbl">Phone</span>
                <a href={`tel:${LINKS.phoneHref}`}>{LINKS.phone}</a>
              </div>
              {SOCIALS.filter((social) => social.label !== 'Email').map((social) => (
                <div className="contact-detail" key={social.label}>
                  <span className="lbl">{social.label}</span>
                  <a href={social.href} target="_blank" rel="noopener noreferrer">
                    {social.label === 'GitHub'
                      ? 'satyampandeycodes'
                      : social.label === 'LinkedIn'
                        ? 'satyam-pandey'
                        : 'Satyampandeysp06'}
                  </a>
                </div>
              ))}
            </div>

            <a
              className="text-link"
              href={LINKS.resume}
              target="_blank"
              rel="noopener noreferrer"
            >
              Read the full resume
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </Reveal>

          <Reveal className="contact-form-wrap" delay={0.1}>
            {status === 'sent' ? (
              <div className="contact-sent" role="status">
                <h3 tabIndex={-1} ref={successRef}>Message sent.</h3>
                <p>
                  Thanks for reaching out — it landed in my inbox. I usually reply within a
                  business day.
                </p>
                <button
                  type="button"
                  className="btn btn-ink"
                  onClick={() => setStatus('idle')}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={onSubmit} noValidate={false}>
                <div className="field">
                  <label htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={form.name}
                    onChange={update('name')}
                    required
                  />
                </div>

                <div className="field">
                  <label htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={update('email')}
                    required
                  />
                </div>

                <div className="field field-wide">
                  <label htmlFor="contact-subject">Subject</label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="Backend role, project, or question"
                    value={form.subject}
                    onChange={update('subject')}
                    required
                  />
                </div>

                <div className="field field-wide">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    placeholder="A short note about what you have in mind."
                    value={form.message}
                    onChange={update('message')}
                    required
                  />
                </div>

                <div className="form-foot">
                  <button
                    type="submit"
                    className="btn btn-ink"
                    disabled={status === 'sending'}
                  >
                    {status === 'sending' ? (
                      <>
                        <span className="spinner" aria-hidden="true" />
                        Sending
                      </>
                    ) : (
                      <>
                        Send message
                        <Send size={15} strokeWidth={1.8} aria-hidden="true" />
                      </>
                    )}
                  </button>

                  {status === 'error' ? (
                    <p className="form-status error" role="alert">
                      {feedback}
                    </p>
                  ) : (
                    <p className="form-note">
                      Sends straight to {LINKS.email}.
                    </p>
                  )}
                </div>
              </form>
            )}
          </Reveal>
        </div>

        <Reveal className="contact-closing" delay={0.05}>
          <p className="contact-closing-line">
            Let&rsquo;s build something <em>that holds.</em>
          </p>
          <div className="contact-closing-foot mono">
            <span>08 / Contact</span>
            <span>Nashik, IN · 2026</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
