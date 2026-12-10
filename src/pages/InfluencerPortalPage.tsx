import React, { useEffect, useState } from 'react';
import { Copy, Send, TrendingUp, UserCheck, Users, Wallet } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  apiCreateReferralInvite,
  apiGetInfluencerStats,
  InfluencerReferralStats,
} from '../services/api';

export const InfluencerPortalPage: React.FC = () => {
  const { showToast } = useApp();
  const [stats, setStats] = useState<InfluencerReferralStats | null>(null);
  const [friendName, setFriendName] = useState('');

  useEffect(() => {
    apiGetInfluencerStats().then(setStats);
  }, []);

  const referralUrl = stats
    ? `${window.location.origin}/?ref=${stats.code}`
    : '';

  const handleCopy = async () => {
    if (!referralUrl) return;
    try {
      await navigator.clipboard.writeText(referralUrl);
      showToast('Referral link copied to clipboard!', 'success');
    } catch {
      showToast(`Your referral code is ${stats?.code}`, 'info');
    }
  };

  const handleInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!friendName.trim()) {
      showToast('Please enter your friend’s name.', 'error');
      return;
    }
    const updated = await apiCreateReferralInvite(friendName.trim());
    setStats(updated);
    setFriendName('');
    showToast('Referral invite logged!', 'success');
  };

  return (
    <>
      <section className="awm-page-hero awm-page-hero--influencer" style={{ minHeight: 220 }}>
        <div className="container">
          <h1>Influencer Partner Portal</h1>
          <p>
            Track your referral links, verified member conversions, and monetary rewards in real
            time.
          </p>
        </div>
      </section>

      <section className="pd-50">
        <div className="container">
          {stats && (
            <>
              <div className="grid-4" style={{ marginBottom: 32 }}>
                <div className="stat-card center" style={{ border: '1px solid #eee' }}>
                  <TrendingUp size={28} color="#7a1e3a" style={{ marginBottom: 8 }} />
                  <h3>{stats.clicks}</h3>
                  <p>Link Clicks</p>
                </div>
                <div className="stat-card center" style={{ border: '1px solid #eee' }}>
                  <Users size={28} color="#7a1e3a" style={{ marginBottom: 8 }} />
                  <h3>{stats.signups}</h3>
                  <p>Signups</p>
                </div>
                <div className="stat-card center" style={{ border: '1px solid #eee' }}>
                  <UserCheck size={28} color="#7a1e3a" style={{ marginBottom: 8 }} />
                  <h3>{stats.verified}</h3>
                  <p>Verified Referrals</p>
                </div>
                <div className="stat-card center" style={{ border: '1px solid #eee' }}>
                  <Wallet size={28} color="#7a1e3a" style={{ marginBottom: 8 }} />
                  <h3>₹{stats.earningsInr.toLocaleString('en-IN')}</h3>
                  <p>Total Earned</p>
                </div>
              </div>

              <div className="grid-2" style={{ alignItems: 'start', marginBottom: 32 }}>
                <div
                  style={{
                    border: '1px solid #e5e5e5',
                    borderRadius: 8,
                    padding: 24,
                    background: '#f7f0ec',
                  }}
                >
                  <h3 className="c-darkpink">Your Unique Referral Link</h3>
                  <p style={{ fontSize: 14, color: '#555' }}>
                    Share this link with single friends and family aged 30–55. Earn ₹500 for every
                    verified member!
                  </p>
                  <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                    <input type="text" className="awm-input" value={referralUrl} readOnly />
                    <button
                      type="button"
                      className="btn-awm btn-awm-darkpink"
                      onClick={handleCopy}
                    >
                      <Copy size={16} /> Copy
                    </button>
                  </div>
                </div>

                <div className="awm-form-panel">
                  <h3 style={{ marginBottom: 8 }}>Send a Personal Invite</h3>
                  <p style={{ fontSize: 14, opacity: 0.9, marginBottom: 14 }}>
                    Log a referral for someone you are personally introducing to KindredVow.
                  </p>
                  <form onSubmit={handleInvite} style={{ display: 'flex', gap: 8 }}>
                    <input
                      type="text"
                      className="awm-input"
                      placeholder="Friend's Name (e.g. Neha S.)"
                      value={friendName}
                      onChange={(e) => setFriendName(e.target.value)}
                    />
                    <button
                      type="submit"
                      className="btn-awm"
                      style={{ background: '#fff', color: '#7a1e3a', flexShrink: 0 }}
                    >
                      <Send size={16} /> Invite
                    </button>
                  </form>
                </div>
              </div>

              <div style={{ border: '1px solid #e5e5e5', borderRadius: 8, padding: 24 }}>
                <h3 className="c-darkpink" style={{ marginBottom: 14 }}>
                  Referral History
                </h3>
                <div style={{ display: 'grid', gap: 10 }}>
                  {stats.history.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '10px 14px',
                        background: '#fafafa',
                        borderRadius: 6,
                        border: '1px solid #eee',
                      }}
                    >
                      <div>
                        <strong>{item.name}</strong>
                        <span style={{ fontSize: 12, color: '#777', marginLeft: 10 }}>
                          {item.date}
                        </span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                        <span
                          style={{
                            fontSize: 12,
                            fontWeight: 700,
                            color: item.status === 'Verified' ? '#1b7f4b' : '#7a1e3a',
                          }}
                        >
                          {item.status}
                        </span>
                        <strong>₹{item.rewardInr}</strong>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
};
