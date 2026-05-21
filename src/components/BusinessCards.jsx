/**
 * "Amergy Solar Business" two-card section from the original home.php
 * — Community Solar and Renewable Energy Investments.
 */
const CARDS = [
  {
    title: 'Community Solar',
    icon: '/images/business/business_2.svg',
    bg: '/images/business/bussiness_1.jpg',
    lines: [
      'Offering community solar solutions',
      'Providing renewable energy options for communities',
      'Supporting sustainable development within communities',
    ],
  },
  {
    title: 'Renewable Energy Investments',
    icon: '/images/business/business_1.svg',
    bg: '/images/business/bussiness_2.jpg',
    lines: [
      'Solar installations',
      'Energy storage systems',
      'EV chargers',
      'Energy storage solutions',
      'Financing support for various renewable energy projects',
    ],
  },
];

export default function BusinessCards() {
  return (
    <section className="business-part">
      <div className="container">
        <div className="business-title">Amergy Solar Business</div>
        <div className="business-des">
          Amergy Solar specializes in serving the commercial and industrial
          sectors, with a primary focus on community solar, investment
          opportunities, and financing for a wide range of renewable energy
          projects.
        </div>

        <div className="business-content">
          <div className="row">
            {CARDS.map((c) => (
              <div className="col-md-6" key={c.title}>
                <div
                  className="business-item"
                  style={{ backgroundImage: `url('${c.bg}')` }}
                >
                  <div className="bg" />
                  <div className="text-part">
                    <div className="text-title">{c.title}</div>
                    <img className="text-img" src={c.icon} alt="" aria-hidden="true" />
                    <div className="text">
                      {c.lines.map((l, i) => (
                        <div key={i}>{l}</div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
