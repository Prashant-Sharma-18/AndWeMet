import React, { useEffect, useRef, useState } from 'react';
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Bell,
  BookOpen,
  ChevronDown,
  ClipboardList,
  Globe,
  Heart,
  HelpCircle,
  KeyRound,
  LogOut,
  Mail,
  Menu,
  ShieldCheck,
  Smartphone,
  Sparkles,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BLOG_POSTS } from '../data/content';

type MegaKey = 'discover' | 'resources' | null;

export const Navbar: React.FC = () => {
  const {
    user,
    logoutUser,
    language,
    setLanguage,
    t,
    notifications,
    unreadCount,
    markAllNotificationsRead,
  } = useApp();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isDiscoverActive = ['/about', '/survey', '/influencer', '/influencer-portal', '/coming-soon'].includes(pathname);
  const isResourcesActive =
    pathname.startsWith('/blog') || ['/faq', '/safety', '/contact', '/admin'].includes(pathname);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [activeMega, setActiveMega] = useState<MegaKey>(null);
  const navRef = useRef<HTMLElement>(null);
  const lastHoverOpenRef = useRef<number>(0);

  const closeAll = () => {
    setMenuOpen(false);
    setLangOpen(false);
    setNotifOpen(false);
    setActiveMega(null);
  };

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveMega(null);
        setLangOpen(false);
        setNotifOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveMega(null);
        setLangOpen(false);
        setNotifOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const openMegaOnHover = (key: Exclude<MegaKey, null>) => {
    if (window.innerWidth > 992) {
      if (activeMega !== key) {
        lastHoverOpenRef.current = Date.now();
      }
      setLangOpen(false);
      setActiveMega(key);
    }
  };

  const toggleMega = (key: Exclude<MegaKey, null>) => {
    setLangOpen(false);
    setActiveMega((prev) => {
      if (prev === key && Date.now() - lastHoverOpenRef.current < 300) {
        return key;
      }
      return prev === key ? null : key;
    });
  };

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 900 }}>
      <div className="awm-topbar">
        <div className="container awm-topbar-inner">
          <span className="awm-topbar-pill">
            <ShieldCheck size={13} />
            100% Background Verified &bull; Curated Matchmaking for Ages 30–55
          </span>
          <div style={{ display: 'flex', gap: 16 }}>
            <Link to="/faq" style={{ color: 'rgba(255,255,255,0.78)' }}>
              How Verification Works
            </Link>
            <Link to="/survey" style={{ color: '#e7d5b8', fontWeight: 600 }}>
              Take Our Survey &rarr;
            </Link>
          </div>
        </div>
      </div>

      <nav
        ref={navRef}
        className="awm-navbar"
        style={{ position: 'relative' }}
        onMouseLeave={() => {
          if (window.innerWidth > 992) setActiveMega(null);
        }}
      >
        <div className="container awm-navbar-inner">
          <Link to="/" className="awm-brand" onClick={closeAll}>
            <img src="/img/kindredvow-logo.png" alt="KindredVow logo" style={{ objectFit: 'cover' }} />
            <span className="awm-brand-text">
              <span>KindredVow</span>
              <span className="awm-brand-sub">Curated Matchmaking</span>
            </span>
          </Link>

        <button
          type="button"
          className="awm-nav-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <ul className={`awm-nav-links ${menuOpen ? 'open' : ''}`}>
          <li>
            <NavLink to="/" end onClick={closeAll}>
              {t('nav.home')}
            </NavLink>
          </li>

          {/* Discover Megamenu */}
          <li
            className="awm-mega-item"
            onMouseEnter={() => openMegaOnHover('discover')}
          >
            <button
              type="button"
              className={`awm-nav-btn ${isDiscoverActive ? 'active' : ''}`}
              aria-haspopup="true"
              aria-expanded={activeMega === 'discover'}
              onClick={() => toggleMega('discover')}
            >
              Discover
              <ChevronDown
                size={15}
                style={{
                  transform: activeMega === 'discover' ? 'rotate(180deg)' : 'none',
                  transition: 'transform 0.2s ease',
                }}
              />
            </button>

            {activeMega === 'discover' && (
              <div className="awm-mega-panel" role="region" aria-label="Discover menu">
                <div className="container awm-mega-grid">
                  <div>
                    <h4 className="awm-mega-heading">Platform &amp; Story</h4>
                    <ul className="awm-mega-list">
                      <li>
                        <Link to="/about" className="awm-mega-link" onClick={closeAll}>
                          <Heart size={18} color="#7a1e3a" style={{ flexShrink: 0, marginTop: 2 }} />
                          <span>
                            <span className="awm-mega-link-title">{t('nav.about')}</span>
                            <span className="awm-mega-link-desc">
                              Our mission for thoughtful matchmaking aged 30–55.
                            </span>
                          </span>
                        </Link>
                      </li>
                      <li>
                        <Link to="/dashboard" className="awm-mega-link" onClick={closeAll}>
                          <ShieldCheck
                            size={18}
                            color="#7a1e3a"
                            style={{ flexShrink: 0, marginTop: 2 }}
                          />
                          <span>
                            <span className="awm-mega-link-title">Member Portal</span>
                            <span className="awm-mega-link-desc">
                              Curated matches, messaging, and mandatory verification.
                            </span>
                          </span>
                        </Link>
                      </li>
                      <li>
                        <Link to="/coming-soon" className="awm-mega-link" onClick={closeAll}>
                          <Smartphone
                            size={18}
                            color="#7a1e3a"
                            style={{ flexShrink: 0, marginTop: 2 }}
                          />
                          <span>
                            <span className="awm-mega-link-title">Mobile App Preview</span>
                            <span className="awm-mega-link-desc">
                              See what is coming soon on iOS and Android.
                            </span>
                          </span>
                        </Link>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="awm-mega-heading">Get Involved</h4>
                    <ul className="awm-mega-list">
                      <li>
                        <Link to="/survey" className="awm-mega-link" onClick={closeAll}>
                          <ClipboardList
                            size={18}
                            color="#7a1e3a"
                            style={{ flexShrink: 0, marginTop: 2 }}
                          />
                          <span>
                            <span className="awm-mega-link-title">{t('nav.survey')}</span>
                            <span className="awm-mega-link-desc">
                              Share your preferences in our 3-step survey.
                            </span>
                          </span>
                        </Link>
                      </li>
                      <li>
                        <Link to="/influencer" className="awm-mega-link" onClick={closeAll}>
                          <Users size={18} color="#7a1e3a" style={{ flexShrink: 0, marginTop: 2 }} />
                          <span>
                            <span className="awm-mega-link-title">{t('nav.influencer')}</span>
                            <span className="awm-mega-link-desc">
                              Refer single friends &amp; family and earn rewards.
                            </span>
                          </span>
                        </Link>
                      </li>
                      <li>
                        <Link to="/influencer-portal" className="awm-mega-link" onClick={closeAll}>
                          <Sparkles
                            size={18}
                            color="#7a1e3a"
                            style={{ flexShrink: 0, marginTop: 2 }}
                          />
                          <span>
                            <span className="awm-mega-link-title">Influencer Portal</span>
                            <span className="awm-mega-link-desc">
                              Track referral links, signups, and payouts.
                            </span>
                          </span>
                        </Link>
                      </li>
                      <li>
                        <Link to="/packages" className="awm-mega-link" onClick={closeAll}>
                          <Sparkles
                            size={18}
                            color="#7a1e3a"
                            style={{ flexShrink: 0, marginTop: 2 }}
                          />
                          <span>
                            <span className="awm-mega-link-title">{t('nav.packages')}</span>
                            <span className="awm-mega-link-desc">
                              Compare Explorer, Silver, Gold, and Platinum plans.
                            </span>
                          </span>
                        </Link>
                      </li>
                    </ul>
                  </div>

                  <div className="awm-mega-spotlight">
                    <h4>Join 6,400+ Verified Members</h4>
                    <p>
                      Every profile on KindredVow undergoes mandatory background verification so you
                      connect only with sincere individuals aged 30–55.
                    </p>
                    {user ? (
                      <Link
                        to="/dashboard"
                        className="btn-awm btn-awm-darkpink"
                        style={{ padding: '9px 18px', fontSize: 13 }}
                        onClick={closeAll}
                      >
                        Open Member Portal
                      </Link>
                    ) : (
                      <Link
                        to="/signup"
                        className="btn-awm btn-awm-darkpink"
                        style={{ padding: '9px 18px', fontSize: 13 }}
                        onClick={closeAll}
                      >
                        Register Free Today
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            )}
          </li>

          {/* Resources Megamenu */}
          <li
            className="awm-mega-item"
            onMouseEnter={() => openMegaOnHover('resources')}
          >
            <button
              type="button"
              className={`awm-nav-btn ${isResourcesActive ? 'active' : ''}`}
              aria-haspopup="true"
              aria-expanded={activeMega === 'resources'}
              onClick={() => toggleMega('resources')}
            >
              Resources
              <ChevronDown
                size={15}
                style={{
                  transform: activeMega === 'resources' ? 'rotate(180deg)' : 'none',
                  transition: 'transform 0.2s ease',
                }}
              />
            </button>

            {activeMega === 'resources' && (
              <div className="awm-mega-panel" role="region" aria-label="Resources menu">
                <div className="container awm-mega-grid">
                  <div>
                    <h4 className="awm-mega-heading">KindredVow Journal</h4>
                    <ul className="awm-mega-list">
                      <li>
                        <Link to="/blog" className="awm-mega-link" onClick={closeAll}>
                          <BookOpen
                            size={18}
                            color="#7a1e3a"
                            style={{ flexShrink: 0, marginTop: 2 }}
                          />
                          <span>
                            <span className="awm-mega-link-title">All Articles</span>
                            <span className="awm-mega-link-desc">
                              Insights on mature relationships and trust online.
                            </span>
                          </span>
                        </Link>
                      </li>
                      {BLOG_POSTS.slice(0, 2).map((post) => (
                        <li key={post.id}>
                          <Link
                            to={`/blog/${post.id}`}
                            className="awm-mega-link"
                            onClick={closeAll}
                          >
                            <span>
                              <span className="awm-mega-link-title">{post.title}</span>
                              <span className="awm-mega-link-desc">{post.readTime}</span>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="awm-mega-heading">Help &amp; Support</h4>
                    <ul className="awm-mega-list">
                      <li>
                        <Link to="/faq" className="awm-mega-link" onClick={closeAll}>
                          <HelpCircle
                            size={18}
                            color="#7a1e3a"
                            style={{ flexShrink: 0, marginTop: 2 }}
                          />
                          <span>
                            <span className="awm-mega-link-title">{t('nav.faq')}</span>
                            <span className="awm-mega-link-desc">
                              Answers &amp; Early-Bird companionship registration.
                            </span>
                          </span>
                        </Link>
                      </li>
                      <li>
                        <Link to="/safety" className="awm-mega-link" onClick={closeAll}>
                          <ShieldCheck
                            size={18}
                            color="#7a1e3a"
                            style={{ flexShrink: 0, marginTop: 2 }}
                          />
                          <span>
                            <span className="awm-mega-link-title">Safety &amp; Trust Center</span>
                            <span className="awm-mega-link-desc">
                              Verification, privacy controls, and safe meetup tips.
                            </span>
                          </span>
                        </Link>
                      </li>
                      <li>
                        <Link to="/contact" className="awm-mega-link" onClick={closeAll}>
                          <Mail size={18} color="#7a1e3a" style={{ flexShrink: 0, marginTop: 2 }} />
                          <span>
                            <span className="awm-mega-link-title">{t('nav.contact')}</span>
                            <span className="awm-mega-link-desc">
                              Reach our member advisory and support team.
                            </span>
                          </span>
                        </Link>
                      </li>
                      <li>
                        <Link to="/admin" className="awm-mega-link" onClick={closeAll}>
                          <ShieldCheck
                            size={18}
                            color="#7a1e3a"
                            style={{ flexShrink: 0, marginTop: 2 }}
                          />
                          <span>
                            <span className="awm-mega-link-title">Admin Console</span>
                            <span className="awm-mega-link-desc">
                              KYC verification queue &amp; safety reports.
                            </span>
                          </span>
                        </Link>
                      </li>
                    </ul>
                  </div>

                  <div className="awm-mega-spotlight">
                    <h4>Mandatory Verification</h4>
                    <p>
                      Learn how our identity and background screening keeps the KindredVow community
                      authentic and respectful.
                    </p>
                    <Link
                      to="/faq"
                      className="btn-awm btn-awm-primary"
                      style={{ padding: '9px 18px', fontSize: 13 }}
                      onClick={closeAll}
                    >
                      Read How It Works
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </li>

          <li>
            <NavLink to="/packages" onClick={closeAll}>
              {t('nav.packages')}
            </NavLink>
          </li>
          <li>
            <NavLink to="/dashboard" onClick={closeAll}>
              Portal
            </NavLink>
          </li>

          {user ? (
            <>
              <li>
                <span
                  style={{
                    padding: '6px 10px',
                    fontSize: 13,
                    fontWeight: 700,
                    background: 'rgba(255,255,255,0.2)',
                    borderRadius: 4,
                    display: 'inline-block',
                  }}
                >
                  Hi, {user.firstName}
                </span>
              </li>
              <li>
                <button
                  type="button"
                  className="awm-nav-btn"
                  onClick={() => {
                    logoutUser();
                    closeAll();
                  }}
                >
                  <LogOut size={15} />
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link
                  to="/login"
                  className="awm-nav-btn awm-nav-cta-outline"
                  onClick={closeAll}
                >
                  <KeyRound size={15} />
                  {t('nav.login')}
                </Link>
              </li>
              <li>
                <Link
                  to="/signup"
                  className="awm-nav-btn awm-nav-cta-gold"
                  onClick={closeAll}
                >
                  <UserPlus size={15} />
                  {t('nav.signup')}
                </Link>
              </li>
            </>
          )}

          <li className="awm-lang-wrap">
            <button
              type="button"
              className="awm-nav-btn"
              aria-label="Notifications"
              aria-expanded={notifOpen}
              onClick={() => {
                setActiveMega(null);
                setLangOpen(false);
                setNotifOpen((prev) => !prev);
              }}
              style={{ position: 'relative' }}
            >
              <Bell size={16} />
              {unreadCount > 0 && (
                <span
                  style={{
                    position: 'absolute',
                    top: 2,
                    right: 4,
                    background: '#c59b5f',
                    color: '#160c10',
                    fontSize: 10,
                    fontWeight: 700,
                    borderRadius: 999,
                    minWidth: 16,
                    height: 16,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '0 4px',
                  }}
                >
                  {unreadCount}
                </span>
              )}
            </button>
            {notifOpen && (
              <div
                className="awm-lang-menu"
                style={{ minWidth: 290, padding: 12 }}
                role="region"
                aria-label="Notifications panel"
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 8,
                    paddingBottom: 6,
                    borderBottom: '1px solid #e7ddd6',
                  }}
                >
                  <strong style={{ fontSize: 13, color: '#7a1e3a' }}>Notifications</strong>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={markAllNotificationsRead}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#7a1e3a',
                        fontSize: 11,
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      Mark all read
                    </button>
                  )}
                </div>
                <div style={{ display: 'grid', gap: 6, maxHeight: 240, overflowY: 'auto' }}>
                  {notifications.map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => {
                        setNotifOpen(false);
                        if (n.route) navigate(n.route);
                      }}
                      style={{
                        border: 'none',
                        borderRadius: 6,
                        padding: '8px 10px',
                        textAlign: 'left',
                        cursor: 'pointer',
                        background: n.read ? '#fff' : '#f7f0ec',
                      }}
                    >
                      <div style={{ fontSize: 12, fontWeight: 700, color: '#1f171a' }}>
                        {n.title}
                      </div>
                      <div style={{ fontSize: 11.5, color: '#5e5256', marginTop: 2 }}>
                        {n.detail}
                      </div>
                      <div style={{ fontSize: 10, color: '#888', marginTop: 3 }}>{n.time}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </li>

          <li className="awm-lang-wrap">
            <button
              type="button"
              className="awm-nav-btn"
              onClick={() => {
                setActiveMega(null);
                setNotifOpen(false);
                setLangOpen((prev) => !prev);
              }}
              aria-expanded={langOpen}
            >
              <Globe size={15} />
              {language === 'en' ? 'EN' : 'HI'}
            </button>
            {langOpen && (
              <div className="awm-lang-menu">
                <button
                  type="button"
                  className={`awm-lang-option ${language === 'en' ? 'selected' : ''}`}
                  onClick={() => {
                    setLanguage('en');
                    setLangOpen(false);
                  }}
                >
                  <span>English</span>
                  <span>IN</span>
                </button>
                <button
                  type="button"
                  className={`awm-lang-option ${language === 'hi' ? 'selected' : ''}`}
                  onClick={() => {
                    setLanguage('hi');
                    setLangOpen(false);
                  }}
                >
                  <span>हिन्दी</span>
                  <span>IN</span>
                </button>
              </div>
            )}
          </li>
        </ul>
      </div>
    </nav>
    </header>
  );
};
