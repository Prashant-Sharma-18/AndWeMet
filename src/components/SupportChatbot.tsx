import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, Send, Sparkles, X } from 'lucide-react';

interface BotMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  link?: { label: string; to: string };
}

const QUICK_TOPICS = [
  'How does verification work?',
  'Membership pricing',
  'Age 30–55 eligibility',
  'Safety & privacy',
  'Influencer program',
  'Talk to support',
];

function getBotReply(query: string): { text: string; link?: { label: string; to: string } } {
  const q = query.toLowerCase();
  if (q.includes('verif') || q.includes('kyc') || q.includes('id') || q.includes('fake')) {
    return {
      text: 'Every KindredVow member completes mandatory government ID verification before entering curated match feeds. You can submit your ID in the Member Portal.',
      link: { label: 'Open Safety Center', to: '/safety' },
    };
  }
  if (
    q.includes('price') ||
    q.includes('pricing') ||
    q.includes('membership') ||
    q.includes('plan') ||
    q.includes('package') ||
    q.includes('cost') ||
    q.includes('paid')
  ) {
    return {
      text: 'We offer Explorer (Free), Silver Connect (₹1,199/mo billed annually), Gold Concierge (₹2,399/mo), and Platinum Bespoke (₹4,799/mo).',
      link: { label: 'View Membership Packages', to: '/packages' },
    };
  }
  if (q.includes('age') || q.includes('eligib') || q.includes('30') || q.includes('55') || q.includes('who')) {
    return {
      text: 'KindredVow is built exclusively for unmarried, divorced, separated, or widowed adults aged 30–55.',
      link: { label: 'Read FAQ', to: '/faq' },
    };
  }
  if (q.includes('safe') || q.includes('privacy') || q.includes('blur') || q.includes('terms')) {
    return {
      text: 'You control your visibility with Photo Blur until mutual interest, Confidential Off-Directory Mode, and Trusted Contact Safety Check-Ins.',
      link: { label: 'Read Privacy Policy', to: '/privacy' },
    };
  }
  if (q.includes('influenc') || q.includes('refer') || q.includes('earn')) {
    return {
      text: 'Our Influencer Program rewards you ₹500 for every verified friend or family member aged 30–55 you refer.',
      link: { label: 'Visit Influencer Portal', to: '/influencer-portal' },
    };
  }
  if (q.includes('support') || q.includes('human') || q.includes('contact') || q.includes('email')) {
    return {
      text: 'Our member advisory team replies within 24 hours at support@kindredvow.com or via our Contact form.',
      link: { label: 'Go to Contact Us', to: '/contact' },
    };
  }
  return {
    text: 'Thanks for asking! I can help with KYC verification, Membership Packages, Age 30–55 eligibility, Safety & Privacy, or connecting with our support team.',
    link: { label: 'Browse FAQ', to: '/faq' },
  };
}

export const SupportChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<BotMessage[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: 'Welcome to KindredVow Concierge. How can I assist you today?',
    },
  ]);

  const sendQuery = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = getBotReply(trimmed);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: trimmed },
      { id: `b-${Date.now() + 1}`, sender: 'bot', text: reply.text, link: reply.link },
    ]);
    setInput('');
  };

  return (
    <div className="kv-chatbot-wrap">
      {isOpen && (
        <div className="kv-chatbot-panel" role="dialog" aria-label="KindredVow Support Chatbot">
          <div className="kv-chatbot-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Sparkles size={16} color="#e7d5b8" />
              <div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>KindredVow Concierge</div>
                <div style={{ fontSize: 11, color: '#e7d5b8' }}>Instant Support &amp; Guidance</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close support chat"
              style={{
                background: 'rgba(255,255,255,0.12)',
                border: 'none',
                color: '#fff',
                width: 28,
                height: 28,
                borderRadius: '50%',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={15} />
            </button>
          </div>

          <div className="kv-chatbot-body">
            {messages.map((m) => (
              <div
                key={m.id}
                style={{
                  alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start',
                  background: m.sender === 'user' ? '#7a1e3a' : '#f7f0ec',
                  color: m.sender === 'user' ? '#fff' : '#1f171a',
                  padding: '9px 12px',
                  borderRadius: 10,
                  maxWidth: '86%',
                  fontSize: 13,
                  lineHeight: 1.45,
                }}
              >
                <div>{m.text}</div>
                {m.link && (
                  <Link
                    to={m.link.to}
                    onClick={() => setIsOpen(false)}
                    style={{
                      display: 'inline-block',
                      marginTop: 6,
                      fontSize: 12,
                      fontWeight: 700,
                      color: '#7a1e3a',
                      textDecoration: 'underline',
                    }}
                  >
                    {m.link.label} &rarr;
                  </Link>
                )}
              </div>
            ))}
          </div>

          <div className="kv-chatbot-chips">
            {QUICK_TOPICS.map((topic) => (
              <button
                key={topic}
                type="button"
                className="kv-chatbot-chip"
                onClick={() => sendQuery(topic)}
              >
                {topic}
              </button>
            ))}
          </div>

          <form
            className="kv-chatbot-form"
            onSubmit={(e) => {
              e.preventDefault();
              sendQuery(input);
            }}
          >
            <input
              type="text"
              className="awm-input"
              placeholder="Ask about KYC, plans, safety..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              style={{ fontSize: 13, padding: '8px 10px' }}
            />
            <button
              type="submit"
              className="btn-awm btn-awm-primary"
              aria-label="Send support message"
              style={{ padding: '8px 12px' }}
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        className="kv-chatbot-fab"
        aria-label={isOpen ? 'Close support chatbot' : 'Open support chatbot'}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        {isOpen ? <X size={20} /> : <MessageSquare size={20} />}
        <span>{isOpen ? 'Close' : 'Help'}</span>
      </button>
    </div>
  );
};
