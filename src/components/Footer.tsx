import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import { BLOG_POSTS } from '../data/content';
import { useApp } from '../context/AppContext';
import { apiSaveSubmission } from '../services/api';

export const Footer: React.FC = () => {
  const { showToast } = useApp();
  const [email, setEmail] = useState('');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    await apiSaveSubmission('newsletter', { email: trimmed });
    showToast(`Subscribed ${trimmed} to KindredVow updates!`, 'success');
    setEmail('');
  };

  return (
    <footer>
      {/* Pre-Footer Invitation Banner */}
      <div className="awm-prefooter">
        <div className="container awm-prefooter-inner">
          <div>
            <h2>Ready to Turn &ldquo;Me&rdquo; into &ldquo;We&rdquo;?</h2>
            <p>
              Join 6,400+ verified professionals aged 30–55 experiencing thoughtful, privacy-first
              matchmaking.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link
              to="/signup"
              className="btn-awm awm-nav-cta-gold"
              style={{ padding: '13px 26px', fontSize: 14 }}
            >
              Create Verified Profile <ArrowRight size={16} />
            </Link>
            <Link to="/survey" className="btn-awm btn-awm-outline">
              Take Our Survey
            </Link>
          </div>
        </div>
      </div>

      {/* Main Editorial Footer */}
      <div className="awm-footer-top">
        <div className="container awm-footer-grid">
          <div className="awm-footer-col">
            <div className="awm-footer-brand">
              <img src="/img/kindredvow-logo.png" alt="KindredVow" style={{ objectFit: 'cover' }} />
              <span>KindredVow</span>
            </div>
            <p>
              A data science enabled matchmaking platform helping verified adults aged 30–55 find
              meaningful companionship with dignity, safety, and respect.
            </p>
            <div className="awm-footer-badges">
              <span className="awm-footer-badge">100% ID Verified</span>
              <span className="awm-footer-badge">Private &amp; Confidential</span>
              <span className="awm-footer-badge">Ages 30–55</span>
            </div>
          </div>

          <div className="awm-footer-col">
            <h3>Explore</h3>
            <ul className="awm-footer-links">
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="/survey">Take Our Survey</Link>
              </li>
              <li>
                <Link to="/faq">FAQ &amp; Early Bird</Link>
              </li>
              <li>
                <Link to="/influencer">Be an Influencer</Link>
              </li>
              <li>
                <Link to="/influencer-portal">Influencer Portal</Link>
              </li>
              <li>
                <Link to="/packages">Membership Packages</Link>
              </li>
              <li>
                <Link to="/contact">Contact Us</Link>
              </li>
            </ul>
          </div>

          <div className="awm-footer-col">
            <h3>Journal</h3>
            <ul className="awm-footer-links">
              {BLOG_POSTS.slice(0, 4).map((post) => (
                <li key={post.id}>
                  <Link to={`/blog/${post.id}`}>{post.title}</Link>
                </li>
              ))}
              <li>
                <Link to="/blog" style={{ color: '#e7d5b8', fontWeight: 600 }}>
                  Explore the Journal &rarr;
                </Link>
              </li>
            </ul>
          </div>

          <div className="awm-footer-col">
            <div className="awm-newsletter-card">
              <h3>Private Dispatch</h3>
              <p style={{ marginBottom: 12 }}>
                Receive monthly relationship essays and curated community updates.
              </p>
              <form className="subscribe-form" onSubmit={handleSubscribe} noValidate>
                <input
                  type="email"
                  placeholder="Enter your Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-label="Newsletter email"
                />
                <button type="submit">Join</button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Social Bar */}
      <div className="awm-footer-bottom-bar">
        <div className="container awm-footer-bottom-inner">
          <div>
            &copy; {new Date().getFullYear()} KindredVow. All Rights Reserved.
          </div>
          <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap' }}>
            <Link to="/terms">Terms &amp; Conditions</Link>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/safety">Safety Center</Link>
            <Link to="/cookies">Cookies</Link>
            <Link to="/contact">Support</Link>
          </div>
          <div className="awm-social">
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <Facebook size={15} />
            </a>
            <a href="#twitter" onClick={(e) => e.preventDefault()} aria-label="Twitter">
              <Twitter size={15} />
            </a>
            <a href="#youtube" onClick={(e) => e.preventDefault()} aria-label="YouTube">
              <Youtube size={15} />
            </a>
            <a href="#instagram" onClick={(e) => e.preventDefault()} aria-label="Instagram">
              <Instagram size={15} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
