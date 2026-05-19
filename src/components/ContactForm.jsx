import { useState } from 'react';

const EMAIL_RE = /^([A-Za-z0-9_\-.])+@([A-Za-z0-9_\-.])+\.([A-Za-z]{2,8})$/;

const blank = { name: '', email: '', tel: '', code: '', message: '' };

export default function ContactForm({ variant = 'home' }) {
  const [form, setForm] = useState(blank);
  const [submitting, setSubmitting] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const send = async () => {
    if (!form.name.trim()) {
      alert('Name is required');
      return;
    }
    if (!form.email.trim()) {
      alert('Email is required');
      return;
    }
    if (!EMAIL_RE.test(form.email.trim())) {
      alert('Please enter your vaild email');
      return;
    }

    setSubmitting(true);

    // 1) GraphQL mutation to sflow.io (matches original)
    const query = `mutation sendEmailForAmergysolar($to: String!, $message: String!, $subject: String! ) {
      sendEmailForAmergysolar(to: $to, message: $message, subject: $subject)
    }`;

    const body = `
      Name: ${form.name}<br>
      Email: ${form.email}<br>
      Tel: ${form.tel}<br>
      ZIP Code: ${form.code}<br>
      Message: ${form.message}<br>
    `;

    let ok = false;
    try {
      const res = await fetch('https://api.sflow.io/graphql', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          query,
          variables: {
            to: 'jeff.fang@easiio.com',
            message: body,
            subject: 'contact us',
          },
        }),
      });
      const data = await res.json();
      ok = !!(data?.data?.sendEmailForAmergysolar);
    } catch {
      ok = false;
    }

    // 2) Form-data POST to amergysolar.com CRM (matches original)
    try {
      const fd = new FormData();
      fd.append('name', form.name);
      fd.append('email', form.email);
      fd.append('mobile', form.tel);
      fd.append('zip', form.code);
      fd.append('company', '');
      fd.append('message', form.message);
      await fetch('https://system.amergysolar.com/api/Customer/en', {
        method: 'POST',
        body: fd,
      });
    } catch {
      /* swallow — original ignores errors */
    }

    setSubmitting(false);
    if (ok) {
      alert('success');
      setForm(blank);
    } else {
      alert('fail');
    }
  };

  if (variant === 'hero') {
    return (
      <form className="hero-contact-form" onSubmit={(e) => e.preventDefault()}>
        <input
          className="pill-input"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={set('name')}
        />
        <input
          className="pill-input"
          name="tel"
          placeholder="Phone number"
          value={form.tel}
          onChange={set('tel')}
        />
        <input
          className="pill-input"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={set('email')}
        />
        <textarea
          className="pill-input pill-textarea"
          name="message"
          rows="4"
          placeholder="Message"
          value={form.message}
          onChange={set('message')}
        />
        <button
          type="button"
          className="pill-submit"
          onClick={send}
          disabled={submitting}
        >
          Submit
        </button>
        <p className="hero-contact-disclaimer">
          We respect your privacy and will never share your information.
        </p>
      </form>
    );
  }

  if (variant === 'page') {
    return (
      <form onSubmit={(e) => e.preventDefault()}>
        <div className="item">
          <div className="item-left">
            <label>Name</label>
            <input className="input-name" name="name" value={form.name} onChange={set('name')} />
          </div>
          <div className="item-right">
            <label>Email</label>
            <input className="input-email" name="email" value={form.email} onChange={set('email')} />
          </div>
        </div>
        <div className="item">
          <div className="item-left">
            <label>Tel</label>
            <input className="input-tel" name="tel" value={form.tel} onChange={set('tel')} />
          </div>
          <div className="item-right">
            <label>ZIP Code</label>
            <input className="input-code" name="code" value={form.code} onChange={set('code')} />
          </div>
        </div>
        <div className="item item-message">
          <label>Message</label>
          <textarea name="message" rows="3" value={form.message} onChange={set('message')} />
        </div>
        <div className="send-part">
          <div
            className="send"
            onClick={send}
            role="button"
            style={{ pointerEvents: submitting ? 'none' : 'auto', opacity: submitting ? 0.6 : 1 }}
          >
            SEND
          </div>
        </div>
      </form>
    );
  }

  // home variant (compact, placeholder-only labels, purple section bg)
  return (
    <div className="contact-section">
      <div className="container">
        <div className="row">
          <div className="contact-left col-md-5">
            <h3>Let&rsquo;s go Solar! </h3>
            <p>Give us your questions, concerns, and business inquiries. We will get back to you in 24 hours.</p>
          </div>
          <div className="contact-right offset-md-1 col-md-6">
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="item">
                <div className="item-left">
                  <input className="input-name" name="name" placeholder="Name" value={form.name} onChange={set('name')} />
                </div>
                <div className="item-right">
                  <input className="input-email" name="email" placeholder="Email" value={form.email} onChange={set('email')} />
                </div>
              </div>
              <div className="item">
                <div className="item-left">
                  <input className="input-tel" name="tel" placeholder="Tel" value={form.tel} onChange={set('tel')} />
                </div>
                <div className="item-right">
                  <input className="input-code" name="code" placeholder="ZIP Code" value={form.code} onChange={set('code')} />
                </div>
              </div>
              <div className="item item-message">
                <textarea name="message" rows="3" placeholder="Message" value={form.message} onChange={set('message')} />
              </div>
              <div
                className="send"
                onClick={send}
                role="button"
                style={{ pointerEvents: submitting ? 'none' : 'auto', opacity: submitting ? 0.6 : 1 }}
              >
                SEND
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
