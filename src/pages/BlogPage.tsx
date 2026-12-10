import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { X, Clock, Calendar } from 'lucide-react';
import { BLOG_POSTS, BlogPost } from '../data/content';

export const BlogPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  const categories = ['All', ...Array.from(new Set(BLOG_POSTS.map((p) => p.category)))];

  useEffect(() => {
    const articleId = searchParams.get('article');
    if (articleId) {
      const found = BLOG_POSTS.find((p) => p.id === articleId);
      if (found) setActivePost(found);
    }
  }, [searchParams]);

  const filteredPosts =
    selectedCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === selectedCategory);

  const closeArticle = () => {
    setActivePost(null);
    if (searchParams.has('article')) {
      setSearchParams({});
    }
  };

  return (
    <>
      <section className="awm-page-hero awm-page-hero--about" style={{ minHeight: 240 }}>
        <div className="container">
          <h1>KindredVow Journal</h1>
          <p>
            Thoughtful perspectives on mature matchmaking, trust, and building lasting
            companionship.
          </p>
        </div>
      </section>

      <section className="pd-50">
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 10,
              justifyContent: 'center',
              marginBottom: 34,
            }}
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className="btn-awm"
                style={{
                  padding: '8px 18px',
                  fontSize: 13,
                  background: selectedCategory === cat ? '#c59b5f' : '#fff',
                  color: selectedCategory === cat ? '#fff' : '#333',
                  borderColor: selectedCategory === cat ? '#c59b5f' : '#ddd',
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid-2" style={{ alignItems: 'stretch' }}>
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                style={{
                  border: '1px solid #e5e5e5',
                  borderRadius: 8,
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  background: '#fff',
                  boxShadow: '0 6px 20px rgba(0,0,0,0.05)',
                }}
              >
                <img
                  src={post.image}
                  alt={post.title}
                  style={{ width: '100%', height: 220, objectFit: 'cover' }}
                />
                <div style={{ padding: 24, flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <span
                    style={{
                      color: '#7a1e3a',
                      fontSize: 12,
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      marginBottom: 6,
                    }}
                  >
                    {post.category}
                  </span>
                  <h3 style={{ fontSize: 21, marginBottom: 10 }}>{post.title}</h3>
                  <p style={{ color: '#666', fontSize: 15, flex: 1 }}>{post.excerpt}</p>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginTop: 14,
                      paddingTop: 14,
                      borderTop: '1px solid #f0f0f0',
                      fontSize: 13,
                      color: '#777',
                    }}
                  >
                    <span>
                      {post.date} &bull; {post.readTime}
                    </span>
                    <button
                      type="button"
                      className="btn-awm btn-awm-primary"
                      style={{ padding: '7px 16px', fontSize: 13 }}
                      onClick={() => setActivePost(post)}
                    >
                      Read Article
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {activePost && (
        <div className="awm-modal-backdrop" onClick={closeArticle} role="dialog" aria-modal="true">
          <div
            className="awm-modal"
            style={{ maxWidth: 680, padding: 32 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="awm-modal-close"
              onClick={closeArticle}
              aria-label="Close article"
            >
              <X size={18} />
            </button>
            <span
              style={{
                color: '#7a1e3a',
                fontSize: 12,
                fontWeight: 700,
                textTransform: 'uppercase',
              }}
            >
              {activePost.category}
            </span>
            <h2 style={{ marginTop: 6, marginBottom: 10 }}>{activePost.title}</h2>
            <div
              style={{
                display: 'flex',
                gap: 16,
                fontSize: 13,
                color: '#777',
                marginBottom: 18,
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <Calendar size={14} /> {activePost.date}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <Clock size={14} /> {activePost.readTime}
              </span>
            </div>
            <img
              src={activePost.image}
              alt={activePost.title}
              style={{ width: '100%', height: 240, objectFit: 'cover', borderRadius: 6, marginBottom: 18 }}
            />
            {activePost.content.map((para, idx) => (
              <p key={idx} style={{ fontSize: 16, lineHeight: 1.75, color: '#444' }}>
                {para}
              </p>
            ))}
          </div>
        </div>
      )}
    </>
  );
};
