import React, { useEffect, useRef, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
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
  const { user, logoutUser, openAuthModal, language, setLanguage, t } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [activeMega, setActiveMega] = useState<MegaKey>(null);
  const navRef = useRef<HTMLElement>(null);
  const lastHoverOpenRef = useRef<number>(0);

  const closeAll = () => {
    setMenuOpen(false);
    setLangOpen(false);
    setActiveMega(null);
  };

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveMega(null);
        setLangOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveMega(null);
        setLangOpen(false);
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
    <nav
      ref={navRef}
      className="awm-navbar"
      onMouseLeave={() => {
        if (window.innerWidth > 992) setActiveMega(null);
      }}
    >
      <div className="container awm-navbar-inner">
        <Link to="/" className="awm-brand" onClick={closeAll}>
          <img src="/img/kindredvow-mark.svg" alt="KindredVow logo" />
          <span>KindredVow</span>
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
              className="awm-nav-btn"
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
                    <button
                      type="button"
                      className="btn-awm btn-awm-darkpink"
                      style={{ padding: '9px 18px', fontSize: 13 }}
                      onClick={() => {
                        closeAll();
                        openAuthModal('signup');
                      }}
                    >
                      Register Free Today
                    </button>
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
              className="awm-nav-btn"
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
                            to={`/blog?article=${post.id}`}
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
                <button
                  type="button"
                  className="awm-nav-btn"
                  onClick={() => {
                    openAuthModal('login');
                    closeAll();
                  }}
                >
                  <KeyRound size={15} />
                  {t('nav.login')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="awm-nav-btn"
                  onClick={() => {
                    openAuthModal('signup');
                    closeAll();
                  }}
                >
                  <UserPlus size={15} />
                  {t('nav.signup')}
                </button>
              </li>
            </>
          )}

          <li className="awm-lang-wrap">
            <button
              type="button"
              className="awm-nav-btn"
              onClick={() => {
                setActiveMega(null);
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
  );
};
