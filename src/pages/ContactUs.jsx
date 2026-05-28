import PageBanner from '../components/PageBanner.jsx';
import ContactForm from '../components/ContactForm.jsx';
import { useReveal } from '../lib/useReveal.js';

const CONTACT_METHODS = [
  {
    title: 'Call Directly',
    subtitle: 'Mon–Fri / 9:00–18:00 ET',
    value: '(866) 857-7875',
    href: 'tel:8668577875',
  },
  {
    title: 'Email Support',
    subtitle: 'Replies within one business day.',
    value: 'info@amergysolar.com',
    href: 'mailto:info@amergysolar.com',
  },
];

const ASSURANCES = [
  'Reply within 1 business day',
  'Free facility assessment',
  'No spam — ever',
];

export default function ContactUs() {
  const methodsRef = useReveal();
  const formRef    = useReveal();
  const assureRef  = useReveal();

  return (
    <main className="contact-page">
      <PageBanner
        image="/images/hero/contact.jpg"
        bgImage="/images/hero/contact.jpg"
        title="Get In Touch"
        eyebrow="Contact"
        showImage={false}
      >
        <p>
          Reach out for a project consultation, financing question, or a free
          assessment of your facility&rsquo;s solar potential.
        </p>
      </PageBanner>

      <section className="contact-methods page-section page-section--no-border">
        <div className="container">
          <div className="contact-methods-grid reveal" ref={methodsRef}>
            {CONTACT_METHODS.map((m) => (
              <a className="contact-method-card" key={m.title} href={m.href}>
                <div className="contact-method-text">
                  <span className="contact-method-eyebrow">{m.title}</span>
                  <h3>{m.value}</h3>
                  <p>{m.subtitle}</p>
                </div>
                <span className="contact-method-arrow" aria-hidden="true">→</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-body page-section">
        <div className="container">
          <div className="contact-body-center">
            <div className="contact-form-card reveal" ref={formRef}>
              <span className="section-head__index">[ 02 ] // Send a Message</span>
              <h2 className="section-head__title">Send a message</h2>
              <p className="section-head__lead">
                Tell us about your facility and we&rsquo;ll be in touch within
                one business day.
              </p>
              <ContactForm submitLabel="Send Message" />
            </div>

            <ul className="contact-assurance reveal reveal-delay-1" ref={assureRef}>
              {ASSURANCES.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
