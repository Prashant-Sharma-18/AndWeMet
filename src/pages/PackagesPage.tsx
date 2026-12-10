import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Check,
  CreditCard,
  Crown,
  Lock,
  Minus,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { PACKAGES, PackagePlan } from '../data/content';
import { useApp } from '../context/AppContext';
import { apiCheckoutPackage } from '../services/api';

const COMPARISON_ROWS: Array<{
  label: string;
  values: [string | boolean, string | boolean, string | boolean, string | boolean];
}> = [
  { label: 'Mandatory ID & Background Verification', values: [true, true, true, true] },
  { label: 'Curated Introductions / Month', values: ['3 Previews', '10', '25', 'Unlimited'] },
  { label: 'Photo Blur & Privacy Controls', values: [true, true, true, true] },
  { label: 'Unlimited Messaging with Mutual Matches', values: [false, true, true, true] },
  { label: 'Dedicated Relationship Advisor', values: [false, false, true, true] },
  { label: 'Assisted First-Meeting Coordination', values: [false, false, false, true] },
  { label: 'Confidential Off-Directory Mode', values: [false, false, false, true] },
];

export const PackagesPage: React.FC = () => {
  const { user, showToast, addNotification } = useApp();
  const navigate = useNavigate();
  const [annual, setAnnual] = useState(true);
  const [checkoutPlan, setCheckoutPlan] = useState<PackagePlan | null>(null);
  const [processing, setProcessing] = useState(false);

  const handleSelectPlan = (plan: PackagePlan) => {
    if (!user) {
      showToast(`Sign up or log in to activate the ${plan.name} plan.`, 'info');
      navigate('/signup');
      return;
    }
    setCheckoutPlan(plan);
  };

  const handleConfirmCheckout = async () => {
    if (!user || !checkoutPlan) return;
    setProcessing(true);
    const amount = annual ? checkoutPlan.annualPrice * 12 : checkoutPlan.monthlyPrice;
    const order = await apiCheckoutPackage({
      email: user.email,
      planId: checkoutPlan.id,
      planName: checkoutPlan.name,
      billingCycle: annual ? 'annual' : 'monthly',
      amount,
    });
    setProcessing(false);
    setCheckoutPlan(null);
    addNotification(
      `${order.planName} Plan Activated`,
      `Your membership (${order.id}) is now active.`,
      '/dashboard',
    );
    showToast(`${order.planName} plan activated (Order ${order.id})!`, 'success');
  };

  return (
    <>
      <section className="awm-page-hero awm-page-hero--about" style={{ minHeight: 260 }}>
        <div className="container">
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              background: 'rgba(197, 155, 95, 0.2)',
              border: '1px solid rgba(197, 155, 95, 0.55)',
              color: '#e7d5b8',
              fontSize: 11.5,
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              padding: '4px 12px',
              borderRadius: 999,
              marginBottom: 14,
            }}
          >
            <Crown size={13} /> Transparent Memberships
          </span>
          <h1>Membership Packages</h1>
          <p>
            Thoughtfully structured plans for verified, sincere companionship seekers aged 30–55.
          </p>
        </div>
      </section>

      <section className="pd-50">
        <div className="container">
          {/* Billing Cycle Toggle */}
          <div className="center" style={{ marginBottom: 40 }}>
            <div
              style={{
                display: 'inline-flex',
                background: '#efe5de',
                padding: 5,
                borderRadius: 999,
                gap: 4,
                border: '1px solid #e7ddd6',
              }}
            >
              <button
                type="button"
                onClick={() => setAnnual(false)}
                style={{
                  border: 'none',
                  borderRadius: 999,
                  padding: '9px 20px',
                  fontWeight: 700,
                  fontSize: 13.5,
                  cursor: 'pointer',
                  background: !annual ? '#7a1e3a' : 'transparent',
                  color: !annual ? '#fff' : '#5e5256',
                  transition: 'all 0.2s ease',
                }}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setAnnual(true)}
                style={{
                  border: 'none',
                  borderRadius: 999,
                  padding: '9px 20px',
                  fontWeight: 700,
                  fontSize: 13.5,
                  cursor: 'pointer',
                  background: annual ? '#7a1e3a' : 'transparent',
                  color: annual ? '#fff' : '#5e5256',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  transition: 'all 0.2s ease',
                }}
              >
                <span>Annual</span>
                <span
                  style={{
                    background: '#c59b5f',
                    color: '#160c10',
                    fontSize: 10.5,
                    fontWeight: 800,
                    padding: '2px 8px',
                    borderRadius: 999,
                  }}
                >
                  Save 20%
                </span>
              </button>
            </div>
          </div>

          {/* Pricing Cards */}
          <div className="grid-4" style={{ alignItems: 'stretch', marginBottom: 44 }}>
            {PACKAGES.map((plan) => {
              const price = annual ? plan.annualPrice : plan.monthlyPrice;
              const isGold = Boolean(plan.popular);
              const isPlatinum = plan.id === 'platinum';

              return (
                <div
                  key={plan.id}
                  style={{
                    border: isGold
                      ? '2px solid #c59b5f'
                      : isPlatinum
                        ? '1.5px solid #c59b5f'
                        : '1px solid #e7ddd6',
                    borderRadius: 16,
                    padding: '28px 24px',
                    display: 'flex',
                    flexDirection: 'column',
                    background: isGold
                      ? 'linear-gradient(160deg, #2b121b 0%, #5e142b 65%, #211419 100%)'
                      : isPlatinum
                        ? 'linear-gradient(180deg, #fff 0%, #f9f3ef 100%)'
                        : '#fff',
                    color: isGold ? '#fff' : '#1f171a',
                    boxShadow: isGold
                      ? '0 22px 48px rgba(94, 20, 43, 0.28)'
                      : '0 10px 28px rgba(33, 20, 25, 0.05)',
                    transform: isGold ? 'translateY(-6px)' : 'none',
                    position: 'relative',
                  }}
                >
                  {isGold && (
                    <span
                      style={{
                        alignSelf: 'flex-start',
                        background: 'linear-gradient(135deg, #e7d5b8 0%, #c59b5f 100%)',
                        color: '#160c10',
                        fontSize: 11,
                        fontWeight: 800,
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                        padding: '4px 11px',
                        borderRadius: 999,
                        marginBottom: 12,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                      }}
                    >
                      <Sparkles size={12} /> Most Popular
                    </span>
                  )}
                  {isPlatinum && (
                    <span
                      style={{
                        alignSelf: 'flex-start',
                        background: '#f7f0ec',
                        border: '1px solid #c59b5f',
                        color: '#7a1e3a',
                        fontSize: 11,
                        fontWeight: 700,
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                        padding: '3px 10px',
                        borderRadius: 999,
                        marginBottom: 12,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                      }}
                    >
                      <Crown size={12} /> Bespoke Concierge
                    </span>
                  )}

                  <h3
                    style={{
                      marginBottom: 4,
                      fontSize: 23,
                      color: isGold ? '#e7d5b8' : '#7a1e3a',
                    }}
                  >
                    {plan.name}
                  </h3>
                  <p
                    style={{
                      fontSize: 13.5,
                      color: isGold ? 'rgba(255,255,255,0.78)' : '#5e5256',
                      marginBottom: 18,
                      minHeight: 40,
                    }}
                  >
                    {plan.tagline}
                  </p>

                  <div
                    style={{
                      paddingBottom: 18,
                      marginBottom: 18,
                      borderBottom: isGold
                        ? '1px solid rgba(197, 155, 95, 0.28)'
                        : '1px solid #efe5de',
                    }}
                  >
                    <div style={{ fontSize: 34, fontWeight: 700, lineHeight: 1.1 }}>
                      {price === 0 ? 'Free' : `₹${price.toLocaleString('en-IN')}`}
                      {price > 0 && (
                        <span
                          style={{
                            fontSize: 13,
                            fontWeight: 500,
                            color: isGold ? 'rgba(255,255,255,0.72)' : '#777',
                          }}
                        >
                          /mo
                        </span>
                      )}
                    </div>
                    <div
                      style={{
                        fontSize: 12,
                        marginTop: 5,
                        color: isGold ? '#e7d5b8' : '#777',
                      }}
                    >
                      {price === 0
                        ? 'Verification included at no cost'
                        : annual
                          ? `Billed ₹${(price * 12).toLocaleString('en-IN')} annually`
                          : 'Billed monthly • Cancel anytime'}
                    </div>
                  </div>

                  <ul
                    style={{
                      listStyle: 'none',
                      padding: 0,
                      margin: '0 0 24px',
                      flex: 1,
                      display: 'grid',
                      gap: 11,
                      fontSize: 14,
                      color: isGold ? 'rgba(255,255,255,0.92)' : '#333',
                    }}
                  >
                    {plan.features.map((feat) => (
                      <li key={feat} style={{ display: 'flex', alignItems: 'flex-start', gap: 9 }}>
                        <Check
                          size={16}
                          color={isGold ? '#e7d5b8' : '#7a1e3a'}
                          style={{ flexShrink: 0, marginTop: 3 }}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    className={`btn-awm ${isGold ? 'awm-nav-cta-gold' : 'btn-awm-primary'}`}
                    style={{ width: '100%' }}
                    onClick={() => handleSelectPlan(plan)}
                  >
                    Choose {plan.name}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Trust Guarantee Strip */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 16,
              background: '#f7f0ec',
              border: '1px solid #e7ddd6',
              borderRadius: 12,
              padding: '20px 24px',
              marginBottom: 48,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <ShieldCheck size={22} color="#7a1e3a" />
              <div style={{ fontSize: 13.5 }}>
                <strong>100% Verified Community</strong>
                <div style={{ color: '#5e5256', fontSize: 12 }}>Every tier includes ID screening</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Lock size={22} color="#7a1e3a" />
              <div style={{ fontSize: 13.5 }}>
                <strong>Discreet Billing</strong>
                <div style={{ color: '#5e5256', fontSize: 12 }}>Private statements &amp; zero auto-spam</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Sparkles size={22} color="#7a1e3a" />
              <div style={{ fontSize: 13.5 }}>
                <strong>Flexible Upgrades</strong>
                <div style={{ color: '#5e5256', fontSize: 12 }}>Switch or pause plans anytime</div>
              </div>
            </div>
          </div>

          {/* Feature Comparison Matrix */}
          <div
            style={{
              background: '#fff',
              border: '1px solid #e7ddd6',
              borderRadius: 14,
              overflow: 'hidden',
              boxShadow: '0 10px 30px rgba(33, 20, 25, 0.05)',
            }}
          >
            <div
              style={{
                padding: '22px 24px',
                borderBottom: '1px solid #e7ddd6',
                background: '#fcf9f6',
              }}
            >
              <h2 className="c-darkpink" style={{ margin: 0, fontSize: 24 }}>
                Compare Membership Tiers
              </h2>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table
                style={{
                  width: '100%',
                  borderCollapse: 'collapse',
                  fontSize: 14,
                  minWidth: 620,
                }}
              >
                <thead>
                  <tr style={{ borderBottom: '1px solid #e7ddd6', background: '#faf5f1' }}>
                    <th style={{ textAlign: 'left', padding: '14px 20px', color: '#5e5256' }}>
                      Feature
                    </th>
                    {PACKAGES.map((p) => (
                      <th
                        key={p.id}
                        style={{
                          textAlign: 'center',
                          padding: '14px 16px',
                          color: p.popular ? '#7a1e3a' : '#1f171a',
                          fontWeight: 700,
                        }}
                      >
                        {p.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.label} style={{ borderBottom: '1px solid #f2ebe6' }}>
                      <td style={{ padding: '14px 20px', fontWeight: 500 }}>{row.label}</td>
                      {row.values.map((val, idx) => (
                        <td key={idx} style={{ textAlign: 'center', padding: '14px 16px' }}>
                          {typeof val === 'boolean' ? (
                            val ? (
                              <Check size={17} color="#7a1e3a" />
                            ) : (
                              <Minus size={16} color="#bbb" />
                            )
                          ) : (
                            <strong style={{ color: '#7a1e3a' }}>{val}</strong>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {checkoutPlan && user && (
        <div
          className="awm-modal-backdrop"
          onClick={() => setCheckoutPlan(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="awm-modal awm-modal--narrow"
            style={{ padding: 28 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="awm-modal-close"
              onClick={() => setCheckoutPlan(null)}
              aria-label="Close checkout"
            >
              <X size={18} />
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <img
                src="/img/kindredvow-logo.png"
                alt=""
                style={{ width: 34, height: 34, objectFit: 'cover', borderRadius: 6 }}
              />
              <h3 className="c-darkpink" style={{ margin: 0 }}>
                Confirm {checkoutPlan.name} Plan
              </h3>
            </div>
            <p style={{ fontSize: 14, color: '#5e5256', marginBottom: 18 }}>
              Member Account: <strong>{user.email}</strong>
            </p>
            <div
              style={{
                background: '#f7f0ec',
                border: '1px solid #e2cfc5',
                padding: 16,
                borderRadius: 10,
                marginBottom: 20,
                fontSize: 14,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span>Billing Cycle</span>
                <strong>{annual ? 'Annual (20% Off)' : 'Monthly'}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Total Due Today</span>
                <strong style={{ color: '#7a1e3a', fontSize: 16 }}>
                  {checkoutPlan.monthlyPrice === 0
                    ? '₹0 (Free)'
                    : `₹${(annual
                        ? checkoutPlan.annualPrice * 12
                        : checkoutPlan.monthlyPrice
                      ).toLocaleString('en-IN')}`}
                </strong>
              </div>
            </div>
            <button
              type="button"
              className="btn-awm btn-awm-primary"
              style={{ width: '100%' }}
              disabled={processing}
              onClick={handleConfirmCheckout}
            >
              <CreditCard size={16} />
              {processing ? 'Activating...' : 'Confirm & Activate Plan'}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
