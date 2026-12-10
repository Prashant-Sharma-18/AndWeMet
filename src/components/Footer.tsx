import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Youtube, Instagram } from 'lucide-react';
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
      <div className="awm-footer-top">
        <div className="container awm-footer-grid">
          <div className="awm-footer-col">
            <h3>KindredVow</h3>
            <p>
              A data science enabled matchmaking platform helping verified individuals aged 30–55
              find meaningful companionship with dignity and trust.
            </p>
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
                <Link to="/packages">Membership Packages</Link>
              </li>
              <li>
                <Link to="/contact">Contact Us</Link>
              </li>
            </ul>
          </div>

          <div className="awm-footer-col">
            <h3>Latest Articles</h3>
            <ul className="awm-footer-links">
              {BLOG_POSTS.map((post) => (
                <li key={post.id}>
                  <Link to={`/blog?article=${post.id}`}>{post.title}</Link>
                </li>
              ))}
              <li>
                <Link to="/coming-soon">App Preview (Coming Soon)</Link>
              </li>
            </ul>
          </div>

          <div className="awm-footer-col">
            <h3>Newsletter</h3>
            <p>Subscribe to our newsletter to get matchmaking insights and launch updates.</p>
            <form className="subscribe-form" onSubmit={handleSubscribe} noValidate>
              <input
                type="email"
                placeholder="Enter your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Newsletter email"
              />
              <button type="submit">&gt;</button>
            </form>
          </div>
        </div>
      </div>

      <div className="awm-footer-bottom">
        <div className="awm-copyright">
          &copy; {new Date().getFullYear()} KindredVow. All Rights Reserved.
        </div>
        <div className="awm-social">
          <a
            href="https://www.facebook.com/KindredVow/"
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
          >
            <Facebook size={16} />
          </a>
          <a href="#twitter" onClick={(e) => e.preventDefault()} aria-label="Twitter">
            <Twitter size={16} />
          </a>
          <a href="#youtube" onClick={(e) => e.preventDefault()} aria-label="YouTube">
            <Youtube size={16} />
          </a>
          <a href="#instagram" onClick={(e) => e.preventDefault()} aria-label="Instagram">
            <Instagram size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
};
