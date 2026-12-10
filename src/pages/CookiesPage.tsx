import React from 'react';
import { Link } from 'react-router-dom';

export const CookiesPage: React.FC = () => {
  return (
    <>
      <section className="awm-page-hero awm-page-hero--faq" style={{ minHeight: 220 }}>
        <div className="container">
          <h1>Cookie Policy</h1>
          <p>How KindredVow uses essential cookies and local preferences.</p>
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
              gap: 20,
            }}
          >
            <div>
              <h2 className="c-darkpink">1. Essential Authentication Cookies</h2>
              <p style={{ color: '#5e5256', margin: 0 }}>
                KindredVow uses an HTTP-only, <code>SameSite=Lax</code> session cookie (
                <code>awm_token</code>) to keep you securely signed in without exposing tokens to
                browser scripts.
              </p>
            </div>

            <div>
              <h2 className="c-darkpink">2. Preference Storage</h2>
              <p style={{ color: '#5e5256', margin: 0 }}>
                We use browser storage for your selected language (English / Hindi), saved Journal
                bookmarks, and offline form drafts. We do not use third-party ad-tracking cookies.
              </p>
            </div>

            <div style={{ paddingTop: 6 }}>
              <Link to="/privacy" className="btn-awm btn-awm-primary">
                Back to Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
