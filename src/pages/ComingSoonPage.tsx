import React from 'react';
import { Link } from 'react-router-dom';

export const ComingSoonPage: React.FC = () => {
  return (
    <section className="awm-page-hero awm-page-hero--coming">
      <div className="container">
        <h1 style={{ fontSize: 52, letterSpacing: 2 }}>COMING SOON</h1>
        <p style={{ marginBottom: 28 }}>
          The KindredVow mobile app for iOS and Android is launching soon. Explore our platform,
          share your preferences, or join our Influencer community today.
        </p>
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 14,
            flexWrap: 'wrap',
          }}
        >
          <Link to="/influencer" className="btn-awm btn-awm-primary">
            Be an Influencer
          </Link>
          <Link to="/survey" className="btn-awm btn-awm-outline">
            Take Our Survey
          </Link>
          <Link to="/faq" className="btn-awm btn-awm-darkpink">
            Join Early Bird
          </Link>
        </div>
      </div>
    </section>
  );
};
