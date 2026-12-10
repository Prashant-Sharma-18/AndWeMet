import React, { useEffect, useState } from 'react';
import { CheckCircle2, Flag, Lock, ShieldAlert, Users, XCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  AdminOverview,
  apiDemoLogin,
  apiGetAdminOverview,
  apiUpdateVerificationStatus,
} from '../services/api';

export const AdminPage: React.FC = () => {
  const { user, loginUser, openAuthModal, showToast } = useApp();
  const [overview, setOverview] = useState<AdminOverview | null>(null);

  const isAdmin = user?.role === 'admin';

  useEffect(() => {
    if (!isAdmin) return;
    apiGetAdminOverview().then(setOverview);
  }, [isAdmin]);

  const handleReview = async (email: string, status: 'verified' | 'rejected') => {
    const updatedVerifications = await apiUpdateVerificationStatus(email, status);
    setOverview((prev) =>
      prev ? { ...prev, verifications: updatedVerifications } : prev,
    );
    showToast(`Marked ${email} as ${status}.`, status === 'verified' ? 'success' : 'info');
  };

  if (!isAdmin) {
    return (
      <section className="pd-80">
        <div className="container center" style={{ maxWidth: 560 }}>
          <Lock size={48} color="#7a1e3a" style={{ marginBottom: 14 }} />
          <h2 className="c-darkpink">Admin Access Required</h2>
          <p style={{ color: '#555', marginBottom: 24 }}>
            {user
              ? `Signed in as ${user.email} (${user.role ?? 'member'}). Only administrators can access the KYC & Safety Operations Console.`
              : 'Please sign in with an administrator account to review KYC verifications and safety reports.'}
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn-awm btn-awm-primary"
              onClick={() => openAuthModal('login')}
            >
              Admin Login
            </button>
            <button
              type="button"
              className="btn-awm"
              style={{ borderColor: '#7a1e3a', color: '#7a1e3a' }}
              onClick={async () => {
                const adminUser = await apiDemoLogin('admin');
                loginUser(adminUser);
                showToast('Signed in as Demo Admin.', 'info');
              }}
            >
              Sign in as Demo Admin
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="awm-page-hero awm-page-hero--about" style={{ minHeight: 210 }}>
        <div className="container">
          <h1>Admin Operations Console</h1>
          <p>Review mandatory KYC verifications, safety reports, and member submissions.</p>
        </div>
      </section>

      <section className="pd-50">
        <div className="container">
          {overview && (
            <>
              <div className="grid-4" style={{ marginBottom: 32 }}>
                <div className="stat-card center" style={{ border: '1px solid #eee' }}>
                  <Users size={26} color="#7a1e3a" style={{ marginBottom: 6 }} />
                  <h3>{overview.usersCount}</h3>
                  <p>Registered Accounts</p>
                </div>
                <div className="stat-card center" style={{ border: '1px solid #eee' }}>
                  <CheckCircle2 size={26} color="#7a1e3a" style={{ marginBottom: 6 }} />
                  <h3>{Object.keys(overview.verifications).length}</h3>
                  <p>KYC Reviews</p>
                </div>
                <div className="stat-card center" style={{ border: '1px solid #eee' }}>
                  <Flag size={26} color="#7a1e3a" style={{ marginBottom: 6 }} />
                  <h3>{overview.reports.length}</h3>
                  <p>Safety Reports</p>
                </div>
                <div className="stat-card center" style={{ border: '1px solid #eee' }}>
                  <ShieldAlert size={26} color="#7a1e3a" style={{ marginBottom: 6 }} />
                  <h3>{overview.submissions.length}</h3>
                  <p>Form Submissions</p>
                </div>
              </div>

              <div className="grid-2" style={{ alignItems: 'start' }}>
                {/* KYC Verification Queue */}
                <div style={{ border: '1px solid #e5e5e5', borderRadius: 8, padding: 24 }}>
                  <h3 className="c-darkpink" style={{ marginBottom: 14 }}>
                    KYC Verification Queue
                  </h3>
                  {Object.keys(overview.verifications).length === 0 ? (
                    <p style={{ color: '#666' }}>No pending verifications.</p>
                  ) : (
                    <div style={{ display: 'grid', gap: 12 }}>
                      {Object.entries(overview.verifications).map(([email, info]) => (
                        <div
                          key={email}
                          style={{
                            border: '1px solid #eee',
                            borderRadius: 6,
                            padding: 14,
                            background: '#fafafa',
                          }}
                        >
                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              marginBottom: 8,
                            }}
                          >
                            <strong>{email}</strong>
                            <span
                              style={{
                                fontSize: 12,
                                fontWeight: 700,
                                textTransform: 'uppercase',
                                color:
                                  info.status === 'verified'
                                    ? '#1b7f4b'
                                    : info.status === 'rejected'
                                      ? '#c62828'
                                      : '#7a1e3a',
                              }}
                            >
                              {info.status}
                            </span>
                          </div>
                          <div style={{ fontSize: 13, color: '#555', marginBottom: 10 }}>
                            {info.idType} (•••• {info.lastFour})
                          </div>
                          <div style={{ display: 'flex', gap: 8 }}>
                            <button
                              type="button"
                              className="btn-awm btn-awm-primary"
                              style={{ padding: '6px 12px', fontSize: 12 }}
                              onClick={() => handleReview(email, 'verified')}
                            >
                              <CheckCircle2 size={14} /> Approve
                            </button>
                            <button
                              type="button"
                              className="btn-awm"
                              style={{
                                padding: '6px 12px',
                                fontSize: 12,
                                borderColor: '#ddd',
                                color: '#b3264c',
                              }}
                              onClick={() => handleReview(email, 'rejected')}
                            >
                              <XCircle size={14} /> Reject
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Safety Reports */}
                <div style={{ border: '1px solid #e5e5e5', borderRadius: 8, padding: 24 }}>
                  <h3 className="c-darkpink" style={{ marginBottom: 14 }}>
                    Safety &amp; Moderation Reports
                  </h3>
                  {overview.reports.length === 0 ? (
                    <p style={{ color: '#666' }}>No active safety reports.</p>
                  ) : (
                    <div style={{ display: 'grid', gap: 10 }}>
                      {overview.reports.map((rep) => (
                        <div
                          key={rep.id}
                          style={{
                            border: '1px solid #e5c8c0',
                            borderRadius: 6,
                            padding: 14,
                            background: '#f9f3ef',
                          }}
                        >
                          <div style={{ fontWeight: 700, color: '#b3264c' }}>
                            {rep.matchName} ({rep.matchId})
                          </div>
                          <div style={{ fontSize: 13, color: '#444', marginTop: 4 }}>
                            {rep.reason}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
};
