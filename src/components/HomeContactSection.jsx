import ContactForm from './ContactForm.jsx';

export default function HomeContactSection() {
  return (
    <section className="home-contact">
      <div className="home-contact-inner">
        <div className="home-contact-copy">
          <h2>Discover your solar potential today</h2>
          <p>Complete a quick assessment and discover your energy savings opportunity.</p>
        </div>
        <div className="home-contact-form-wrap">
          <ContactForm variant="hero" />
        </div>
      </div>
    </section>
  );
}
