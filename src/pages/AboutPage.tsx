import React from 'react';
import { Link } from 'react-router-dom';

const ABOUT_SECTIONS = [
  {
    id: 'journey',
    image: '/img/journey.png',
    title: 'Embark on a Beautiful Journey',
    paragraphs: [
      'It takes an effort to make "me" & "you" into "We" — thus started KindredVow. The journey from me to us is one which KindredVow aspires to partner you on.',
    ],
  },
  {
    id: 'companion',
    image: '/img/match.png',
    title: 'Find a Companion',
    paragraphs: [
      'You are above 30 and single — comfortable in your skin, independent, taking your own decisions. You are surrounded by family and friends who are supportive, yet understandably busy with their own lives.',
      'As we mature, we resemble baked earthen pots compared to a freshly made pot that is still malleable. You and your prospective partner bring your own beliefs, viewpoints, and unique life experiences — making it to "We" takes thoughtful alignment.',
    ],
  },
  {
    id: 'chance',
    image: '/img/chance.png',
    title: 'Give Love a Chance',
    paragraphs: [
      'We can list the pros and cons for you, yet our bar is heavily inclined toward real compatibility — that is the assurance of KindredVow. We support those 30 years and above in finding a genuine companion.',
    ],
  },
  {
    id: 'why',
    image: '/img/why.png',
    title: 'Why KindredVow',
    paragraphs: [
      'Because we are different from what is available, and because we understand:',
      '• You want a trusted source to introduce you to a prospective companion.',
      '• Social circles naturally shrink as friends and family settle into busy routines.',
      '• You want to make the best, most respectful use of your time.',
    ],
  },
];

export const AboutPage: React.FC = () => {
  return (
    <>
      <section className="awm-page-hero awm-page-hero--about">
        <div className="container">
          <h1>About KindredVow</h1>
          <p>
            A data science enabled matchmaking technology platform helping those in the age band of
            30 – 55 years find a relevant, verified match.
          </p>
        </div>
      </section>

      <section className="pd-50">
        <div className="container" style={{ maxWidth: 860 }}>
          {ABOUT_SECTIONS.map((sec) => (
            <div
              key={sec.id}
              className="center"
              style={{
                padding: '32px 24px',
                borderBottom: '1px solid #eee',
              }}
            >
              <img src={sec.image} alt={sec.title} style={{ height: 68, marginBottom: 14 }} />
              <h2 className="c-darkpink" style={{ fontSize: 28, marginBottom: 10 }}>
                {sec.title}
              </h2>
              <div className="divider" style={{ marginBottom: 16 }}>
                <img src="/img/divider2.png" alt="" style={{ height: 18 }} />
              </div>
              {sec.paragraphs.map((p, idx) => (
                <p key={idx} style={{ fontSize: 16, color: '#555', maxWidth: 720, margin: '0 auto 12px' }}>
                  {p}
                </p>
              ))}
            </div>
          ))}

          <div className="center" style={{ marginTop: 36, display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap' }}>
            <Link to="/survey" className="btn-awm btn-awm-primary">
              Take Our Survey
            </Link>
            <Link to="/faq" className="btn-awm btn-awm-darkpink">
              Read FAQ &amp; Join Early Bird
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
