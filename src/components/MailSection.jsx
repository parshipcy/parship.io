import { useState } from 'react';
import { CONFIG } from '../data/content';
import { SpiralCta } from './SpiralCta';

const FORMSUBMIT = `https://formsubmit.co/ajax/${CONFIG.email}`;

export function MailSection() {
  const [status, setStatus] = useState('idle');
  const [detail, setDetail] = useState('');

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    setDetail('');

    const form = e.currentTarget;
    const payload = {
      name: form.name.value,
      email: form.email.value,
      message: form.message.value,
      _subject: 'Message via portfolio',
      _template: 'table',
      _captcha: 'false',
    };

    try {
      const res = await fetch(FORMSUBMIT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => ({}));
      const message = String(json?.message || '');
      const success = json?.success === true || json?.success === 'true';

      if (message.toLowerCase().includes('activation')) {
        setStatus('activate');
        return;
      }
      if (!res.ok || !success) {
        throw new Error(message || 'send failed');
      }
      form.reset();
      setStatus('sent');
    } catch (err) {
      setDetail(err instanceof Error ? err.message : '');
      setStatus('error');
    }
  };

  return (
    <section id="mail" className="sec mail-sec" aria-labelledby="h-mail">
      <h2 id="h-mail" className="rv">
        Mail
      </h2>
      <p className="muted rv mail-lead">
        Send a message directly - I&apos;ll get it in my inbox.
      </p>
      <form className="mail-form rv" onSubmit={onSubmit}>
        <label className="mail-field">
          <span>Name</span>
          <input name="name" type="text" required autoComplete="name" />
        </label>
        <label className="mail-field">
          <span>Your email</span>
          <input name="email" type="email" required autoComplete="email" />
        </label>
        <label className="mail-field">
          <span>Message</span>
          <textarea name="message" rows={5} required />
        </label>
        <div className="mail-actions">
          <button className="btn" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send'}
          </button>
          {(status === 'sent' || status === 'activate') && (
            <p className="mail-status ok" role="status">
              Thanks for reaching out.
            </p>
          )}
          {status === 'error' && (
            <p className="mail-status err" role="alert">
              {detail || 'Something went wrong.'}{' '}
              <a href={`mailto:${CONFIG.email}`}>Email me instead</a>.
            </p>
          )}
        </div>
      </form>
      <SpiralCta
        href={`mailto:${CONFIG.email}`}
        side="right"
        point="down"
        id="mail"
        lead="Want to attach a file?"
        action="open mail"
      />
    </section>
  );
}
