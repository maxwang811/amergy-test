import ContactForm from '../components/ContactForm.jsx';
import OfficeMap from '../components/OfficeMap.jsx';

// Approximate coordinates for each Amergy Solar office.
const EAST_MARKERS = [
  {
    position: { lat: 40.3826, lng: -74.5546 },
    title: 'Amergy Solar HQ — Monmouth Junction NJ',
  },
  {
    position: { lat: 40.7531, lng: -73.9826 },
    title: 'Amergy Solar — New York NY',
  },
];

const WEST_MARKERS = [
  {
    position: { lat: 33.6790, lng: -117.8463 },
    title: 'Amergy Solar — Irvine CA',
  },
];

export default function ContactUs() {
  return (
    <main className="contact-page">
      <div className="container">
        <h3>
          <a
            href="https://www.linkedin.com/company/amergy-solar/"
            target="_blank"
            rel="noreferrer"
          >
            Contact Us
            <img src="/images/icons/linkedin_blue.svg" alt="LinkedIn" />
          </a>
        </h3>

        <div className="lead">
          You're welcome to contact us through phone, email, or the message
          form below. We're here to assist you!
          <div className="channels">
            <span>Phone: (866) 857-7875</span>
            <span>Email: info@amergysolar.com</span>
          </div>
        </div>

        <ContactForm />

        <div className="row maps-row">
          <div className="col-md-6">
            <div className="map-block">
              <div className="map-title">Amergy East Coast</div>
              <div className="map-des-part">
                <div className="map-title-2">Headquarter</div>
                <div className="map-des">
                  <p>
                    1100 Cornwall Road
                    <br />
                    Suite 202
                    <br />
                    Monmouth Junction NJ 08852
                  </p>
                </div>

                <div className="map-title-2">NY Office</div>
                <div className="map-des">
                  <p>
                    295 Madison Avenue
                    <br />
                    12th Floor
                    <br />
                    New York NY 10017
                  </p>
                </div>
              </div>

              <div className="map">
                <OfficeMap markers={EAST_MARKERS} zoom={8} />
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="map-block">
              <div className="map-title">Amergy West Coast</div>
              <div className="map-des-part">
                <div className="map-title-2">CA Office</div>
                <div className="map-des">
                  <p>
                    2030 Main Street
                    <br />
                    Suite 1300
                    <br />
                    Irvine CA 92614
                  </p>
                </div>
              </div>

              <div className="map">
                <OfficeMap markers={WEST_MARKERS} zoom={12} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
