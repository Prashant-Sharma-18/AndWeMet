import React from 'react';
import { Link } from 'react-router-dom';

export const TermsPage: React.FC = () => {
  return (
    <>
      <section className="awm-page-hero awm-page-hero--about" style={{ minHeight: 220 }}>
        <div className="container">
          <h1>Terms &amp; Conditions</h1>
          <p>Last updated: December 2026 &bull; Clear guidelines for a respectful community.</p>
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
              <h2 className="c-darkpink">1. Eligibility &amp; Age Requirement</h2>
              <p style={{ color: '#5e5256', margin: 0 }}>
                KindredVow is designed exclusively for unmarried, divorced, separated, or widowed
                adults aged <strong>30 to 55 years</strong> seeking genuine companionship or
                marriage. By creating an account, you confirm that you meet this age requirement and
                are legally eligible to enter into a relationship.
              </p>
            </div>

            <div>
              <h2 className="c-darkpink">2. Mandatory Verification &amp; Authenticity</h2>
              <p style={{ color: '#5e5256', margin: 0 }}>
                Every member must submit accurate personal details and complete government ID
                verification before appearing in curated match recommendations. Profiles found to
                contain falsified identity, marital status, or age information will be permanently
                suspended.
              </p>
            </div>

            <div>
              <h2 className="c-darkpink">3. Member Code of Conduct</h2>
              <p style={{ color: '#5e5256', margin: 0 }}>
                Harassment, solicitation, financial requests, hate speech, or sharing another
                member&apos;s private photos or messages outside KindredVow is strictly prohibited.
                Members may block or report any profile at any time.
              </p>
            </div>

            <div>
              <h2 className="c-darkpink">4. Memberships, Billing &amp; Cancellation</h2>
              <p style={{ color: '#5e5256', margin: 0 }}>
                Paid tiers (Silver Connect, Gold Concierge, Platinum Bespoke) renew according to
                your selected Monthly or Annual cycle. You may cancel renewal or upgrade your tier
                at any time before the next billing date.
              </p>
            </div>

            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', paddingTop: 8 }}>
              <Link to="/privacy" className="btn-awm btn-awm-primary">
                Read Privacy Policy
              </Link>
              <Link to="/safety" className="btn-awm" style={{ borderColor: '#e7ddd6', color: '#7a1e3a' }}>
                Safety &amp; Trust Center
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
