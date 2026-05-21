import PageBanner from '../components/PageBanner.jsx';
import TradeOrgs from '../components/TradeOrgs.jsx';
import HomeContact from '../components/HomeContact.jsx';
import team from '../data/team.json';

const EXPERTISE = [
  {
    label: 'Community Solar Solutions:',
    body: 'We excel in community solar initiatives, providing accessible and cost-effective renewable energy options for communities and businesses alike.',
  },
  {
    label: 'Investment and Financing:',
    body: 'Our team is adept at structuring investment opportunities and securing financing for diverse renewable energy projects, ensuring their successful implementation.',
  },
  {
    label: 'Proven Track Record:',
    body: 'With years of experience, Amergy Solar has successfully developed and managed numerous large-scale solar projects in New Jersey and New York State, including prominent installations like Jersey Shore Ice Rink, Igloo Ice Rink, and many more.',
  },
];

const WHY = [
  {
    label: 'Professional Team:',
    body: 'Backed by a dedicated team of experts, we deliver tailored solutions to meet the unique needs of each project, from inception to operation.',
  },
  {
    label: 'Comprehensive Services:',
    body: 'From project development and financing to construction supervision and ongoing asset operation, we provide end-to-end support for industrial and commercial applications.',
  },
  {
    label: 'Sustainable Innovation:',
    body: 'Amergy Solar is committed to leveraging solar energy to support a greener future, driving innovation and sustainability in every project we undertake.',
  },
];

export default function AboutUs() {
  return (
    <main className="about-us-page">
      <PageBanner
        image="/images/hero/meet_main.png"
        title="About Us"
      >
        <p>
          Amergy Solar is your partner in harnessing clean, renewable energy
          for a sustainable future. Specializing in serving the commercial and
          industrial sectors, we offer comprehensive solutions for community
          solar, investment opportunities, and financing across a range of
          renewable energy projects.
        </p>
      </PageBanner>

      <section className="img-text-section">
        <div className="container">
          <div className="part-img-text">
            <div className="part-text">
              <h3>Our Expertise</h3>
              {EXPERTISE.map((item) => (
                <div className="p-item" key={item.label}>
                  <img
                    className="check-img"
                    src="/images/icons/check.svg"
                    alt=""
                  />
                  {item.label}
                  <span> {item.body}</span>
                </div>
              ))}
            </div>
            <div className="part-img">
              <div
                className="img"
                style={{ backgroundImage: "url('/images/portfolio/commercial_main.jpg')" }}
              />
            </div>
          </div>

          <div className="part-img-text">
            <div className="part-text">
              <h3>Why Choose Amergy Solar?</h3>
              {WHY.map((item) => (
                <div className="p-item" key={item.label}>
                  <img
                    className="check-img"
                    src="/images/icons/check.svg"
                    alt=""
                  />
                  {item.label}
                  <span> {item.body}</span>
                </div>
              ))}
            </div>
            <div className="part-img">
              <div
                className="img"
                style={{ backgroundImage: "url('/images/portfolio/Tinton Falls, NJ 1.8MW.jpg')" }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="img-text-section-small">
        <div
          className="main-img-small"
          style={{ backgroundImage: "url('/images/hero/meetin_1.png')" }}
        >
          <div className="over" />
          <div className="container">
            <div className="main-text-small">
              <p>
                Partner with Amergy Solar and join us in building a brighter,
                cleaner tomorrow through renewable energy solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="meet-team-section">
        <div className="container">
          <div className="section-head">
            <h2>Meet The Team</h2>
          </div>
        </div>

        <div className="meet-page">
          <div className="meet-the-team-part">
            <div className="container">
              {team.map((m) => (
                <div className="meet-item" key={m.id}>
                  <div className="item-left">
                    {m.linkedin ? (
                      <a href={m.linkedin} target="_blank" rel="noreferrer">
                        <img className="avatar-img" src={m.avatar} alt={m.name} />
                      </a>
                    ) : (
                      <img className="avatar-img" src={m.avatar} alt={m.name} />
                    )}
                  </div>
                  <div className="item-right">
                    <div className="name">
                      {m.linkedin ? (
                        <a href={m.linkedin} target="_blank" rel="noreferrer">
                          {m.name}, {m.title}
                          <img src="/images/icons/linkedin_blue.svg" alt="LinkedIn" />
                        </a>
                      ) : (
                        <span>
                          {m.name}, {m.title}
                        </span>
                      )}
                    </div>
                    {m.bio.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <TradeOrgs />
      <HomeContact />
    </main>
  );
}
