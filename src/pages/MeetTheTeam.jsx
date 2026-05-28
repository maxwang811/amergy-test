import PageBanner from '../components/PageBanner.jsx';
import team from '../data/team.json';
import { useReveal } from '../lib/useReveal.js';

function TeamCard({ member, delay = 0 }) {
  const ref = useReveal();
  const bio = Array.isArray(member.bio) ? member.bio.join(' ') : member.bio || '';
  const delayClass = delay ? ` reveal-delay-${Math.min(delay, 3)}` : '';

  return (
    <article className={`team-card reveal${delayClass}`} ref={ref}>
      <div
        className="team-card-avatar"
        style={{
          backgroundImage: `url('${member.avatar}')`,
          ...(member.avatarPosition
            ? { backgroundPosition: member.avatarPosition }
            : {}),
        }}
        role="img"
        aria-label={member.name}
      />
      <div className="team-card-body">
        <h3 className="team-card-name">{member.name}</h3>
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
            <span>LinkedIn</span>
            <span className="arrow" aria-hidden="true">→</span>
          </a>
        )}
      </div>
    </article>
  );
}

export default function MeetTheTeam() {
  const [leader, ...members] = team;

  return (
    <main className="meet-page">
      <PageBanner
        image="/images/hero/meet_main.png"
        bgImage="/images/portfolio/canopy_1.jpg"
        title="Executive Leadership"
        eyebrow="Meet The Team"
        showImage={false}
      >
        <p>
          The experienced team behind Amergy Solar &mdash; driving every
          project from financing and design through interconnection and
          long-term operations.
        </p>
      </PageBanner>

      <section className="meet-the-team-part page-section">
        <div className="container">
          <div className="section-head section-head--split">
            <div>
              <h2 className="section-head__title">The Architects</h2>
            </div>
            <p className="section-head__lead">
              The executives leading strategy, engineering, financing, and
              construction across every Amergy Solar deployment.
            </p>
          </div>

          {leader && (
            <div className="team-grid team-grid--leader">
              <TeamCard member={leader} delay={0} />
            </div>
          )}

          <div className="team-grid team-grid--members">
            {members.map((m, i) => (
              <TeamCard key={m.id} member={m} delay={i % 3} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
