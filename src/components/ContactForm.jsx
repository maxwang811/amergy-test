import { useState } from 'react';

const initialState = {
  name: '',
  email: '',
  tel: '',
  zip: '',
  message: '',
};

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export default function ContactForm({ submitLabel = 'Send' }) {
  const [values, setValues] = useState(initialState);
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  const update = (key) => (e) =>
    setValues((v) => ({ ...v, [key]: e.target.value }));

  async function onSubmit(e) {
    e.preventDefault();

    if (!values.name.trim()) {
      setStatus({ state: 'error', message: 'Name is required.' });
      return;
    }
    if (!values.email.trim() || !isEmail(values.email)) {
      setStatus({ state: 'error', message: 'A valid email is required.' });
      return;
    }

    setStatus({ state: 'loading', message: 'Sending\u2026' });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Submission failed.');
      }

      setStatus({
        state: 'success',
        message: 'Thanks! We will be in touch soon.',
      });
      setValues(initialState);
    } catch (err) {
      setStatus({
        state: 'error',
        message:
          err.message ||
          'Something went wrong sending your message. Please try again.',
      });
    }
  }

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate>
      <div className="form-grid">
        <div className="item">
          <div className="item-left">
            <label htmlFor="cf-name">[01] Name</label>
            <input
              id="cf-name"
              type="text"
              name="name"
              value={values.name}
              onChange={update('name')}
              autoComplete="name"
              required
            />
          </div>
          <div className="item-right">
            <label htmlFor="cf-email">[02] Email</label>
            <input
              id="cf-email"
              type="email"
              name="email"
              value={values.email}
              onChange={update('email')}
              autoComplete="email"
              required
            />
          </div>
        </div>

        <div className="item">
          <div className="item-left">
            <label htmlFor="cf-tel">[03] Phone</label>
            <input
              id="cf-tel"
              type="tel"
              name="tel"
              value={values.tel}
              onChange={update('tel')}
              autoComplete="tel"
            />
          </div>
          <div className="item-right">
            <label htmlFor="cf-zip">[04] ZIP</label>
            <input
              id="cf-zip"
              type="text"
              name="zip"
              value={values.zip}
              onChange={update('zip')}
              autoComplete="postal-code"
            />
          </div>
        </div>

        <div className="item item-message">
          <label htmlFor="cf-message">[05] Message</label>
          <textarea
            id="cf-message"
            name="message"
            rows="4"
            value={values.message}
            onChange={update('message')}
          />
        </div>
      </div>

      <div className="send-row">
        <button
          type="submit"
          className="send"
          disabled={status.state === 'loading'}
        >
          {status.state === 'loading' ? '> Transmitting\u2026' : `[${submitLabel}]`}
        </button>
        {status.message && (
          <span
            className={`form-status ${
              status.state === 'error'
                ? 'is-error'
                : status.state === 'success'
                ? 'is-success'
                : ''
            }`}
            role="status"
          >
            {status.message}
          </span>
        )}
      </div>
    </form>
  );
}
