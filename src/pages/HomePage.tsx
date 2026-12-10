import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import {
  BLOG_POSTS,
  RECENT_PROFILES,
  SOULMATE_FEATURES,
  STATS,
  TESTIMONIALS,
} from '../data/content';
import { useApp } from '../context/AppContext';
import { VideoModal } from '../components/VideoModal';

export const HomePage: React.FC = () => {
  const { openAuthModal, t } = useApp();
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

  return (
    <>
      {/* Hero */}
      <section className="awm-hero">
        <div className="container">
          <div className="awm-hero-content">
            <h1>{t('hero.title')}</h1>
            <p>{t('hero.subtitle')}</p>
            <div className="awm-hero-actions">
              <button
                type="button"
                className="btn-awm btn-awm-primary"
                onClick={() => openAuthModal('signup')}
              >
                {t('hero.cta')}
              </button>
              <Link to="/survey" className="btn-awm btn-awm-outline">
                {t('hero.survey')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome & Stats */}
      <section className="pd-50">
        <div className="container center">
          <h2 className="c-pink" style={{ fontSize: 34 }}>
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
            <h2 className="c-pink">
              <strong>Download</strong> Our App <strong>&ldquo;KindredVow&rdquo;</strong>
            </h2>
            <p style={{ fontSize: 17, color: '#555' }}>
              Connect thoughtfully on the go. Review verified introductions, manage privacy
              preferences, and take your time turning &ldquo;me&rdquo; into &ldquo;we&rdquo;.
            </p>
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
            <img src="/img/app-image.png" alt="KindredVow mobile application" />
          </div>
        </div>
      </section>

      {/* Find Your Soul Mate */}
      <section className="pd-50">
        <div className="container center">
          <h2 className="c-pink" style={{ fontSize: 34 }}>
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
            {SOULMATE_FEATURES.map((feat) => (
              <div key={feat.id} className="feature-card">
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
          <h2 className="c-pink" style={{ fontSize: 34 }}>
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
            <Quote size={26} color="#7a1e3a" style={{ opacity: 0.4, marginBottom: 8 }} />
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
          <h2 className="c-white" style={{ fontSize: 34 }}>
            Recently Registered
          </h2>
          <div className="heart-divider">
            <img src="/img/heart-line-white.png" alt="" />
          </div>
          <div className="grid-4" style={{ marginTop: 28 }}>
            {RECENT_PROFILES.map((profile) => (
              <div key={profile.id} className="profile-card">
                <img src={profile.image} alt={profile.name} />
                <h3>
                  {profile.name}, {profile.age}
                </h3>
                <p>{profile.profession}</p>
                <p style={{ color: '#c59b5f', marginTop: 4 }}>{profile.city}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Strip */}
      <section className="blog-strip">
        {BLOG_POSTS.map((post) => (
          <article
            key={post.id}
            className="blog-tile"
            onClick={() => navigate(`/blog?article=${post.id}`)}
          >
            <img src={post.image} alt={post.title} />
            <div className="blog-tile-overlay">
              <span className="blog-tile-tag">{post.category}</span>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
            </div>
          </article>
        ))}
      </section>

      <VideoModal isOpen={videoOpen} onClose={() => setVideoOpen(false)} />
    </>
  );
};
