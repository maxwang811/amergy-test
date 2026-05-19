import ContactForm from '../components/ContactForm.jsx';

const LINKEDIN_ICON = '/images/icons/linkedin_blue.svg';

const TEAM = [
  {
    name: 'Bill Wang, CEO and Founder',
    avatar: '/images/team/meet_avatar_1.jpg',
    linkedin: 'https://www.linkedin.com/in/bill-wang-73572068',
    bio: `As the founder of Amergy Solar, Bill has been in the industry since 2009. Under his management, Amergy Solar has become the 16th largest national solar developers with revenue ranging from $90k- $50 million. Bill's experience and networks have enabled him to take part in projects all over the US including utility scale systems. His connections have facilitated Amergy's expansion of their commercial division with private funding as well as traditional funds. Prior to Amergy, he worked in the pharmaceutical and financial industries in various management capacities. He began his professional career as a surgeon.`,
  },
  {
    name: 'Vanessa Yao, COO',
    avatar: '/images/team/meet_avatar_2.jpg',
    linkedin: 'https://www.linkedin.com/in/vanessa-yao-b25875115',
    bio: `Vanessa Yao is the Chief Operating Officer of Amergy Solar, with over 7 years of experience in the solar energy industry. She is renowned for her ability to successfully implement operational procedures and her passion for sustainable development, making her an essential member of the Amergy executive team. She advocates for an organizational culture that values organization, simplicity, and efficiency, and has played a significant role in solar energy sales, project management, and operations, giving Amergy a competitive advantage in these areas. She is dedicated to driving progress and development in operations.`,
  },
  {
    name: 'Jim DeCicco, CIO',
    avatar: '/images/team/avatar_gray.svg',
    linkedin: null,
    bio: `Jim has been in the solar business for over 17+ years. Prior to that, he was an Executive Vice President for a New York Stock Exchange real estate investment trust (REIT), a shopping center and apartment trust with properties in 41 states. At the trust, he was responsible for acquisitions, leasing and dealing with Wall Street and the banking industry.

His experience in the solar industry lies in the sale of commercial and industrial solar systems. Because of his past experience in dealing with the banking industry, Jim has developed several solar financial models for both private and institutional investors. At Amergy Solar he has overseen these models and utilized his knowledge of solar-specific tax implications to produce sales.`,
  },
  {
    name: 'Frank DeCicco, CCO',
    avatar: '/images/team/avatar_gray.svg',
    linkedin: 'https://www.linkedin.com/in/frank-decicco-32056789',
    bio: `Frank had 20+ years of experience in Operations Management for a major Fortune 500 Company before entering the solar business. In 2010, Frank started out in the industry by selling residential solar systems. He later expanded into selling commercial solar and became the Commercial Sales Manager for one of the largest solar companies in the North East before joining the Amergy Solar team in 2018. To this date, he has put over 20MW of residential and C&I solar systems into operation.`,
  },
];

export default function MeetTheTeam() {
  return (
    <div className="meet-page">
      <div className="main-img-part">
        <div className="main-img" style={{ backgroundImage: "url('/images/hero/meet_main.png')" }}>
          <div className="over" />
          <div className="container">
            <div className="row">
              <div className="main-text-part">
                <h1>Amergy Solar A Long Term Partner</h1>
                <p>
                  We believe the future of alternative energy rests in our simple and accessible solar power systems. Since 2009, our experienced project management teams have led over 9,000 homeowners and 300 commercial and government entities through the financing and installation process. We provide affordable solutions to help homeowners and businesses lower energy costs and protect the environment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="meet-the-team-part">
        <div className="container">
          <div className="row">
            <h2>Meet The Team</h2>
            {TEAM.map((m) => (
              <div className="meet-item" key={m.name}>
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
                        {m.name} <img src={LINKEDIN_ICON} alt="LinkedIn" />
                      </a>
                    ) : (
                      m.name
                    )}
                  </div>
                  {m.bio.split('\n\n').map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ContactForm variant="home" />
    </div>
  );
}
