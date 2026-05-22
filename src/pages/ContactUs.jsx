import PageBanner from '../components/PageBanner.jsx';
import ContactForm from '../components/ContactForm.jsx';
import OfficeMap from '../components/OfficeMap.jsx';
import { useReveal } from '../lib/useReveal.js';

const CONTACT_METHODS = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M5 4h3l2 5-2.5 1.5a11 11 0 005 5L14 13l5 2v3a2 2 0 01-2 2A14 14 0 013 6a2 2 0 012-2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
    title: 'Call directly',
    subtitle: 'Mon–Fri, 9:00am–6:00pm ET',
    value: '(866) 857-7875',
    href: 'tel:8668577875',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M3 7l9 6 9-6" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
    title: 'Email support',
    subtitle: 'We respond within one business day.',
    value: 'info@amergysolar.com',
    href: 'mailto:info@amergysolar.com',
  },
];

const OFFICES = [
  {
    label: 'Headquarters',
    city: 'Monmouth Junction, NJ',
    address: '1100 Cornwall Road, Suite 202, Monmouth Junction NJ 08852',
    image: '/images/portfolio/commercial_main.jpg',
  },
  {
    label: 'New York Office',
    city: 'New York, NY',
    address: '295 Madison Avenue, 12th Floor, New York NY 10017',
    image: '/images/portfolio/Jersey City, NJ 1MW.jpg',
  },
  {
    label: 'California Office',
    city: 'Irvine, CA',
    address: '2030 Main Street, Suite 1300, Irvine CA 92614',
    image: '/images/portfolio/Bakery Field, CA 2.1MW.jpg',
  },
];

const ALL_MARKERS = [
  { position: { lat: 40.3826, lng: -74.5546 }, title: 'Amergy Solar HQ — Monmouth Junction NJ' },
  { position: { lat: 40.7531, lng: -73.9826 }, title: 'Amergy Solar — New York NY' },
  { position: { lat: 33.6790, lng: -117.8463 }, title: 'Amergy Solar — Irvine CA' },
];

export default function ContactUs() {
  const methodsRef = useReveal();
  const formRef    = useReveal();
  const officesRef = useReveal();

  return (
    <main className="contact-page">
      <PageBanner
        image="/images/hero/contact.jpg"
        title="Get in touch."
        eyebrow="Contact"
      >
        <p>
          Reach out for a project consultation, financing question, or a free
          assessment of your facility&rsquo;s solar potential.
        </p>
      </PageBanner>

      <section className="contact-methods">
        <div className="container">
          <div className="contact-methods-grid reveal" ref={methodsRef}>
            {CONTACT_METHODS.map((m) => (
              <a className="contact-method-card" key={m.title} href={m.href}>
                <span className="card-icon">{m.icon}</span>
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

      <section className="contact-body">
        <div className="container">
          <div className="contact-body-grid">
            <div className="contact-form-card reveal" ref={formRef}>
              <span className="section-eyebrow">Send a message</span>
              <h2 className="section-title">We&rsquo;re here to help.</h2>
              <p className="section-lead">
                Tell us about your facility and we&rsquo;ll be in touch within
                one business day.
              </p>
              <ContactForm submitLabel="Send message" />
            </div>

            <div className="contact-offices reveal reveal-delay-1" ref={officesRef}>
              <span className="section-eyebrow">Our offices</span>
              <h2 className="section-title">Visit us in person.</h2>
              <ul className="office-list">
                {OFFICES.map((o) => (
                  <li className="office-card" key={o.label}>
                    <div
                      className="office-card-thumb"
                      style={{ backgroundImage: `url('${o.image}')` }}
                      role="img"
                      aria-label={o.city}
                    />
                    <div className="office-card-body">
                      <span className="office-card-label">{o.label}</span>
                      <h4>{o.city}</h4>
                      <p>{o.address}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="office-map">
                <OfficeMap markers={ALL_MARKERS} zoom={4} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
