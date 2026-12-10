import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  Heart,
  Lock,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { AuthTab, useApp } from '../context/AppContext';
import { apiDemoLogin, apiLogin, apiResetPassword, apiSignup } from '../services/api';

interface AuthPageProps {
  defaultTab?: AuthTab;
}

export const AuthPage: React.FC<AuthPageProps> = ({ defaultTab = 'login' }) => {
  const { user, loginUser, logoutUser, showToast } = useApp();
  const navigate = useNavigate();
  const { pathname, search } = useLocation();

  const resolveTabFromRoute = (): AuthTab => {
    const paramTab = new URLSearchParams(search).get('tab');
    if (paramTab === 'signup' || paramTab === 'forgot' || paramTab === 'login') {
      return paramTab;
    }
    if (pathname === '/signup') return 'signup';
    if (pathname === '/forgot-password') return 'forgot';
    return defaultTab;
  };

  const [tab, setTab] = useState<AuthTab>(resolveTabFromRoute);

  useEffect(() => {
    setTab(resolveTabFromRoute());
  }, [pathname, search, defaultTab]);

  // Login state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPwd, setShowLoginPwd] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Signup state
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [gender, setGender] = useState('Male');
  const [mobile, setMobile] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [showSignupPwd, setShowSignupPwd] = useState(false);
  const [ageConfirmed, setAgeConfirmed] = useState(false);
  const [signupError, setSignupError] = useState('');

  // Forgot password flow state
  const [resetMobile, setResetMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [resetError, setResetError] = useState('');
  const [otpResent, setOtpResent] = useState(false);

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
      navigate('/dashboard');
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
      navigate('/dashboard');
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
    setTab('otp');
    showToast('Demo OTP 123456 sent to your mobile number.', 'info');
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{4,6}$/.test(otp.trim())) {
      setResetError('Please enter the 4–6 digit OTP sent to your mobile.');
      return;
    }
    setResetError('');
    setTab('reset');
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
    setTab('success');
  };

  return (
    <section className="kv-auth-page">
      <div className="container" style={{ maxWidth: 1020 }}>
        <div className="kv-auth-shell">
          {/* Left Editorial Showcase */}
          <aside className="kv-auth-showcase">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                <img
                  src="/img/kindredvow-logo.png"
                  alt="KindredVow"
                  style={{
                    width: 48,
                    height: 48,
                    objectFit: 'cover',
                    borderRadius: 10,
                    border: '1px solid rgba(197, 155, 95, 0.5)',
                  }}
                />
                <div>
                  <div
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: 22,
                      fontWeight: 700,
                    }}
                  >
                    KindredVow
                  </div>
                  <div
                    style={{
                      fontSize: 10,
                      letterSpacing: '0.18em',
                      textTransform: 'uppercase',
                      color: '#c59b5f',
                      fontWeight: 700,
                    }}
                  >
                    Curated Matchmaking
                  </div>
                </div>
              </div>

              <h1 style={{ fontSize: 'clamp(26px, 3vw, 34px)', lineHeight: 1.2, marginBottom: 14 }}>
                Where Mature Hearts Meet with Intention
              </h1>
              <p style={{ color: 'rgba(255,255,255,0.82)', fontSize: 14.5, marginBottom: 26 }}>
                Built exclusively for accomplished, sincere adults aged 30–55 who value
                authenticity, discretion, and shared life values.
              </p>

              <div style={{ display: 'grid', gap: 16 }}>
                <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <ShieldCheck size={20} color="#e7d5b8" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div style={{ fontSize: 13.5 }}>
                    <strong>Mandatory ID Verification</strong>
                    <div style={{ color: 'rgba(255,255,255,0.75)', fontSize: 12.5 }}>
                      Every profile is verified before entering curated match feeds.
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <Sparkles size={20} color="#e7d5b8" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div style={{ fontSize: 13.5 }}>
                    <strong>Data-Science Compatibility</strong>
                    <div style={{ color: 'rgba(255,255,255,0.75)', fontSize: 12.5 }}>
                      Thoughtful shortlists aligned on communication, finances, and lifestyle.
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <Heart size={20} color="#e7d5b8" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div style={{ fontSize: 13.5 }}>
                    <strong>Private &amp; Discreet</strong>
                    <div style={{ color: 'rgba(255,255,255,0.75)', fontSize: 12.5 }}>
                      Photo Blur and Off-Directory controls put you in complete command.
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="kv-auth-quote">
              <p style={{ margin: '0 0 8px', fontStyle: 'italic' }}>
                &ldquo;KindredVow introduced us based on shared values and life outlook — we knew on
                our second coffee that this was different.&rdquo;
              </p>
              <strong style={{ color: '#e7d5b8', fontSize: 12 }}>
                Ananya &amp; Vikram &bull; Bengaluru
              </strong>
            </div>
          </aside>

          {/* Right Interactive Form Card */}
          <div className="kv-auth-card">
            {user && tab !== 'success' ? (
              <div className="center" style={{ padding: '24px 12px' }}>
                <CheckCircle2 size={52} color="#7a1e3a" style={{ marginBottom: 14 }} />
                <h2 className="c-darkpink">Signed in as {user.firstName}</h2>
                <p style={{ color: '#5e5256', marginBottom: 24 }}>{user.email}</p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
                  <Link to="/dashboard" className="btn-awm btn-awm-primary">
                    Open Member Portal
                  </Link>
                  <button
                    type="button"
                    className="btn-awm"
                    style={{ borderColor: '#e7ddd6', color: '#7a1e3a' }}
                    onClick={logoutUser}
                  >
                    Logout
                  </button>
                </div>
              </div>
            ) : tab === 'success' ? (
              <div className="center" style={{ padding: '24px 12px' }}>
                <CheckCircle2 size={56} color="#7a1e3a" style={{ marginBottom: 14 }} />
                <h2 className="c-darkpink">Password Successfully Changed</h2>
                <p style={{ color: '#5e5256', marginBottom: 24 }}>
                  Your credentials have been updated. Sign in below to continue to your Member
                  Portal.
                </p>
                <button
                  type="button"
                  className="btn-awm btn-awm-primary"
                  onClick={() => setTab('login')}
                >
                  Back to Login
                </button>
              </div>
            ) : (
              <>
                {(tab === 'login' || tab === 'signup') && (
                  <div className="awm-auth-tabs" style={{ marginBottom: 24 }}>
                    <button
                      type="button"
                      className={`awm-auth-tab ${tab === 'login' ? 'active' : ''}`}
                      onClick={() => {
                        setLoginError('');
                        setTab('login');
                      }}
                    >
                      Login
                    </button>
                    <button
                      type="button"
                      className={`awm-auth-tab ${tab === 'signup' ? 'active' : ''}`}
                      onClick={() => {
                        setSignupError('');
                        setTab('signup');
                      }}
                    >
                      Sign Up
                    </button>
                  </div>
                )}

                {tab === 'login' && (
                  <form onSubmit={handleLogin} noValidate>
                    <h2 className="c-darkpink" style={{ fontSize: 26, marginBottom: 6 }}>
                      Welcome Back
                    </h2>
                    <p style={{ color: '#5e5256', fontSize: 14, marginBottom: 20 }}>
                      Sign in to review your curated matches and messages.
                    </p>

                    <div className="awm-form-group">
                      <label htmlFor="auth-login-email">Email Address</label>
                      <input
                        id="auth-login-email"
                        type="email"
                        className="awm-input"
                        placeholder="you@example.com"
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                      />
                    </div>

                    <div className="awm-form-group">
                      <label htmlFor="auth-login-password">Password</label>
                      <div style={{ position: 'relative' }}>
                        <input
                          id="auth-login-password"
                          type={showLoginPwd ? 'text' : 'password'}
                          className="awm-input"
                          placeholder="Enter your password"
                          value={loginPassword}
                          onChange={(e) => setLoginPassword(e.target.value)}
                          style={{ paddingRight: 42 }}
                        />
                        <button
                          type="button"
                          aria-label={showLoginPwd ? 'Hide password' : 'Show password'}
                          onClick={() => setShowLoginPwd((s) => !s)}
                          style={{
                            position: 'absolute',
                            right: 10,
                            top: '50%',
                            transform: 'translateY(-50%)',
                            background: 'none',
                            border: 'none',
                            color: '#5e5256',
                            cursor: 'pointer',
                            padding: 4,
                          }}
                        >
                          {showLoginPwd ? <EyeOff size={17} /> : <Eye size={17} />}
                        </button>
                      </div>
                      <div style={{ textAlign: 'right', marginTop: 8 }}>
                        <button
                          type="button"
                          onClick={() => {
                            setResetError('');
                            setTab('forgot');
                          }}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#7a1e3a',
                            fontSize: 12.5,
                            fontWeight: 600,
                            cursor: 'pointer',
                            padding: 0,
                          }}
                        >
                          Trouble logging in? Reset Password
                        </button>
                      </div>
                    </div>

                    {loginError && <p className="awm-error-dark">{loginError}</p>}

                    <button
                      type="submit"
                      className="btn-awm btn-awm-primary"
                      style={{ width: '100%', marginTop: 8 }}
                    >
                      <Lock size={16} /> Secure Login
                    </button>

                    <div
                      style={{
                        display: 'flex',
                        gap: 8,
                        marginTop: 14,
                        justifyContent: 'center',
                        flexWrap: 'wrap',
                      }}
                    >
                      <button
                        type="button"
                        className="btn-awm"
                        style={{ padding: '7px 14px', fontSize: 12, borderColor: '#e7ddd6', color: '#7a1e3a' }}
                        onClick={async () => {
                          const s = await apiDemoLogin('member');
                          loginUser(s);
                          showToast('Signed in as Demo Member.', 'info');
                          navigate('/dashboard');
                        }}
                      >
                        Try Demo Member
                      </button>
                      <button
                        type="button"
                        className="btn-awm"
                        style={{ padding: '7px 14px', fontSize: 12, borderColor: '#e7ddd6', color: '#5e5256' }}
                        onClick={async () => {
                          const s = await apiDemoLogin('admin');
                          loginUser(s);
                          showToast('Signed in as Demo Admin.', 'info');
                          navigate('/admin');
                        }}
                      >
                        Demo Admin
                      </button>
                    </div>

                    <p style={{ fontSize: 12, color: '#777', textAlign: 'center', marginTop: 16 }}>
                      By logging in you agree to our{' '}
                      <Link to="/terms" style={{ color: '#7a1e3a', textDecoration: 'underline' }}>
                        Terms &amp; Conditions
                      </Link>{' '}
                      and{' '}
                      <Link to="/privacy" style={{ color: '#7a1e3a', textDecoration: 'underline' }}>
                        Privacy Policy
                      </Link>
                      .
                    </p>
                  </form>
                )}

                {tab === 'signup' && (
                  <form onSubmit={handleSignup} noValidate>
                    <h2 className="c-darkpink" style={{ fontSize: 26, marginBottom: 6 }}>
                      Create Your Profile
                    </h2>
                    <p style={{ color: '#5e5256', fontSize: 14, marginBottom: 18 }}>
                      Join verified adults aged 30–55 seeking meaningful companionship.
                    </p>

                    <div className="grid-2" style={{ gap: 12 }}>
                      <div className="awm-form-group">
                        <label htmlFor="auth-signup-first">First Name</label>
                        <input
                          id="auth-signup-first"
                          type="text"
                          className="awm-input"
                          placeholder="First Name"
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                        />
                      </div>
                      <div className="awm-form-group">
                        <label htmlFor="auth-signup-last">Last Name</label>
                        <input
                          id="auth-signup-last"
                          type="text"
                          className="awm-input"
                          placeholder="Last Name"
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                        />
                      </div>
                      <div className="awm-form-group">
                        <label htmlFor="auth-signup-gender">Gender</label>
                        <select
                          id="auth-signup-gender"
                          className="awm-select"
                          value={gender}
                          onChange={(e) => setGender(e.target.value)}
                        >
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                        </select>
                      </div>
                      <div className="awm-form-group">
                        <label htmlFor="auth-signup-mobile">Mobile Number</label>
                        <input
                          id="auth-signup-mobile"
                          type="tel"
                          className="awm-input"
                          placeholder="10-digit mobile"
                          value={mobile}
                          onChange={(e) => setMobile(e.target.value)}
                        />
                      </div>
                      <div className="awm-form-group">
                        <label htmlFor="auth-signup-email">Email</label>
                        <input
                          id="auth-signup-email"
                          type="email"
                          className="awm-input"
                          placeholder="you@example.com"
                          value={signupEmail}
                          onChange={(e) => setSignupEmail(e.target.value)}
                        />
                      </div>
                      <div className="awm-form-group">
                        <label htmlFor="auth-signup-password">Password</label>
                        <div style={{ position: 'relative' }}>
                          <input
                            id="auth-signup-password"
                            type={showSignupPwd ? 'text' : 'password'}
                            className="awm-input"
                            placeholder="Min 6 characters"
                            value={signupPassword}
                            onChange={(e) => setSignupPassword(e.target.value)}
                            style={{ paddingRight: 38 }}
                          />
                          <button
                            type="button"
                            aria-label={showSignupPwd ? 'Hide password' : 'Show password'}
                            onClick={() => setShowSignupPwd((s) => !s)}
                            style={{
                              position: 'absolute',
                              right: 8,
                              top: '50%',
                              transform: 'translateY(-50%)',
                              background: 'none',
                              border: 'none',
                              color: '#5e5256',
                              cursor: 'pointer',
                            }}
                          >
                            {showSignupPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                          </button>
                        </div>
                      </div>
                    </div>

                    <label
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 8,
                        fontSize: 12.5,
                        color: '#555',
                        marginBottom: 14,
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

                {tab === 'forgot' && (
                  <form onSubmit={handleSendOtp} noValidate>
                    <button
                      type="button"
                      onClick={() => setTab('login')}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#7a1e3a',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                        cursor: 'pointer',
                        padding: 0,
                        marginBottom: 14,
                        fontSize: 13,
                        fontWeight: 600,
                      }}
                    >
                      <ArrowLeft size={14} /> Back to Login
                    </button>
                    <h2 className="c-darkpink" style={{ fontSize: 26, marginBottom: 6 }}>
                      Reset Password
                    </h2>
                    <p style={{ fontSize: 13.5, color: '#5e5256', marginBottom: 18 }}>
                      Enter your registered 10-digit mobile number to receive a one-time
                      verification code (OTP).
                    </p>
                    <div className="awm-form-group">
                      <label htmlFor="auth-reset-mobile">Registered Mobile Number</label>
                      <input
                        id="auth-reset-mobile"
                        type="tel"
                        className="awm-input"
                        placeholder="10-digit mobile number"
                        value={resetMobile}
                        onChange={(e) => setResetMobile(e.target.value)}
                      />
                    </div>
                    {resetError && <p className="awm-error-dark">{resetError}</p>}
                    <button type="submit" className="btn-awm btn-awm-primary" style={{ width: '100%' }}>
                      Send OTP
                    </button>
                  </form>
                )}

                {tab === 'otp' && (
                  <form onSubmit={handleVerifyOtp} noValidate>
                    <h2 className="c-darkpink" style={{ fontSize: 26, marginBottom: 6 }}>
                      Verify OTP
                    </h2>
                    <p style={{ fontSize: 13.5, color: '#5e5256', marginBottom: 18 }}>
                      We sent a one-time code to <strong>{resetMobile}</strong>.
                    </p>
                    <div className="awm-form-group">
                      <label htmlFor="auth-otp-code">OTP Code</label>
                      <input
                        id="auth-otp-code"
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
                            fontSize: 12.5,
                            fontWeight: 600,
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

                {tab === 'reset' && (
                  <form onSubmit={handleSetNewPassword} noValidate>
                    <h2 className="c-darkpink" style={{ fontSize: 26, marginBottom: 6 }}>
                      Create New Password
                    </h2>
                    <p style={{ fontSize: 13.5, color: '#5e5256', marginBottom: 18 }}>
                      Choose a strong password of at least 6 characters.
                    </p>
                    <div className="awm-form-group">
                      <label htmlFor="auth-new-pwd">New Password</label>
                      <input
                        id="auth-new-pwd"
                        type="password"
                        className="awm-input"
                        placeholder="Enter new password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                      />
                    </div>
                    <div className="awm-form-group">
                      <label htmlFor="auth-confirm-pwd">Confirm New Password</label>
                      <input
                        id="auth-confirm-pwd"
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
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
