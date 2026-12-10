import React, { useState } from 'react';
import { Check, CreditCard, X } from 'lucide-react';
import { PACKAGES, PackagePlan } from '../data/content';
import { useApp } from '../context/AppContext';
import { apiCheckoutPackage } from '../services/api';

export const PackagesPage: React.FC = () => {
  const { openAuthModal, user, showToast } = useApp();
  const [annual, setAnnual] = useState(true);
  const [checkoutPlan, setCheckoutPlan] = useState<PackagePlan | null>(null);
  const [processing, setProcessing] = useState(false);

  const handleSelectPlan = (plan: PackagePlan) => {
    if (!user) {
      showToast(`Sign up or log in to activate the ${plan.name} plan.`, 'info');
      openAuthModal('signup');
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
    showToast(`${order.planName} plan activated (Order ${order.id})!`, 'success');
  };

  return (
    <>
      <section className="awm-page-hero awm-page-hero--about" style={{ minHeight: 240 }}>
        <div className="container">
          <h1>Membership Packages</h1>
          <p>
            Transparent plans designed for verified, serious companionship seekers aged 30–55.
          </p>
        </div>
      </section>

      <section className="pd-50">
        <div className="container">
          <div className="center" style={{ marginBottom: 34 }}>
            <div
              style={{
                display: 'inline-flex',
                background: '#f3e6ec',
                padding: 4,
                borderRadius: 999,
                gap: 4,
              }}
            >
              <button
                type="button"
                onClick={() => setAnnual(false)}
                style={{
                  border: 'none',
                  borderRadius: 999,
                  padding: '8px 18px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  background: !annual ? '#ca1f63' : 'transparent',
                  color: !annual ? '#fff' : '#555',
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
                  padding: '8px 18px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  background: annual ? '#ca1f63' : 'transparent',
                  color: annual ? '#fff' : '#555',
                }}
              >
                Annual (Save 20%)
              </button>
            </div>
          </div>

          <div className="grid-4" style={{ alignItems: 'stretch' }}>
            {PACKAGES.map((plan) => {
              const price = annual ? plan.annualPrice : plan.monthlyPrice;
              return (
                <div
                  key={plan.id}
                  style={{
                    border: plan.popular ? '2px solid #ca1f63' : '1px solid #e2e2e2',
                    borderRadius: 10,
                    padding: 24,
                    display: 'flex',
                    flexDirection: 'column',
                    background: '#fff',
                    boxShadow: plan.popular ? '0 14px 32px rgba(202,31,99,0.14)' : 'none',
                  }}
                >
                  {plan.popular && (
                    <span
                      style={{
                        alignSelf: 'flex-start',
                        background: '#ca1f63',
                        color: '#fff',
                        fontSize: 11,
                        fontWeight: 700,
                        padding: '3px 10px',
                        borderRadius: 999,
                        marginBottom: 10,
                      }}
                    >
                      Most Popular
                    </span>
                  )}
                  <h3 className="c-darkpink" style={{ marginBottom: 4 }}>
                    {plan.name}
                  </h3>
                  <p style={{ fontSize: 13, color: '#666', marginBottom: 16 }}>{plan.tagline}</p>
                  <div style={{ fontSize: 30, fontWeight: 700, marginBottom: 18 }}>
                    {price === 0 ? 'Free' : `₹${price.toLocaleString('en-IN')}`}
                    {price > 0 && (
                      <span style={{ fontSize: 13, fontWeight: 400, color: '#777' }}>/mo</span>
                    )}
                  </div>
                  <ul
                    style={{
                      listStyle: 'none',
                      padding: 0,
                      margin: '0 0 22px',
                      flex: 1,
                      display: 'grid',
                      gap: 10,
                      fontSize: 14,
                      color: '#444',
                    }}
                  >
                    {plan.features.map((feat) => (
                      <li key={feat} style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                        <Check size={16} color="#ca1f63" style={{ flexShrink: 0, marginTop: 3 }} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className={`btn-awm ${plan.popular ? 'btn-awm-darkpink' : 'btn-awm-primary'}`}
                    style={{ width: '100%' }}
                    onClick={() => handleSelectPlan(plan)}
                  >
                    Choose {plan.name}
                  </button>
                </div>
              );
            })}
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
            <h3 className="c-darkpink" style={{ marginBottom: 6 }}>
              Confirm {checkoutPlan.name} Plan
            </h3>
            <p style={{ fontSize: 14, color: '#666', marginBottom: 18 }}>
              Account: <strong>{user.email}</strong>
            </p>
            <div
              style={{
                background: '#fdf0f5',
                padding: 16,
                borderRadius: 8,
                marginBottom: 20,
                fontSize: 14,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span>Billing Cycle</span>
                <strong>{annual ? 'Annual' : 'Monthly'}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Total Due Today</span>
                <strong>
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
