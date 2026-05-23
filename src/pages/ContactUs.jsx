import PageBanner from '../components/PageBanner.jsx';
import ContactForm from '../components/ContactForm.jsx';
import OfficeMap from '../components/OfficeMap.jsx';
import { useReveal } from '../lib/useReveal.js';

const CONTACT_METHODS = [
  {
    tag: '[CH_01]',
    title: 'Call Directly',
    subtitle: 'Mon–Fri / 9:00–18:00 ET',
    value: '(866) 857-7875',
    href: 'tel:8668577875',
  },
  {
    tag: '[CH_02]',
    title: 'Email Support',
    subtitle: 'Replies within one business day.',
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
        title="Get In Touch"
        eyebrow="Contact"
        index="[06]"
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
                <span className="contact-method-tag">{m.tag}</span>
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
          <div className="contact-body-grid">
            <div className="contact-form-card reveal" ref={formRef}>
              <span className="section-head__index">[01] // TRANSMIT</span>
              <h2 className="section-head__title">Send a message</h2>
              <p className="section-head__lead">
                Tell us about your facility and we&rsquo;ll be in touch within
                one business day.
              </p>
              <ContactForm submitLabel="Send Message" />
            </div>

            <div className="contact-offices reveal reveal-delay-1" ref={officesRef}>
              <span className="section-head__index">[02] // FIELD OFFICES</span>
              <h2 className="section-head__title">Visit in person</h2>
              <ul className="office-list">
                {OFFICES.map((o, idx) => (
                  <li className="office-card" key={o.label}>
                    <div
                      className="office-card-thumb"
                      style={{ backgroundImage: `url('${o.image}')` }}
                      role="img"
                      aria-label={o.city}
                    />
                    <div className="office-card-body">
                      <span className="office-card-tag">
                        [SITE_{String(idx + 1).padStart(2, '0')}]
                      </span>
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
