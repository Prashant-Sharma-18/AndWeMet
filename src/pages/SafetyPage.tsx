import React from 'react';
import { Link } from 'react-router-dom';
import { EyeOff, Flag, ShieldCheck, UserCheck } from 'lucide-react';

const SAFETY_PILLARS = [
  {
    icon: UserCheck,
    title: 'Mandatory ID Screening',
    detail:
      'Every member completes government ID verification before entering curated match feeds.',
  },
  {
    icon: EyeOff,
    title: 'Photo Blur & Off-Directory Mode',
    detail:
      'Keep photos blurred until mutual interest or restrict your profile to private introductions only.',
  },
  {
    icon: ShieldCheck,
    title: 'Trusted Contact Check-In',
    detail:
      'Log a trusted friend or family member before meeting in person and tap "I\'m Safe" afterward.',
  },
  {
    icon: Flag,
    title: '1-Tap Block & Moderation',
    detail:
      'Immediately block and report suspicious behavior; our safety team reviews every report.',
  },
];

export const SafetyPage: React.FC = () => {
  return (
    <>
      <section className="awm-page-hero awm-page-hero--about" style={{ minHeight: 230 }}>
        <div className="container">
          <h1>Safety &amp; Trust Center</h1>
          <p>Built from the ground up to protect your privacy, dignity, and peace of mind.</p>
        </div>
      </section>

      <section className="pd-50">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'stretch', marginBottom: 36 }}>
            {SAFETY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="feature-card">
                  <div className="awm-mega-icon-box" style={{ marginBottom: 14 }}>
                    <Icon size={20} color="#7a1e3a" />
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.detail}</p>
                </div>
              );
            })}
          </div>

          <div
            style={{
              background: '#f7f0ec',
              border: '1px solid #e7ddd6',
              borderRadius: 14,
              padding: '28px',
            }}
          >
            <h2 className="c-darkpink">First-Meeting Best Practices</h2>
            <ul style={{ color: '#444', lineHeight: 1.8, margin: '12px 0 20px' }}>
              <li>Start with an in-app Video Intro Call before sharing personal phone numbers.</li>
              <li>Choose a bright, public café or daytime venue for your first in-person coffee.</li>
              <li>Activate the Trusted Contact Safety Check-In inside your Portal chat.</li>
              <li>Never send money or financial details to anyone you meet online.</li>
            </ul>
            <Link to="/dashboard" className="btn-awm btn-awm-primary">
              Open Member Portal
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
