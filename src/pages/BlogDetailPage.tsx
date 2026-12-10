import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Calendar,
  Clock,
  Heart,
  MessageSquare,
  Share2,
  Type,
  User,
} from 'lucide-react';
import { BLOG_POSTS } from '../data/blogs';
import { useApp } from '../context/AppContext';

const SAVED_BLOGS_KEY = 'kv_saved_blogs';
const LIKED_BLOGS_KEY = 'kv_liked_blogs';
const COMMENTS_KEY = 'kv_blog_comments';
const POLLS_KEY = 'kv_blog_polls';

interface ReaderComment {
  id: string;
  author: string;
  text: string;
  createdAt: string;
}

export const BlogDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { showToast, user } = useApp();

  const postIndex = BLOG_POSTS.findIndex((p) => p.id === id);
  const post = postIndex >= 0 ? BLOG_POSTS[postIndex] : null;

  const [scrollProgress, setScrollProgress] = useState(0);
  const [fontSize, setFontSize] = useState<'sm' | 'md' | 'lg'>('md');

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(SAVED_BLOGS_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [likesMap, setLikesMap] = useState<Record<string, number>>(() => {
    try {
      const raw = localStorage.getItem(LIKED_BLOGS_KEY);
      return raw ? (JSON.parse(raw) as Record<string, number>) : {};
    } catch {
      return {};
    }
  });

  const [pollVotes, setPollVotes] = useState<Record<string, number>>(() => {
    try {
      const raw = localStorage.getItem(POLLS_KEY);
      return raw ? (JSON.parse(raw) as Record<string, number>) : {};
    } catch {
      return {};
    }
  });

  const [commentsMap, setCommentsMap] = useState<Record<string, ReaderComment[]>>(() => {
    try {
      const raw = localStorage.getItem(COMMENTS_KEY);
      return raw ? (JSON.parse(raw) as Record<string, ReaderComment[]>) : {};
    } catch {
      return {};
    }
  });

  const [commentAuthor, setCommentAuthor] = useState(user?.firstName || '');
  const [commentText, setCommentText] = useState('');

  useEffect(() => {
    setCommentText('');
    const handleScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      if (total <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.round((window.scrollY / total) * 100)));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [id]);

  if (!post) {
    return (
      <section className="pd-80">
        <div className="container center" style={{ maxWidth: 560 }}>
          <h1 className="c-darkpink">Essay Not Found</h1>
          <p style={{ color: '#5e5256', marginBottom: 24 }}>
            We could not locate that journal essay. Explore our full editorial collection instead.
          </p>
          <Link to="/blog" className="btn-awm btn-awm-primary">
            Back to Journal
          </Link>
        </div>
      </section>
    );
  }

  const isSaved = savedIds.includes(post.id);
  const likeCount = likesMap[post.id] ?? 24;
  const selectedPollIdx = pollVotes[post.id];
  const postComments = commentsMap[post.id] ?? [];

  const prevPost = postIndex > 0 ? BLOG_POSTS[postIndex - 1] : null;
  const nextPost = postIndex < BLOG_POSTS.length - 1 ? BLOG_POSTS[postIndex + 1] : null;
  const relatedPosts = BLOG_POSTS.filter(
    (p) => p.id !== post.id && p.category === post.category,
  ).slice(0, 2);

  const toggleSave = () => {
    const next = isSaved ? savedIds.filter((item) => item !== post.id) : [...savedIds, post.id];
    setSavedIds(next);
    try {
      localStorage.setItem(SAVED_BLOGS_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
    showToast(isSaved ? 'Removed from saved essays.' : 'Saved essay to read later.', 'info');
  };

  const handleLike = () => {
    const next = { ...likesMap, [post.id]: likeCount + 1 };
    setLikesMap(next);
    try {
      localStorage.setItem(LIKED_BLOGS_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
    showToast('Thanks for appreciating this essay!', 'success');
  };

  const handleVote = (optionIdx: number) => {
    const next = { ...pollVotes, [post.id]: optionIdx };
    setPollVotes(next);
    try {
      localStorage.setItem(POLLS_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
    showToast('Your perspective has been recorded!', 'success');
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) {
      showToast('Please write a thought before posting.', 'error');
      return;
    }
    const entry: ReaderComment = {
      id: `cmt-${Date.now()}`,
      author: commentAuthor.trim() || 'KindredVow Reader',
      text: commentText.trim(),
      createdAt: 'Just now',
    };
    const next = { ...commentsMap, [post.id]: [entry, ...postComments] };
    setCommentsMap(next);
    try {
      localStorage.setItem(COMMENTS_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
    setCommentText('');
    showToast('Your reflection has been added!', 'success');
  };

  const handleShare = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      showToast('Essay link copied to clipboard!', 'success');
    } catch {
      showToast('Copy the link from your browser address bar.', 'info');
    }
  };

  const bodySize = fontSize === 'sm' ? 15 : fontSize === 'lg' ? 19 : 17;

  return (
    <>
      {/* Reading Progress Bar */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          height: 4,
          width: `${scrollProgress}%`,
          background: 'linear-gradient(90deg, #7a1e3a, #c59b5f)',
          zIndex: 1300,
          transition: 'width 0.1s linear',
        }}
      />

      <article className="pd-50">
        <div className="container" style={{ maxWidth: 820 }}>
          {/* Top Breadcrumb & Font Size Controls */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 12,
              marginBottom: 24,
            }}
          >
            <Link
              to="/blog"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                color: '#7a1e3a',
                fontWeight: 700,
                fontSize: 14,
              }}
            >
              <ArrowLeft size={16} /> Back to KindredVow Journal
            </Link>

            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Type size={15} color="#5e5256" />
              {(['sm', 'md', 'lg'] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  aria-label={`Text size ${sz}`}
                  onClick={() => setFontSize(sz)}
                  style={{
                    border: '1px solid #e7ddd6',
                    borderRadius: 6,
                    padding: '4px 9px',
                    fontSize: 12,
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    background: fontSize === sz ? '#7a1e3a' : '#fff',
                    color: fontSize === sz ? '#fff' : '#5e5256',
                  }}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Editorial Header */}
          <span
            style={{
              display: 'inline-block',
              background: '#c59b5f',
              color: '#160c10',
              fontSize: 11,
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              padding: '4px 12px',
              borderRadius: 999,
              marginBottom: 14,
            }}
          >
            {post.category}
          </span>

          <h1 style={{ fontSize: 'clamp(28px, 4.5vw, 42px)', lineHeight: 1.2, marginBottom: 14 }}>
            {post.title}
          </h1>

          <p style={{ fontSize: 18, color: '#5e5256', marginBottom: 20 }}>{post.excerpt}</p>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 18,
              fontSize: 13.5,
              color: '#5e5256',
              paddingBottom: 20,
              marginBottom: 24,
              borderBottom: '1px solid #e7ddd6',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <User size={15} color="#7a1e3a" /> <strong>{post.author.name}</strong> &bull;{' '}
              {post.author.role}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Calendar size={15} color="#7a1e3a" /> {post.date}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Clock size={15} color="#7a1e3a" /> {post.readTime}
            </span>
          </div>

          <img
            src={post.image}
            alt={post.title}
            style={{
              width: '100%',
              maxHeight: 420,
              objectFit: 'cover',
              borderRadius: 14,
              marginBottom: 28,
              boxShadow: '0 16px 40px rgba(33, 20, 25, 0.1)',
            }}
          />

          {/* Key Takeaways */}
          <div
            style={{
              background: '#f7f0ec',
              border: '1px solid #e2cfc5',
              borderLeft: '4px solid #c59b5f',
              borderRadius: 10,
              padding: '20px 24px',
              marginBottom: 28,
            }}
          >
            <h2 style={{ margin: '0 0 10px', color: '#7a1e3a', fontSize: 20 }}>Key Takeaways</h2>
            <ul style={{ margin: 0, paddingLeft: 20, color: '#333', fontSize: 15, display: 'grid', gap: 8 }}>
              {post.keyTakeaways.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </div>

          {/* Long-form Essay Content */}
          <div style={{ fontSize: bodySize, lineHeight: 1.85, color: '#2b2024' }}>
            {post.content.map((para, idx) => (
              <p key={idx} style={{ marginBottom: 20 }}>
                {para}
              </p>
            ))}

            {post.sections.map((sec) => (
              <section key={sec.heading} style={{ marginTop: 28 }}>
                <h2 className="c-darkpink" style={{ fontSize: 25, marginBottom: 10 }}>
                  {sec.heading}
                </h2>
                <p style={{ marginBottom: 20 }}>{sec.body}</p>
              </section>
            ))}
          </div>

          {/* Interactive Reader Actions */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 12,
              padding: '20px 0',
              marginTop: 24,
              borderTop: '1px solid #e7ddd6',
              borderBottom: '1px solid #e7ddd6',
            }}
          >
            <button
              type="button"
              className="btn-awm btn-awm-primary"
              onClick={handleLike}
            >
              <Heart size={16} /> Helpful ({likeCount})
            </button>
            <button
              type="button"
              className="btn-awm"
              style={{ borderColor: '#e7ddd6', color: '#7a1e3a' }}
              onClick={toggleSave}
            >
              <Bookmark size={16} fill={isSaved ? '#7a1e3a' : 'none'} />
              {isSaved ? 'Saved' : 'Save Essay'}
            </button>
            <button
              type="button"
              className="btn-awm"
              style={{ borderColor: '#e7ddd6', color: '#333' }}
              onClick={handleShare}
            >
              <Share2 size={16} /> Share Link
            </button>
          </div>

          {/* Interactive Reader Poll */}
          <div
            style={{
              background: '#fff',
              border: '1px solid #e7ddd6',
              borderRadius: 12,
              padding: 24,
              marginTop: 28,
            }}
          >
            <h3 className="c-darkpink" style={{ marginBottom: 12 }}>
              Reader Reflection: {post.poll.question}
            </h3>
            <div style={{ display: 'grid', gap: 10 }}>
              {post.poll.options.map((opt, idx) => {
                const isPicked = selectedPollIdx === idx;
                const basePct = idx === 0 ? 48 : idx === 1 ? 32 : 20;
                const displayPct =
                  selectedPollIdx === undefined
                    ? null
                    : isPicked
                      ? Math.min(85, basePct + 8)
                      : Math.max(10, basePct - 4);
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleVote(idx)}
                    style={{
                      textAlign: 'left',
                      padding: '12px 16px',
                      borderRadius: 8,
                      border: isPicked ? '2px solid #7a1e3a' : '1px solid #e7ddd6',
                      background: isPicked ? '#f7f0ec' : '#fcf9f6',
                      cursor: 'pointer',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      fontWeight: isPicked ? 700 : 500,
                      color: '#1f171a',
                    }}
                  >
                    <span>{opt}</span>
                    {displayPct !== null && (
                      <span style={{ color: '#7a1e3a', fontWeight: 700 }}>{displayPct}%</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Reader Discussion */}
          <div
            style={{
              background: '#fff',
              border: '1px solid #e7ddd6',
              borderRadius: 12,
              padding: 24,
              marginTop: 28,
            }}
          >
            <h3 className="c-darkpink" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <MessageSquare size={18} /> Join the Conversation
            </h3>
            <form onSubmit={handleAddComment} style={{ display: 'grid', gap: 12, marginTop: 14 }}>
              <input
                type="text"
                className="awm-input"
                placeholder="Your Name (optional)"
                value={commentAuthor}
                onChange={(e) => setCommentAuthor(e.target.value)}
              />
              <textarea
                rows={3}
                className="awm-textarea"
                placeholder="Share a thoughtful reflection on this essay..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
              />
              <div>
                <button type="submit" className="btn-awm btn-awm-primary">
                  Post Reflection
                </button>
              </div>
            </form>

            {postComments.length > 0 && (
              <div style={{ display: 'grid', gap: 10, marginTop: 18 }}>
                {postComments.map((c) => (
                  <div
                    key={c.id}
                    style={{
                      padding: '12px 14px',
                      borderRadius: 8,
                      background: '#fcf9f6',
                      border: '1px solid #eee',
                    }}
                  >
                    <div style={{ fontSize: 13, fontWeight: 700, color: '#7a1e3a' }}>
                      {c.author} <span style={{ color: '#888', fontWeight: 400 }}>&bull; {c.createdAt}</span>
                    </div>
                    <p style={{ margin: '4px 0 0', fontSize: 14, color: '#333' }}>{c.text}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Previous / Next Navigation */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: 14,
              marginTop: 32,
              flexWrap: 'wrap',
            }}
          >
            {prevPost ? (
              <Link
                to={`/blog/${prevPost.id}`}
                className="btn-awm"
                style={{ borderColor: '#e7ddd6', color: '#1f171a' }}
              >
                <ArrowLeft size={16} />{' '}
                {prevPost.title.length > 34 ? `${prevPost.title.slice(0, 34)}...` : prevPost.title}
              </Link>
            ) : (
              <span />
            )}
            {nextPost && (
              <Link to={`/blog/${nextPost.id}`} className="btn-awm btn-awm-primary">
                {nextPost.title.length > 34 ? `${nextPost.title.slice(0, 34)}...` : nextPost.title}{' '}
                <ArrowRight size={16} />
              </Link>
            )}
          </div>

          {/* Related Essays */}
          {relatedPosts.length > 0 && (
            <div style={{ marginTop: 36 }}>
              <h3 className="c-darkpink" style={{ marginBottom: 14 }}>
                More in {post.category}
              </h3>
              <div className="grid-2" style={{ gap: 16 }}>
                {relatedPosts.map((rel) => (
                  <Link
                    key={rel.id}
                    to={`/blog/${rel.id}`}
                    style={{
                      border: '1px solid #e7ddd6',
                      borderRadius: 10,
                      padding: 16,
                      background: '#fff',
                      display: 'block',
                    }}
                  >
                    <div style={{ fontSize: 11, fontWeight: 700, color: '#7a1e3a' }}>
                      {rel.category} &bull; {rel.readTime}
                    </div>
                    <div style={{ fontWeight: 700, fontSize: 16, marginTop: 4 }}>{rel.title}</div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </>
  );
};
