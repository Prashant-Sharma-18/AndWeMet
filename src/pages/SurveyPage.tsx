import React, { useState } from 'react';
import { CheckCircle2, ArrowLeft, ArrowRight } from 'lucide-react';
import {
  SURVEY_CITY_OPTIONS,
  SURVEY_PROFESSION_OPTIONS,
  SURVEY_STATUS_OPTIONS,
} from '../data/content';
import { useApp } from '../context/AppContext';
import { apiSaveSubmission } from '../services/api';

interface SurveyState {
  email: string;
  status: string;
  city: string;
  profession: string;
  otherProfession: string;
  age: number;
  gender: string;
  desiredTraits: string;
  dealBreakers: string;
  trustOnline: string;
  distrustReason: string;
  willingToPay: string;
  wantUpdates: string;
  satisfaction: string;
  heardFrom: string[];
}

const INITIAL_SURVEY: SurveyState = {
  email: '',
  status: '',
  city: '',
  profession: '',
  otherProfession: '',
  age: 34,
  gender: '',
  desiredTraits: '',
  dealBreakers: '',
  trustOnline: '',
  distrustReason: '',
  willingToPay: '',
  wantUpdates: '',
  satisfaction: '',
  heardFrom: [],
};

export const SurveyPage: React.FC = () => {
  const { showToast } = useApp();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<SurveyState>(INITIAL_SURVEY);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const totalSteps = 3;
  const progress = Math.round((step / totalSteps) * 100);

  const toggleHeardFrom = (source: string) => {
    setForm((prev) => ({
      ...prev,
      heardFrom: prev.heardFrom.includes(source)
        ? prev.heardFrom.filter((s) => s !== source)
        : [...prev.heardFrom, source],
    }));
  };

  const validateStep = (targetStep: number): boolean => {
    if (targetStep === 1) {
      if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        setError('Please enter a valid email address.');
        return false;
      }
      if (!form.status || !form.city || !form.profession) {
        setError('Please select your current status, city, and profession.');
        return false;
      }
      if (form.profession === 'Other' && !form.otherProfession.trim()) {
        setError('Please specify your profession.');
        return false;
      }
      if (!form.gender) {
        setError('Please select your gender.');
        return false;
      }
    }
    if (targetStep === 2) {
      if (!form.desiredTraits.trim() || !form.dealBreakers.trim()) {
        setError('Please share the traits you look for and your deal-breakers.');
        return false;
      }
      if (!form.trustOnline) {
        setError('Please indicate whether you trust online matchmaking sites.');
        return false;
      }
      if (form.trustOnline === 'No' && !form.distrustReason.trim()) {
        setError('Please share why you do not trust online matchmaking sites.');
        return false;
      }
      if (!form.wantUpdates) {
        setError('Please let us know if you would like launch updates.');
        return false;
      }
    }
    if (targetStep === 3) {
      if (!form.satisfaction) {
        setError('Please rate your overall satisfaction with this survey.');
        return false;
      }
      if (form.heardFrom.length === 0) {
        setError('Please select at least one way you heard about KindredVow.');
        return false;
      }
    }
    setError('');
    return true;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((s) => Math.min(totalSteps, s + 1));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(3)) return;
    await apiSaveSubmission('survey', { ...form });
    setSubmitted(true);
    showToast('Survey saved successfully! Thank you for your feedback.', 'success');
  };

  return (
    <>
      <section className="awm-page-hero awm-page-hero--about" style={{ minHeight: 240 }}>
        <div className="container">
          <h1>KindredVow Matchmaking Survey</h1>
          <p>
            Your personal details remain strictly confidential. Help us tailor KindredVow for adults
            aged 30–55.
          </p>
        </div>
      </section>

      <section className="pd-50" style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: 820 }}>
          <div className="survey-card">
            {submitted ? (
              <div className="center" style={{ padding: '24px 12px' }}>
                <CheckCircle2 size={56} color="#7a1e3a" style={{ marginBottom: 14 }} />
                <h2 className="c-darkpink">Thank You for Completing the Survey!</h2>
                <p style={{ color: '#555', maxWidth: 520, margin: '0 auto 24px' }}>
                  We appreciate your insights, <strong>{form.email}</strong>. Your responses help
                  us build a safer, smarter matchmaking experience for ages 30–55.
                </p>
                <button
                  type="button"
                  className="btn-awm btn-awm-primary"
                  onClick={() => {
                    setForm(INITIAL_SURVEY);
                    setStep(1);
                    setSubmitted(false);
                  }}
                >
                  Submit Another Response
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 8,
                    fontSize: 13,
                    fontWeight: 700,
                    color: '#7a1e3a',
                  }}
                >
                  <span>
                    Step {step} of {totalSteps}
                  </span>
                  <span>{progress}% Complete</span>
                </div>
                <div className="survey-progress-track">
                  <div className="survey-progress-bar" style={{ width: `${progress}%` }} />
                </div>

                {step === 1 && (
                  <div>
                    <h3 className="c-darkpink" style={{ marginBottom: 18 }}>
                      Enter Your Personal Info
                    </h3>
                    <div className="grid-2" style={{ gap: 18, alignItems: 'start' }}>
                      <div>
                        <div className="awm-form-group">
                          <label htmlFor="survey-email">Your Email ID</label>
                          <input
                            id="survey-email"
                            type="email"
                            className="awm-input"
                            placeholder="you@example.com"
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                          />
                        </div>
                        <div className="awm-form-group">
                          <label htmlFor="survey-status">Current Marital Status</label>
                          <select
                            id="survey-status"
                            className="awm-select"
                            value={form.status}
                            onChange={(e) => setForm({ ...form, status: e.target.value })}
                          >
                            <option value="">Select Current Status</option>
                            {SURVEY_STATUS_OPTIONS.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="awm-form-group">
                          <label htmlFor="survey-city">City of Residence</label>
                          <select
                            id="survey-city"
                            className="awm-select"
                            value={form.city}
                            onChange={(e) => setForm({ ...form, city: e.target.value })}
                          >
                            <option value="">Select Your City</option>
                            {SURVEY_CITY_OPTIONS.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <div className="awm-form-group">
                          <label htmlFor="survey-profession">Profession</label>
                          <select
                            id="survey-profession"
                            className="awm-select"
                            value={form.profession}
                            onChange={(e) => setForm({ ...form, profession: e.target.value })}
                          >
                            <option value="">Select Profession</option>
                            {SURVEY_PROFESSION_OPTIONS.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>

                        {form.profession === 'Other' && (
                          <div className="awm-form-group">
                            <label htmlFor="survey-other-prof">Specify Profession</label>
                            <input
                              id="survey-other-prof"
                              type="text"
                              className="awm-input"
                              placeholder="Enter your profession"
                              value={form.otherProfession}
                              onChange={(e) =>
                                setForm({ ...form, otherProfession: e.target.value })
                              }
                            />
                          </div>
                        )}

                        <div className="awm-form-group">
                          <label>Age (30–55)</label>
                          <div className="age-stepper">
                            <button
                              type="button"
                              aria-label="Decrease age"
                              onClick={() =>
                                setForm((p) => ({ ...p, age: Math.max(30, p.age - 1) }))
                              }
                            >
                              -
                            </button>
                            <input
                              type="number"
                              min={30}
                              max={55}
                              value={form.age}
                              onChange={(e) =>
                                setForm({
                                  ...form,
                                  age: Math.min(55, Math.max(30, Number(e.target.value) || 30)),
                                })
                              }
                            />
                            <button
                              type="button"
                              aria-label="Increase age"
                              onClick={() =>
                                setForm((p) => ({ ...p, age: Math.min(55, p.age + 1) }))
                              }
                            >
                              +
                            </button>
                          </div>
                        </div>

                        <div className="awm-form-group">
                          <label>Gender</label>
                          <div style={{ display: 'flex', gap: 18 }}>
                            {['Male', 'Female'].map((g) => (
                              <label
                                key={g}
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: 6,
                                  fontWeight: 400,
                                  cursor: 'pointer',
                                }}
                              >
                                <input
                                  type="radio"
                                  name="survey-gender"
                                  value={g}
                                  checked={form.gender === g}
                                  onChange={() => setForm({ ...form, gender: g })}
                                />
                                {g}
                              </label>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <h3 className="c-darkpink" style={{ marginBottom: 18 }}>
                      Preferences &amp; Expectations
                    </h3>
                    <div className="awm-form-group">
                      <label htmlFor="survey-traits">
                        1) What are the traits you are looking for in a partner?
                      </label>
                      <input
                        id="survey-traits"
                        type="text"
                        className="awm-input"
                        placeholder="e.g., Emotional maturity, shared values, sense of humor"
                        value={form.desiredTraits}
                        onChange={(e) => setForm({ ...form, desiredTraits: e.target.value })}
                      />
                    </div>
                    <div className="awm-form-group">
                      <label htmlFor="survey-dealbreakers">
                        2) What are your deal-breakers (traits you do not want)?
                      </label>
                      <input
                        id="survey-dealbreakers"
                        type="text"
                        className="awm-input"
                        placeholder="e.g., Dishonesty, smoking, unwillingness to communicate"
                        value={form.dealBreakers}
                        onChange={(e) => setForm({ ...form, dealBreakers: e.target.value })}
                      />
                    </div>
                    <div className="awm-form-group">
                      <label>3) Do you trust online matchmaking sites?</label>
                      <div style={{ display: 'flex', gap: 18 }}>
                        {['Yes', 'No'].map((ans) => (
                          <label
                            key={ans}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 6,
                              fontWeight: 400,
                              cursor: 'pointer',
                            }}
                          >
                            <input
                              type="radio"
                              name="trustOnline"
                              value={ans}
                              checked={form.trustOnline === ans}
                              onChange={() => setForm({ ...form, trustOnline: ans })}
                            />
                            {ans}
                          </label>
                        ))}
                      </div>
                    </div>

                    {form.trustOnline === 'No' && (
                      <div className="awm-form-group">
                        <label htmlFor="survey-distrust">4) If &ldquo;No&rdquo;, please state the reason(s)</label>
                        <input
                          id="survey-distrust"
                          type="text"
                          className="awm-input"
                          placeholder="e.g., Fake profiles, lack of verification"
                          value={form.distrustReason}
                          onChange={(e) => setForm({ ...form, distrustReason: e.target.value })}
                        />
                      </div>
                    )}

                    <div className="awm-form-group">
                      <label htmlFor="survey-pay">
                        5) How much are you willing to pay monthly to find a verified match?
                      </label>
                      <input
                        id="survey-pay"
                        type="text"
                        className="awm-input"
                        placeholder="e.g., ₹1,500 – ₹3,000"
                        value={form.willingToPay}
                        onChange={(e) => setForm({ ...form, willingToPay: e.target.value })}
                      />
                    </div>

                    <div className="awm-form-group">
                      <label>6) Would you like to be updated on KindredVow features &amp; events?</label>
                      <div style={{ display: 'flex', gap: 18 }}>
                        {['Yes', 'No'].map((ans) => (
                          <label
                            key={ans}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 6,
                              fontWeight: 400,
                              cursor: 'pointer',
                            }}
                          >
                            <input
                              type="radio"
                              name="wantUpdates"
                              value={ans}
                              checked={form.wantUpdates === ans}
                              onChange={() => setForm({ ...form, wantUpdates: ans })}
                            />
                            {ans}
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div>
                    <h3 className="c-darkpink" style={{ marginBottom: 18 }}>
                      Feedback &amp; Referral
                    </h3>
                    <div className="awm-form-group">
                      <label>Please rate your overall satisfaction with this survey experience:</label>
                      <div style={{ display: 'grid', gap: 8, marginTop: 8 }}>
                        {[
                          'Not Satisfied',
                          'Quite Satisfied',
                          'Satisfied',
                          'Completely Satisfied',
                        ].map((opt) => (
                          <label
                            key={opt}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 8,
                              fontWeight: 400,
                              cursor: 'pointer',
                            }}
                          >
                            <input
                              type="radio"
                              name="satisfaction"
                              value={opt}
                              checked={form.satisfaction === opt}
                              onChange={() => setForm({ ...form, satisfaction: opt })}
                            />
                            {opt}
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="awm-form-group">
                      <label>How did you hear about KindredVow?</label>
                      <div style={{ display: 'grid', gap: 8, marginTop: 8 }}>
                        {['Google', 'A friend or family member', 'Social Media', 'Newspaper / Press'].map(
                          (src) => (
                            <label
                              key={src}
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 8,
                                fontWeight: 400,
                                cursor: 'pointer',
                              }}
                            >
                              <input
                                type="checkbox"
                                checked={form.heardFrom.includes(src)}
                                onChange={() => toggleHeardFrom(src)}
                              />
                              {src}
                            </label>
                          ),
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {error && <p className="awm-error-dark">{error}</p>}

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginTop: 24,
                    gap: 12,
                  }}
                >
                  {step > 1 ? (
                    <button
                      type="button"
                      className="btn-awm"
                      style={{ borderColor: '#ccc', color: '#333' }}
                      onClick={() => {
                        setError('');
                        setStep((s) => s - 1);
                      }}
                    >
                      <ArrowLeft size={16} /> Back
                    </button>
                  ) : (
                    <span />
                  )}

                  {step < totalSteps ? (
                    <button
                      type="button"
                      className="btn-awm btn-awm-primary"
                      onClick={handleNext}
                    >
                      Next <ArrowRight size={16} />
                    </button>
                  ) : (
                    <button type="submit" className="btn-awm btn-awm-darkpink">
                      Submit Survey
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
};
