import React, { useState } from 'react';
import { INFLUENCER_FAQS } from '../data/content';
import { Accordion } from '../components/Accordion';
import { useApp } from '../context/AppContext';
import { apiSaveSubmission } from '../services/api';

export const InfluencerPage: React.FC = () => {
  const { showToast } = useApp();

  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [city, setCity] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [nameError, setNameError] = useState('');
  const [formError, setFormError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setNameError('Please enter your name.');
      setFormError('');
      return;
    }
    setNameError('');

    const ageNum = Number(age);
    if (!age || Number.isNaN(ageNum) || ageNum < 18 || ageNum > 90) {
      setFormError('Please enter a valid age (18+).');
      return;
    }
    if (!gender) {
      setFormError('Please select your gender.');
      return;
    }
    if (!city.trim()) {
      setFormError('Please enter your city.');
      return;
    }
    if (!/^\d{10}$/.test(mobile.trim())) {
      setFormError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setFormError('');
    await apiSaveSubmission('influencer', {
      name: name.trim(),
      age: ageNum,
      gender,
      city: city.trim(),
      mobile: mobile.trim(),
      email: email.trim(),
    });
    showToast(
      `Thank you, ${name.trim()}! Our Influencer Program team will contact you shortly.`,
      'success',
    );
    setName('');
    setAge('');
    setGender('');
    setCity('');
    setMobile('');
    setEmail('');
  };

  return (
    <>
      <section className="awm-page-hero awm-page-hero--influencer">
        <div className="container">
          <h1 style={{ textTransform: 'uppercase' }}>Be an Influencer</h1>
          <p>
            If you are keen to be an <strong>KindredVow Influencer</strong>, learn how it works
            below and apply to join our partner network.
          </p>
        </div>
      </section>

      <section className="pd-50">
        <div className="container grid-2" style={{ alignItems: 'start' }}>
          <div>
            <h2 className="c-darkpink" style={{ marginBottom: 20 }}>
              Influencer Program Details
            </h2>
            <Accordion items={INFLUENCER_FAQS} />
          </div>

          <div className="awm-form-panel">
            <h3 style={{ marginBottom: 8 }}>Apply to Become an Influencer</h3>
            <p style={{ fontSize: 14, opacity: 0.9, marginBottom: 20 }}>
              Refer single friends and family aged 30–55 and earn rewards for every verified
              referral.
            </p>
            <form onSubmit={handleSubmit} noValidate>
              <div className="awm-form-group">
                <input
                  type="text"
                  className="awm-input"
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (nameError) setNameError('');
                  }}
                />
                {nameError && <p className="awm-error">{nameError}</p>}
              </div>

              <div className="awm-form-group">
                <input
                  type="number"
                  className="awm-input"
                  placeholder="Age"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                />
              </div>

              <div className="awm-form-group">
                <select
                  className="awm-select"
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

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
                  type="tel"
                  className="awm-input"
                  placeholder="Mobile Number (10 digits)"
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

              {formError && <p className="awm-error">{formError}</p>}

              <button
                type="submit"
                className="btn-awm"
                style={{ width: '100%', background: '#fff', color: '#7a1e3a' }}
              >
                Submit Application
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};
