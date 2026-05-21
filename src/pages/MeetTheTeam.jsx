import PageBanner from '../components/PageBanner.jsx';
import HomeContact from '../components/HomeContact.jsx';
import team from '../data/team.json';

const LINKEDIN_ICON = '/images/icons/linkedin_blue.svg';

function TeamItem({ member }) {
  const fullName = `${member.name}, ${member.title}`;
  return (
    <div className="meet-item">
      <div className="item-left">
        {member.linkedin ? (
          <a href={member.linkedin} target="_blank" rel="noreferrer" aria-label={`${member.name} on LinkedIn`}>
            <img className="avatar-img" src={member.avatar} alt={member.name} />
          </a>
        ) : (
          <img className="avatar-img" src={member.avatar} alt={member.name} />
        )}
      </div>
      <div className="item-right">
        <div className="name">
          {member.linkedin ? (
            <a href={member.linkedin} target="_blank" rel="noreferrer">
              {fullName}
              <img src={LINKEDIN_ICON} alt="LinkedIn" />
            </a>
          ) : (
            <span>{fullName}</span>
          )}
        </div>
        {member.bio.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
    </div>
  );
}

export default function MeetTheTeam() {
  return (
    <main className="meet-page">
      <PageBanner image="/images/hero/meet_main.png" title="Amergy Solar A Long Term Partner">
        <p>
          We believe the future of alternative energy rests in our simple and
          accessible solar power systems. Since 2009, our experienced project
          management teams have led over 9,000 homeowners and 300 commercial
          and government entities through the financing and installation
          process. We provide affordable solutions to help homeowners and
          businesses lower energy costs and protect the environment.
        </p>
      </PageBanner>

      <section className="meet-the-team-part">
        <div className="container">
          <h2>Meet The Team</h2>
          {team.map((m) => (
            <TeamItem key={m.id} member={m} />
          ))}
        </div>
      </section>

      <HomeContact />
    </main>
  );
}
