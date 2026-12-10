import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import {
  BLOG_POSTS,
  RECENT_PROFILES,
  SOULMATE_FEATURES,
  STATS,
  TESTIMONIALS,
} from '../data/content';
import { CURATED_MATCHES } from '../data/matches';
import { useApp } from '../context/AppContext';
import { VideoModal } from '../components/VideoModal';

export const HomePage: React.FC = () => {
  const { user, t } = useApp();
  const navigate = useNavigate();
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [videoOpen, setVideoOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const currentTestimonial = TESTIMONIALS[testimonialIndex];
  const heroSpotlight = CURATED_MATCHES[0];

  return (
    <>
      {/* Full-Screen First-View Hero */}
      <section className="awm-hero">
        <div className="container kv-hero-grid">
          <div>
            <span className="kv-hero-badge">
              <ShieldCheck size={14} /> Verified Matchmaking &bull; Ages 30–55
            </span>
            <h1>{t('hero.title')}</h1>
            <p>{t('hero.subtitle')}</p>
            <div className="awm-hero-actions">
              {user ? (
                <Link to="/dashboard" className="btn-awm awm-nav-cta-gold" style={{ padding: '13px 28px' }}>
                  Open Member Portal <ArrowRight size={16} />
                </Link>
              ) : (
                <Link to="/signup" className="btn-awm awm-nav-cta-gold" style={{ padding: '13px 28px' }}>
                  {t('hero.cta')} <ArrowRight size={16} />
                </Link>
              )}
              <Link to="/survey" className="btn-awm btn-awm-outline" style={{ padding: '13px 26px' }}>
                {t('hero.survey')}
              </Link>
            </div>

            <div className="kv-hero-metrics">
              <div className="kv-hero-metric">
                <strong>6,400+</strong>
                <span>Verified Members</span>
              </div>
              <div className="kv-hero-metric">
                <strong>100%</strong>
                <span>ID &amp; Background Screened</span>
              </div>
              <div className="kv-hero-metric">
                <strong>54+</strong>
                <span>Curated Profiles Live</span>
              </div>
            </div>
          </div>

          {/* Curated Match Spotlight Card (Desktop) */}
          <div className="kv-hero-preview">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 14,
              }}
            >
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: '#e7d5b8',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                }}
              >
                <Sparkles size={13} /> Today&apos;s Curated Match
              </span>
              <span
                style={{
                  background: '#c59b5f',
                  color: '#160c10',
                  fontSize: 11.5,
                  fontWeight: 800,
                  padding: '3px 10px',
                  borderRadius: 999,
                }}
              >
                {heroSpotlight.compatibility}% Match
              </span>
            </div>

            <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginBottom: 14 }}>
              <img
                src={heroSpotlight.image}
                alt={heroSpotlight.name}
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '2px solid #c59b5f',
                }}
              />
              <div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700 }}>
                  {heroSpotlight.name}, {heroSpotlight.age}
                </div>
                <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.78)' }}>
                  {heroSpotlight.profession} &bull; {heroSpotlight.city}
                </div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                    fontSize: 11,
                    color: '#a3e6c2',
                    marginTop: 4,
                  }}
                >
                  <CheckCircle2 size={12} /> Mandatory KYC Verified
                </div>
              </div>
            </div>

            <p style={{ fontSize: 13.5, color: 'rgba(255,255,255,0.84)', marginBottom: 14 }}>
              &ldquo;{heroSpotlight.bio}&rdquo;
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
              {heroSpotlight.interests.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontSize: 11,
                    padding: '3px 9px',
                    borderRadius: 999,
                    background: 'rgba(255,255,255,0.08)',
                    border: '1px solid rgba(231,213,184,0.22)',
                    color: '#e7d5b8',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            <Link
              to="/dashboard"
              className="btn-awm btn-awm-outline"
              style={{ width: '100%', padding: '10px 16px', fontSize: 13 }}
            >
              Browse Curated Matches <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        <a href="#welcome" className="kv-hero-scroll">
          <span>Scroll to Explore</span>
          <ChevronDown size={15} />
        </a>
      </section>

      {/* Welcome & Stats */}
      <section id="welcome" className="pd-50">
        <div className="container center">
          <h2 className="c-pink" style={{ fontSize: 36 }}>
            Welcome to KindredVow
          </h2>
          <div className="heart-divider">
            <img src="/img/heart-line.png" alt="" />
          </div>
          <p className="section-subtitle">
            KindredVow is a data science enabled matchmaking platform built exclusively for single,
            divorced, separated, and widowed adults aged 30–55.
          </p>
          <div className="grid-4">
            {STATS.map((stat) => (
              <div key={stat.id} className="stat-card">
                <img src={stat.image} alt={stat.label} />
                <h3>{stat.count}</h3>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Our App */}
      <section className="pd-50 bg-eb">
        <div className="container grid-2 app-showcase">
          <div>
            <span
              style={{
                display: 'inline-block',
                color: '#7a1e3a',
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: 8,
              }}
            >
              Mobile-First Experience
            </span>
            <h2 className="c-pink">
              <strong>Download</strong> Our App <strong>&ldquo;KindredVow&rdquo;</strong>
            </h2>
            <p style={{ fontSize: 16.5, color: '#5e5256' }}>
              Connect thoughtfully on the go. Review verified introductions, manage privacy
              preferences, and take your time turning &ldquo;me&rdquo; into &ldquo;we&rdquo;.
            </p>
            <ul
              style={{
                listStyle: 'none',
                padding: 0,
                margin: '18px 0 0',
                display: 'grid',
                gap: 8,
                fontSize: 14.5,
                color: '#333',
              }}
            >
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <CheckCircle2 size={16} color="#7a1e3a" /> Curated daily introductions — zero swipe fatigue
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <CheckCircle2 size={16} color="#7a1e3a" /> In-app Video Intro Calls &amp; Voice Prompts
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <CheckCircle2 size={16} color="#7a1e3a" /> Photo Blur &amp; Trusted Contact Safety Check-In
              </li>
            </ul>
            <div className="app-badges">
              <Link to="/coming-soon" className="btn-awm btn-awm-primary">
                iOS &amp; Android Coming Soon
              </Link>
              <Link
                to="/faq"
                className="btn-awm"
                style={{ borderColor: '#7a1e3a', color: '#7a1e3a' }}
              >
                Join Early Bird List
              </Link>
            </div>
          </div>
          <div className="center">
            <img
              src="/img/app-image.png"
              alt="KindredVow mobile application"
              style={{ filter: 'drop-shadow(0 20px 40px rgba(33, 20, 25, 0.16))' }}
            />
          </div>
        </div>
      </section>

      {/* Find Your Soul Mate */}
      <section className="pd-50">
        <div className="container center">
          <h2 className="c-pink" style={{ fontSize: 36 }}>
            Find Your Soul Mate
          </h2>
          <div className="heart-divider">
            <img src="/img/heart-line.png" alt="" />
          </div>
          <p className="section-subtitle">
            Thoughtfully designed around trust, maturity, and compatibility so you make the best
            use of your time.
          </p>
          <div className="grid-3">
            {SOULMATE_FEATURES.map((feat, idx) => (
              <div key={feat.id} className="feature-card" style={{ position: 'relative' }}>
                <span
                  style={{
                    position: 'absolute',
                    top: 16,
                    right: 18,
                    fontFamily: "'Playfair Display', serif",
                    fontSize: 18,
                    fontWeight: 700,
                    color: '#c59b5f',
                  }}
                >
                  0{idx + 1}
                </span>
                <img src={feat.image} alt={feat.title} />
                <h3>{feat.title}</h3>
                <p>{feat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Banner */}
      <section className="video-box">
        <div className="container">
          <button
            type="button"
            className="play-btn"
            onClick={() => setVideoOpen(true)}
            aria-label="Play introduction video"
          >
            <img src="/img/play.png" alt="Play video" />
          </button>
          <h3>
            Discover how KindredVow combines data science and mandatory verification to bring real
            people together.
          </h3>
        </div>
      </section>

      {/* Testimonials */}
      <section className="pd-50">
        <div className="container center">
          <h2 className="c-pink" style={{ fontSize: 36 }}>
            Testimonials
          </h2>
          <div className="heart-divider">
            <img src="/img/heart-line.png" alt="" />
          </div>
          <p className="section-subtitle">
            Real stories from members who chose authenticity and respect over endless swiping.
          </p>

          <div className="testimonial-card">
            <img
              src={currentTestimonial.image}
              alt={currentTestimonial.name}
              className="testimonial-avatar"
              style={{ objectFit: 'cover', border: '3px solid #c59b5f' }}
            />
            <div style={{ display: 'flex', justifyContent: 'center', gap: 4, marginBottom: 10 }}>
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} size={15} fill="#c59b5f" color="#c59b5f" />
              ))}
            </div>
            <Quote size={24} color="#7a1e3a" style={{ opacity: 0.35, marginBottom: 8 }} />
            <p className="testimonial-quote">&ldquo;{currentTestimonial.quote}&rdquo;</p>
            <div className="testimonial-author">
              {currentTestimonial.name} &bull; {currentTestimonial.city}
            </div>
          </div>

          <div className="carousel-controls">
            <button
              type="button"
              className="carousel-arrow"
              aria-label="Previous testimonial"
              onClick={() =>
                setTestimonialIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
              }
            >
              <ChevronLeft size={18} />
            </button>
            {TESTIMONIALS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`carousel-dot ${idx === testimonialIndex ? 'active' : ''}`}
                aria-label={`Show testimonial ${idx + 1}`}
                onClick={() => setTestimonialIndex(idx)}
              />
            ))}
            <button
              type="button"
              className="carousel-arrow"
              aria-label="Next testimonial"
              onClick={() => setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length)}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* Recently Registered */}
      <section className="pd-50 bg-3d">
        <div className="container center">
          <h2 className="c-white" style={{ fontSize: 36 }}>
            Recently Registered
          </h2>
          <div className="heart-divider">
            <img src="/img/heart-line-white.png" alt="" />
          </div>
          <div className="grid-4" style={{ marginTop: 28 }}>
            {RECENT_PROFILES.map((profile) => (
              <div
                key={profile.id}
                className="profile-card"
                role="button"
                tabIndex={0}
                style={{ cursor: 'pointer' }}
                onClick={() => navigate('/dashboard')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') navigate('/dashboard');
                }}
              >
                <img src={profile.image} alt={profile.name} />
                <h3>
                  {profile.name}, {profile.age}
                </h3>
                <p>{profile.profession}</p>
                <p style={{ color: '#c59b5f', marginTop: 4 }}>{profile.city}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 34 }}>
            <Link to="/dashboard" className="btn-awm btn-awm-outline">
              Explore Verified Profiles <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Journal Strip Header + 4 Editorial Tiles */}
      <section style={{ paddingTop: 56 }}>
        <div className="container center" style={{ marginBottom: 28 }}>
          <h2 className="c-pink" style={{ fontSize: 34 }}>
            From the KindredVow Journal
          </h2>
          <p className="section-subtitle" style={{ marginBottom: 18 }}>
            Thoughtful essays on mature relationships, trust, and navigating a meaningful second
            chapter.
          </p>
          <Link to="/blog" className="btn-awm" style={{ borderColor: '#e7ddd6', color: '#7a1e3a' }}>
            Explore All Essays <ArrowRight size={15} />
          </Link>
        </div>

        <div className="blog-strip">
          {BLOG_POSTS.slice(0, 4).map((post) => (
            <article
              key={post.id}
              className="blog-tile"
              onClick={() => navigate(`/blog/${post.id}`)}
            >
              <img src={post.image} alt={post.title} />
              <div className="blog-tile-overlay">
                <span className="blog-tile-tag">{post.category}</span>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <VideoModal isOpen={videoOpen} onClose={() => setVideoOpen(false)} />
    </>
  );
};
