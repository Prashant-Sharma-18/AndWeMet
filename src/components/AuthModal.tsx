import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Lock, X, ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { apiLogin, apiResetPassword, apiSignup } from '../services/api';

export const AuthModal: React.FC = () => {
  const {
    authOpen,
    authTab,
    setAuthTab,
    closeAuthModal,
    loginUser,
    showToast,
  } = useApp();

  // Login state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Signup state
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [gender, setGender] = useState('Male');
  const [mobile, setMobile] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [ageConfirmed, setAgeConfirmed] = useState(false);
  const [signupError, setSignupError] = useState('');

  // Forgot password flow state
  const [resetMobile, setResetMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [resetError, setResetError] = useState('');
  const [otpResent, setOtpResent] = useState(false);

  useEffect(() => {
    if (!authOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAuthModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [authOpen, closeAuthModal]);

  if (!authOpen) return null;

  const isSuccessView = authTab === 'success';

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(loginEmail.trim())) {
      setLoginError('Please enter a valid email address.');
      return;
    }
    if (loginPassword.length < 6) {
      setLoginError('Password must be at least 6 characters.');
      return;
    }
    setLoginError('');
    try {
      const session = await apiLogin({
        email: loginEmail.trim(),
        password: loginPassword,
      });
      loginUser(session);
      setLoginPassword('');
      showToast(`Welcome back, ${session.firstName}!`, 'success');
      closeAuthModal();
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : 'Login failed.');
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim()) {
      setSignupError('Please enter your first and last name.');
      return;
    }
    if (!/^\d{10}$/.test(mobile.trim())) {
      setSignupError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(signupEmail.trim())) {
      setSignupError('Please enter a valid email address.');
      return;
    }
    if (signupPassword.length < 6) {
      setSignupError('Password must be at least 6 characters.');
      return;
    }
    if (!ageConfirmed) {
      setSignupError('Please confirm that you meet the age requirement (30–55 years).');
      return;
    }
    setSignupError('');
    try {
      const session = await apiSignup({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: signupEmail.trim(),
        password: signupPassword,
        gender,
        mobile: mobile.trim(),
      });
      loginUser(session);
      setSignupPassword('');
      showToast(`Welcome to KindredVow, ${session.firstName}!`, 'success');
      closeAuthModal();
    } catch (err) {
      setSignupError(err instanceof Error ? err.message : 'Signup failed.');
    }
  };

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{10}$/.test(resetMobile.trim())) {
      setResetError('Enter a valid 10-digit registered mobile number.');
      return;
    }
    setResetError('');
    setOtpResent(false);
    setAuthTab('otp');
    showToast('Demo OTP 123456 sent to your mobile number.', 'info');
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{4,6}$/.test(otp.trim())) {
      setResetError('Please enter the 4–6 digit OTP sent to your mobile.');
      return;
    }
    setResetError('');
    setAuthTab('reset');
  };

  const handleSetNewPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 6) {
      setResetError('New password must be at least 6 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setResetError('Passwords do not match.');
      return;
    }
    setResetError('');
    await apiResetPassword(resetMobile.trim(), newPassword);
    setOtp('');
    setNewPassword('');
    setConfirmPassword('');
    setAuthTab('success');
  };

  return (
    <div className="awm-modal-backdrop" onClick={closeAuthModal} role="dialog" aria-modal="true">
      <div
        className={`awm-modal ${isSuccessView ? 'awm-modal--narrow' : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="awm-modal-close"
          onClick={closeAuthModal}
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        {isSuccessView ? (
          <div style={{ padding: '40px 28px', textAlign: 'center' }}>
            <img src="/img/done.png" alt="Success" style={{ height: 64, marginBottom: 16 }} />
            <h3 className="c-darkpink" style={{ marginBottom: 8 }}>
              Password Successfully Changed
            </h3>
            <p style={{ color: '#666', marginBottom: 24 }}>
              Your password has been updated. You can now sign in with your new credentials.
            </p>
            <button
              type="button"
              className="btn-awm btn-awm-primary"
              onClick={() => setAuthTab('login')}
            >
              Back to Login
            </button>
          </div>
        ) : (
          <div className="awm-auth-grid">
            <div className="awm-auth-aside">
              <div className="center">
                <img src="/img/kindredvow-mark.svg" alt="KindredVow" style={{ height: 52, marginBottom: 10 }} />
                <h4 style={{ margin: 0, color: '#7a1e3a' }}>We find the best match for you</h4>
              </div>
              <div className="awm-auth-benefit">
                <img src="/img/shape.png" alt="" style={{ width: 32, flexShrink: 0 }} />
                <p style={{ margin: 0 }}>
                  Trustworthy and secure platform customized for mature adults aged 30–55.
                </p>
              </div>
              <div className="awm-auth-benefit">
                <img src="/img/note.png" alt="" style={{ width: 32, flexShrink: 0 }} />
                <p style={{ margin: 0 }}>
                  Mandatory background verification on every profile for real, authentic matches.
                </p>
              </div>
            </div>

            <div className="awm-auth-main">
              {(authTab === 'login' || authTab === 'signup') && (
                <div className="awm-auth-tabs">
                  <button
                    type="button"
                    className={`awm-auth-tab ${authTab === 'login' ? 'active' : ''}`}
                    onClick={() => {
                      setLoginError('');
                      setAuthTab('login');
                    }}
                  >
                    Login
                  </button>
                  <button
                    type="button"
                    className={`awm-auth-tab ${authTab === 'signup' ? 'active' : ''}`}
                    onClick={() => {
                      setSignupError('');
                      setAuthTab('signup');
                    }}
                  >
                    Sign Up
                  </button>
                </div>
              )}

              {authTab === 'login' && (
                <form onSubmit={handleLogin} noValidate>
                  <div className="awm-form-group">
                    <label htmlFor="login-email">Email Address</label>
                    <input
                      id="login-email"
                      type="email"
                      className="awm-input"
                      placeholder="Enter your email"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                    />
                  </div>
                  <div className="awm-form-group">
                    <label htmlFor="login-password">Password</label>
                    <input
                      id="login-password"
                      type="password"
                      className="awm-input"
                      placeholder="Enter your password"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                    />
                    <div style={{ textAlign: 'right', marginTop: 6 }}>
                      <button
                        type="button"
                        onClick={() => {
                          setResetError('');
                          setAuthTab('forgot');
                        }}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: '#7a1e3a',
                          fontSize: 12,
                          cursor: 'pointer',
                          padding: 0,
                        }}
                      >
                        Trouble logging in?
                      </button>
                    </div>
                  </div>
                  {loginError && <p className="awm-error-dark">{loginError}</p>}
                  <button
                    type="submit"
                    className="btn-awm btn-awm-primary"
                    style={{ width: '100%', marginTop: 6 }}
                  >
                    <Lock size={16} /> Secure Login
                  </button>
                  <p style={{ fontSize: 12, color: '#777', textAlign: 'center', marginTop: 14 }}>
                    By logging in you agree to our{' '}
                    <Link
                      to="/terms"
                      onClick={closeAuthModal}
                      style={{ color: '#7a1e3a', textDecoration: 'underline' }}
                    >
                      Terms &amp; Conditions
                    </Link>{' '}
                    and{' '}
                    <Link
                      to="/privacy"
                      onClick={closeAuthModal}
                      style={{ color: '#7a1e3a', textDecoration: 'underline' }}
                    >
                      Privacy Policy
                    </Link>
                    .
                  </p>
                </form>
              )}

              {authTab === 'signup' && (
                <form onSubmit={handleSignup} noValidate>
                  <div className="grid-2" style={{ gap: 12 }}>
                    <div className="awm-form-group">
                      <label htmlFor="signup-first">First Name</label>
                      <input
                        id="signup-first"
                        type="text"
                        className="awm-input"
                        placeholder="First Name"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                      />
                    </div>
                    <div className="awm-form-group">
                      <label htmlFor="signup-last">Last Name</label>
                      <input
                        id="signup-last"
                        type="text"
                        className="awm-input"
                        placeholder="Last Name"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                      />
                    </div>
                    <div className="awm-form-group">
                      <label htmlFor="signup-gender">Gender</label>
                      <select
                        id="signup-gender"
                        className="awm-select"
                        value={gender}
                        onChange={(e) => setGender(e.target.value)}
                      >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                      </select>
                    </div>
                    <div className="awm-form-group">
                      <label htmlFor="signup-mobile">Mobile Number</label>
                      <input
                        id="signup-mobile"
                        type="tel"
                        className="awm-input"
                        placeholder="10-digit mobile"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                      />
                    </div>
                    <div className="awm-form-group">
                      <label htmlFor="signup-email">Email</label>
                      <input
                        id="signup-email"
                        type="email"
                        className="awm-input"
                        placeholder="you@example.com"
                        value={signupEmail}
                        onChange={(e) => setSignupEmail(e.target.value)}
                      />
                    </div>
                    <div className="awm-form-group">
                      <label htmlFor="signup-password">Password</label>
                      <input
                        id="signup-password"
                        type="password"
                        className="awm-input"
                        placeholder="Min 6 characters"
                        value={signupPassword}
                        onChange={(e) => setSignupPassword(e.target.value)}
                      />
                    </div>
                  </div>
                  <label
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 8,
                      fontSize: 12,
                      color: '#555',
                      marginBottom: 12,
                      cursor: 'pointer',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={ageConfirmed}
                      onChange={(e) => setAgeConfirmed(e.target.checked)}
                    />
                    <span>
                      I confirm that I am between 30 and 55 years of age and all information
                      provided is accurate.
                    </span>
                  </label>
                  {signupError && <p className="awm-error-dark">{signupError}</p>}
                  <button type="submit" className="btn-awm btn-awm-primary" style={{ width: '100%' }}>
                    <Lock size={16} /> Create Your Account
                  </button>
                </form>
              )}

              {authTab === 'forgot' && (
                <form onSubmit={handleSendOtp} noValidate>
                  <button
                    type="button"
                    onClick={() => setAuthTab('login')}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#7a1e3a',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                      cursor: 'pointer',
                      padding: 0,
                      marginBottom: 12,
                      fontSize: 13,
                    }}
                  >
                    <ArrowLeft size={14} /> Back to Login
                  </button>
                  <h3 className="c-pink">Reset Password</h3>
                  <div className="awm-form-group">
                    <label htmlFor="reset-mobile">Registered Mobile Number</label>
                    <input
                      id="reset-mobile"
                      type="tel"
                      className="awm-input"
                      placeholder="Enter 10-digit mobile number"
                      value={resetMobile}
                      onChange={(e) => setResetMobile(e.target.value)}
                    />
                  </div>
                  <p style={{ fontSize: 12, color: '#666' }}>
                    We will send a one-time verification code (OTP) to your registered mobile
                    number.
                  </p>
                  {resetError && <p className="awm-error-dark">{resetError}</p>}
                  <button type="submit" className="btn-awm btn-awm-primary" style={{ width: '100%' }}>
                    Send OTP
                  </button>
                </form>
              )}

              {authTab === 'otp' && (
                <form onSubmit={handleVerifyOtp} noValidate>
                  <h3 className="c-pink">Enter OTP</h3>
                  <p style={{ fontSize: 13, color: '#666' }}>
                    We sent an OTP to <strong>{resetMobile}</strong>.
                  </p>
                  <div className="awm-form-group">
                    <label htmlFor="otp-code">OTP Code</label>
                    <input
                      id="otp-code"
                      type="text"
                      className="awm-input"
                      placeholder="Enter OTP (e.g. 123456)"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                    />
                    <div style={{ textAlign: 'right', marginTop: 6 }}>
                      <button
                        type="button"
                        onClick={() => {
                          setOtpResent(true);
                          showToast('OTP resent to your mobile number.', 'info');
                        }}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: '#7a1e3a',
                          fontSize: 12,
                          cursor: 'pointer',
                        }}
                      >
                        {otpResent ? 'OTP Resent!' : 'Resend OTP'}
                      </button>
                    </div>
                  </div>
                  {resetError && <p className="awm-error-dark">{resetError}</p>}
                  <button type="submit" className="btn-awm btn-awm-primary" style={{ width: '100%' }}>
                    Verify &amp; Proceed
                  </button>
                </form>
              )}

              {authTab === 'reset' && (
                <form onSubmit={handleSetNewPassword} noValidate>
                  <h3 className="c-pink">Generate Password</h3>
                  <div className="awm-form-group">
                    <label htmlFor="new-pwd">New Password</label>
                    <input
                      id="new-pwd"
                      type="password"
                      className="awm-input"
                      placeholder="Enter new password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                    />
                  </div>
                  <div className="awm-form-group">
                    <label htmlFor="confirm-pwd">Confirm New Password</label>
                    <input
                      id="confirm-pwd"
                      type="password"
                      className="awm-input"
                      placeholder="Confirm new password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                  </div>
                  {resetError && <p className="awm-error-dark">{resetError}</p>}
                  <button type="submit" className="btn-awm btn-awm-primary" style={{ width: '100%' }}>
                    Update Password
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
