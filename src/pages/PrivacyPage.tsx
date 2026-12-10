import React from 'react';
import { Link } from 'react-router-dom';

export const PrivacyPage: React.FC = () => {
  return (
    <>
      <section className="awm-page-hero awm-page-hero--faq" style={{ minHeight: 220 }}>
        <div className="container">
          <h1>Privacy Policy</h1>
          <p>Your personal details, photos, and KYC records remain strictly confidential.</p>
        </div>
      </section>

      <section className="pd-50">
        <div className="container" style={{ maxWidth: 860 }}>
          <div
            style={{
              background: '#fff',
              border: '1px solid #e7ddd6',
              borderRadius: 14,
              padding: '32px 28px',
              display: 'grid',
              gap: 22,
            }}
          >
            <div>
              <h2 className="c-darkpink">1. Information We Collect</h2>
              <p style={{ color: '#5e5256', margin: 0 }}>
                We collect only what is needed for authentic matchmaking: your name, email, mobile
                number, age, city, marital status, compatibility preferences, profile photos, and
                government ID reference for mandatory verification.
              </p>
            </div>

            <div>
              <h2 className="c-darkpink">2. How Verification Documents Are Handled</h2>
              <p style={{ color: '#5e5256', margin: 0 }}>
                KYC details are used solely to confirm identity and prevent fake profiles.
                Verification documents are never displayed to other members or shared with
                third-party advertisers.
              </p>
            </div>

            <div>
              <h2 className="c-darkpink">3. Member Visibility &amp; Photo Controls</h2>
              <p style={{ color: '#5e5256', margin: 0 }}>
                You can enable <strong>Photo Blur</strong> (hiding clear photos until mutual
                interest) and <strong>Confidential Off-Directory Mode</strong> from your Member
                Portal at any time.
              </p>
            </div>

            <div>
              <h2 className="c-darkpink">4. Your Rights &amp; Data Deletion</h2>
              <p style={{ color: '#5e5256', margin: 0 }}>
                You may request a copy of your stored data or permanent account deletion at any
                time by contacting{' '}
                <Link to="/contact" style={{ color: '#7a1e3a', fontWeight: 700 }}>
                  support@kindredvow.com
                </Link>
                .
              </p>
            </div>

            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', paddingTop: 8 }}>
              <Link to="/cookies" className="btn-awm btn-awm-primary">
                Cookie Policy
              </Link>
              <Link to="/terms" className="btn-awm" style={{ borderColor: '#e7ddd6', color: '#7a1e3a' }}>
                Terms &amp; Conditions
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
