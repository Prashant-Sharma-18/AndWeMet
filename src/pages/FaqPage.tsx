import React, { useState } from 'react';
import { GENERAL_FAQS } from '../data/content';
import { Accordion } from '../components/Accordion';
import { useApp } from '../context/AppContext';
import { apiSaveSubmission } from '../services/api';

export const FaqPage: React.FC = () => {
  const { showToast } = useApp();

  const [name, setName] = useState('');
  const [dob, setDob] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [maritalStatus, setMaritalStatus] = useState('');
  const [divorceCity, setDivorceCity] = useState('');
  const [divorceYear, setDivorceYear] = useState('');
  const [separatedYears, setSeparatedYears] = useState('');
  const [lossYear, setLossYear] = useState('');
  const [city, setCity] = useState('');
  const [profession, setProfession] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!dob) {
      setError('Please enter your date of birth.');
      return;
    }
    if (!/^\d{10}$/.test(mobile.trim())) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!maritalStatus) {
      setError('Please select your marital status.');
      return;
    }
    setError('');
    await apiSaveSubmission('early-bird', {
      name: name.trim(),
      dob,
      mobile: mobile.trim(),
      email: email.trim(),
      maritalStatus,
      city: city.trim(),
      profession: profession.trim(),
    });
    showToast(`Thanks ${name.trim()}! You are registered for our early-bird offer.`, 'success');
    setName('');
    setDob('');
    setMobile('');
    setEmail('');
    setMaritalStatus('');
    setDivorceCity('');
    setDivorceYear('');
    setSeparatedYears('');
    setLossYear('');
    setCity('');
    setProfession('');
  };

  return (
    <>
      <section className="awm-page-hero awm-page-hero--faq">
        <div className="container">
          <h1>Frequently Asked Questions</h1>
          <p>
            Everything you need to know about KindredVow, mandatory verification, and our early-bird
            membership.
          </p>
        </div>
      </section>

      <section className="pd-50">
        <div className="container grid-2" style={{ alignItems: 'start' }}>
          <div>
            <h2 className="c-darkpink" style={{ marginBottom: 20 }}>
              FAQ
            </h2>
            <Accordion items={GENERAL_FAQS} />
          </div>

          <div className="awm-form-panel">
            <div className="center" style={{ marginBottom: 18 }}>
              <img src="/img/pin.png" alt="" style={{ height: 34, marginBottom: 8 }} />
              <p style={{ margin: 0, fontSize: 14, opacity: 0.92 }}>
                Interested in finding a companion? Fill in your contact details to avail our
                early-bird offer.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <div className="awm-form-group">
                <input
                  type="text"
                  className="awm-input"
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="awm-form-group">
                <label htmlFor="faq-dob" style={{ fontSize: 12 }}>
                  Date of Birth
                </label>
                <input
                  id="faq-dob"
                  type="date"
                  className="awm-input"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                />
              </div>
              <div className="awm-form-group">
                <input
                  type="tel"
                  className="awm-input"
                  placeholder="10-digit Mobile Number"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                />
              </div>
              <div className="awm-form-group">
                <input
                  type="email"
                  className="awm-input"
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="awm-form-group">
                <select
                  className="awm-select"
                  value={maritalStatus}
                  onChange={(e) => setMaritalStatus(e.target.value)}
                >
                  <option value="">Marital Status</option>
                  <option value="Single">Single</option>
                  <option value="Divorced">Divorced</option>
                  <option value="Separated">Separated</option>
                  <option value="Widow">Widow</option>
                  <option value="Widower">Widower</option>
                </select>
              </div>

              {maritalStatus === 'Divorced' && (
                <>
                  <div className="awm-form-group">
                    <input
                      type="text"
                      className="awm-input"
                      placeholder="City of Divorce Filing"
                      value={divorceCity}
                      onChange={(e) => setDivorceCity(e.target.value)}
                    />
                  </div>
                  <div className="awm-form-group">
                    <input
                      type="text"
                      className="awm-input"
                      placeholder="Year of Filing Divorce"
                      value={divorceYear}
                      onChange={(e) => setDivorceYear(e.target.value)}
                    />
                  </div>
                </>
              )}

              {maritalStatus === 'Separated' && (
                <div className="awm-form-group">
                  <select
                    className="awm-select"
                    value={separatedYears}
                    onChange={(e) => setSeparatedYears(e.target.value)}
                  >
                    <option value="">Years Separated</option>
                    <option value="Less than 1 Year">Less than 1 Year</option>
                    <option value="1 Year">1 Year</option>
                    <option value="2 Years">2 Years</option>
                    <option value="3 Years">3 Years</option>
                    <option value="More than 3 Years">More than 3 Years</option>
                  </select>
                </div>
              )}

              {(maritalStatus === 'Widow' || maritalStatus === 'Widower') && (
                <div className="awm-form-group">
                  <input
                    type="text"
                    className="awm-input"
                    placeholder="Year of the Loss"
                    value={lossYear}
                    onChange={(e) => setLossYear(e.target.value)}
                  />
                </div>
              )}

              <div className="awm-form-group">
                <input
                  type="text"
                  className="awm-input"
                  placeholder="City"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
              </div>
              <div className="awm-form-group">
                <input
                  type="text"
                  className="awm-input"
                  placeholder="Profession"
                  value={profession}
                  onChange={(e) => setProfession(e.target.value)}
                />
              </div>

              {error && <p className="awm-error">{error}</p>}

              <button
                type="submit"
                className="btn-awm"
                style={{ width: '100%', background: '#fff', color: '#7a1e3a' }}
              >
                Submit Early Bird Request
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};
