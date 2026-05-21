import ContactForm from './ContactForm.jsx';

/**
 * Bottom "Discover your solar potential today" lead-capture block.
 */
export default function HomeContact() {
  return (
    <section className="home-contact">
      <div className="container">
        <div className="row">
          <div className="col-md-6 contact-left">
            <h2>Discover your solar potential today</h2>
            <p>
              Complete a quick assessment and discover your energy savings
              opportunity. We respect your privacy and will never share your
              information.
            </p>
          </div>
          <div className="col-md-6">
            <ContactForm submitLabel="SUBMIT" />
          </div>
        </div>
      </div>
    </section>
  );
}
