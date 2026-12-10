import React, { useState } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { apiSaveSubmission } from '../services/api';

export const ContactPage: React.FC = () => {
  const { showToast } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!message.trim()) {
      setError('Please enter your message.');
      return;
    }
    setError('');
    await apiSaveSubmission('contact', {
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
    });
    showToast('Your message has been sent. We will reply within 24 hours.', 'success');
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <>
      <section className="awm-page-hero awm-page-hero--faq" style={{ minHeight: 240 }}>
        <div className="container">
          <h1>Contact Us</h1>
          <p>Questions about verification, memberships, or partnerships? Reach out to our team.</p>
        </div>
      </section>

      <section className="pd-50">
        <div className="container grid-2" style={{ alignItems: 'start' }}>
          <div>
            <h2 className="c-darkpink" style={{ marginBottom: 14 }}>
              Get in Touch
            </h2>
            <p style={{ color: '#555', marginBottom: 24 }}>
              Our member support and matchmaking advisory team is available Monday through Saturday,
              10:00 AM – 7:00 PM IST.
            </p>
            <div style={{ display: 'grid', gap: 18 }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <Mail size={20} color="#7a1e3a" />
                <span>support@KindredVow.com</span>
              </div>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <Phone size={20} color="#7a1e3a" />
                <span>+91 98100 00000</span>
              </div>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <MapPin size={20} color="#7a1e3a" />
                <span>New Delhi &amp; Bengaluru, India</span>
              </div>
            </div>
          </div>

          <div className="awm-form-panel">
            <h3 style={{ marginBottom: 16 }}>Send a Message</h3>
            <form onSubmit={handleSubmit} noValidate>
              <div className="awm-form-group">
                <input
                  type="text"
                  className="awm-input"
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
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
              <div className="awm-form-group">
                <input
                  type="text"
                  className="awm-input"
                  placeholder="Subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>
              <div className="awm-form-group">
                <textarea
                  rows={4}
                  className="awm-textarea"
                  placeholder="How can we help you?"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>
              {error && <p className="awm-error">{error}</p>}
              <button
                type="submit"
                className="btn-awm"
                style={{ width: '100%', background: '#fff', color: '#7a1e3a' }}
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};
