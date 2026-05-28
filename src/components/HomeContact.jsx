import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useScrollReveal } from '../lib/scroll/useScrollReveal.js';
import { useSplitWords } from '../lib/scroll/useSplitWords.js';
import { useMagnetic } from '../lib/scroll/useMagnetic.js';
import { mergeRefs } from '../lib/scroll/mergeRefs.js';

function isEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

/**
 * Yellow full-bleed CTA panel. Captures an email and posts to the existing
 * /api/contact endpoint with a friendly "newsletter-style" payload.
 */
export default function HomeContact() {
  const panelRef = useScrollReveal({ variant: 'scaleIn', distance: 56, stagger: 0.05 });
  const titleSplit = useSplitWords();
  const titleReveal = useScrollReveal({ variant: 'splitMask', delay: 0.1 });
  const submitRef = useMagnetic({ strength: 0.3, radius: 110 });
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  async function onSubmit(e) {
    e.preventDefault();
    if (!isEmail(email)) {
      setStatus({ state: 'error', message: '> A valid email is required.' });
      return;
    }

    setStatus({ state: 'loading', message: '> Transmitting…' });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Web Lead',
          email,
          tel: '',
          zip: '',
          message: 'Requested an assessment via Initiate The Kinetic Shift.',
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Submission failed.');
      }

      setStatus({ state: 'success', message: '> Received. We will reach out shortly.' });
      setEmail('');
    } catch (err) {
      setStatus({
        state: 'error',
        message: '> ' + (err.message || 'Something went wrong. Please try again.'),
      });
    }
  }

  return (
    <section className="home-contact page-section page-section--accent">
      <div className="container">
        <div className="home-contact-grid reveal" ref={panelRef}>
          <h2 className="home-contact__title" ref={mergeRefs(titleSplit, titleReveal)}>
            Initiate
            <br />
            The Shift.
          </h2>
          <p className="home-contact__lead">
            Join the next wave of energy commerce. Complete a quick assessment
            and discover your savings opportunity for your facility.
          </p>

          <form className="inline-capture home-contact__capture" onSubmit={onSubmit}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              aria-label="Email address"
              required
            />
            <button type="submit" disabled={status.state === 'loading'} ref={submitRef}>
              {status.state === 'loading' ? 'Sending' : 'Submit'}
            </button>
          </form>

          {status.message && (
            <p
              className={`home-contact__status ${
                status.state === 'error'
                  ? 'is-error'
                  : status.state === 'success'
                  ? 'is-success'
                  : ''
              }`}
              role="status"
            >
              {status.message}
            </p>
          )}

          <Link to="/contact-us" className="home-contact__link">
            Or contact our team directly <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
