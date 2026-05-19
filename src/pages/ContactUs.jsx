import { useEffect, useRef } from 'react';
import { LoadScript, GoogleMap, Marker, InfoWindow } from '@react-google-maps/api';
import ContactForm from '../components/ContactForm.jsx';

const KEY = import.meta.env.VITE_GOOGLE_MAPS_KEY;

const EAST = {
  center: { lat: 40.4167, lng: -74.5326 },
  markers: [
    { name: 'Headquarter', position: { lat: 40.4167, lng: -74.5326 }, des: '1100 Cornwall Rd. Suite 202, Monmouth Junction NJ 08852' },
    { name: 'NY Office', position: { lat: 40.7518, lng: -73.982 }, des: '295 Madison Ave, 12th FL, New York, NY 10017' },
  ],
};

const WEST = {
  center: { lat: 33.6833, lng: -117.8557 },
  markers: [
    { name: 'CA Office', position: { lat: 33.6833, lng: -117.8557 }, des: '2030 Main Street, Suite 1300, Irvine, CA, 92614' },
  ],
};

function OfficeMap({ data }) {
  return (
    <GoogleMap
      mapContainerStyle={{ width: '100%', height: '100%' }}
      center={data.center}
      zoom={7}
      options={{ streetViewControl: false, mapTypeControl: false }}
    >
      {data.markers.map((m, i) => (
        <Marker key={m.name} position={m.position} title={m.name}>
          {i === 0 && (
            <InfoWindow position={m.position}>
              <div className="map-info">{m.des}</div>
            </InfoWindow>
          )}
        </Marker>
      ))}
    </GoogleMap>
  );
}

export default function ContactUs() {
  // Scroll to top on mount so the fixed purple header doesn't cover content
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="contact-page-v4">
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <a href="https://www.linkedin.com/company/amergy-solar/" target="_blank" rel="noreferrer">
              <h3>
                Contact Us<img src="/images/icons/linkedin_blue.svg" alt="LinkedIn" />
              </h3>
            </a>
            <p>
              You&rsquo;re welcome to contact us through phone, email, or the message form below. We&rsquo;re here to assist you!
              <br />
              <span>Phone: (866) 857-7875</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
              <span className="email-part">Email: info@amergysolar.com</span>
            </p>
            <ContactForm variant="page" />
          </div>

          <LoadScript googleMapsApiKey={KEY} language="en">
            <div className="col-md-6">
              <div className="map-part map-part-v2">
                <div className="map-title">Amergy East Coast</div>
                <div className="map-des-part">
                  <div className="map-title-2">Headquarter</div>
                  <div className="map-des">
                    <p>1100 Cornwall Road<br />Suite 202<br />Monmouth Junction NJ 08852</p>
                  </div>
                  <div className="map-title-2">NY Office</div>
                  <div className="map-des">
                    <p>295 Madison Avenue<br />12th Floor<br />New York NY 10017</p>
                  </div>
                </div>
                <div className="map">
                  <OfficeMap data={EAST} />
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="map-part map-part-v2">
                <div className="map-title">Amergy West Coast</div>
                <div className="map-des-part">
                  <div className="map-title-2">CA Office</div>
                  <div className="map-des">
                    <p>2030 Main Street<br />Suite 1300<br />Irvine CA 92614</p>
                  </div>
                </div>
                <div className="map">
                  <OfficeMap data={WEST} />
                </div>
              </div>
            </div>
          </LoadScript>
        </div>
      </div>
    </div>
  );
}
