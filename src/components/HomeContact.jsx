import ContactForm from './ContactForm.jsx';
import { useReveal } from '../lib/useReveal.js';

/**
 * Lead-capture block: calm gray info panel on the left, white form card on
 * the right.
 */
export default function HomeContact() {
  const panelRef = useReveal();
  const formRef  = useReveal();

  return (
    <section className="home-contact">
      <div className="container">
        <div className="home-contact-grid">
          <div className="home-contact-panel reveal" ref={panelRef}>
            <span className="section-eyebrow">Get a free assessment</span>
            <h2>Discover your solar potential.</h2>
            <p>
              Complete a quick assessment and discover your energy savings
              opportunity. We respect your privacy and will never share your
              information.
            </p>

            <ul className="home-contact-points">
              <li>
                <span className="dot" />
                <span>Tailored proposals for your facility</span>
              </li>
              <li>
                <span className="dot" />
                <span>No capital expense financing options</span>
              </li>
              <li>
                <span className="dot" />
                <span>End-to-end engineering &amp; operations</span>
              </li>
            </ul>
          </div>

          <div className="home-contact-form reveal reveal-delay-1" ref={formRef}>
            <h3>Send a message</h3>
            <ContactForm submitLabel="Send" />
          </div>
        </div>
      </div>
    </section>
  );
}
