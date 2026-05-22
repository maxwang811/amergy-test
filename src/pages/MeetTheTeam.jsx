import PageBanner from '../components/PageBanner.jsx';
import team from '../data/team.json';

function TeamCard({ member }) {
  const bio = Array.isArray(member.bio) ? member.bio.join(' ') : member.bio || '';

  return (
    <article className="team-card card">
      <div
        className="team-card-avatar"
        style={{ backgroundImage: `url('${member.avatar}')` }}
        role="img"
        aria-label={member.name}
      />
      <div className="team-card-body">
        <h3>{member.name}</h3>
        <div className="team-card-role">{member.title}</div>
        <p className="team-card-bio">{bio}</p>
        {member.linkedin && (
          <a
            className="team-card-linkedin"
            href={member.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label={`${member.name} on LinkedIn`}
          >
            <img src="/images/icons/linkedin_blue.svg" alt="" aria-hidden="true" />
            <span>Connect on LinkedIn</span>
          </a>
        )}
      </div>
    </article>
  );
}

export default function MeetTheTeam() {
  return (
    <main className="meet-page">
      <PageBanner
        image="/images/hero/meet_main.png"
        title="Executive Leadership"
        eyebrow="Meet The Team"
      >
        <p>
          The experienced team behind Amergy Solar — driving every project
          from financing and design through interconnection and long-term
          operations.
        </p>
      </PageBanner>

      <section className="meet-the-team-part">
        <div className="container">
          <div className="team-grid">
            {team.map((m) => (
              <TeamCard key={m.id} member={m} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
