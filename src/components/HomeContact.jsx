import ContactForm from './ContactForm.jsx';

/**
 * Bottom "Discover your solar potential today" lead-capture block —
 * dark indigo panel on the left, white form card on the right.
 */
export default function HomeContact() {
  return (
    <section className="home-contact">
      <div className="container">
        <div className="home-contact-grid">
          <div className="home-contact-panel">
            <span className="section-eyebrow">Get a Free Assessment</span>
            <h2>Discover your solar potential today</h2>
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

          <div className="home-contact-form card">
            <h3>Send a Message</h3>
            <ContactForm submitLabel="SUBMIT" />
          </div>
        </div>
      </div>
    </section>
  );
}
