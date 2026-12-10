import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, Search, Sparkles } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogs';
import { useApp } from '../context/AppContext';

const SAVED_BLOGS_KEY = 'kv_saved_blogs';

export const BlogPage: React.FC = () => {
  const { showToast } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(SAVED_BLOGS_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const categories = ['All', 'Saved', ...Array.from(new Set(BLOG_POSTS.map((p) => p.category)))];

  const toggleSave = (id: string, title: string) => {
    const exists = savedIds.includes(id);
    const next = exists ? savedIds.filter((item) => item !== id) : [...savedIds, id];
    setSavedIds(next);
    try {
      localStorage.setItem(SAVED_BLOGS_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
    showToast(exists ? `Removed "${title}" from saved.` : `Saved "${title}" to read later.`, 'info');
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredPosts = BLOG_POSTS.filter((p) => {
    if (selectedCategory === 'Saved' && !savedIds.includes(p.id)) return false;
    if (
      selectedCategory !== 'All' &&
      selectedCategory !== 'Saved' &&
      p.category !== selectedCategory
    ) {
      return false;
    }
    if (
      normalizedQuery &&
      !p.title.toLowerCase().includes(normalizedQuery) &&
      !p.excerpt.toLowerCase().includes(normalizedQuery) &&
      !p.category.toLowerCase().includes(normalizedQuery)
    ) {
      return false;
    }
    return true;
  });

  const featuredPost =
    selectedCategory === 'All' && !normalizedQuery
      ? BLOG_POSTS.find((p) => p.featured) ?? BLOG_POSTS[0]
      : null;

  const gridPosts = featuredPost
    ? filteredPosts.filter((p) => p.id !== featuredPost.id)
    : filteredPosts;

  return (
    <>
      <section className="awm-page-hero awm-page-hero--about" style={{ minHeight: 250 }}>
        <div className="container">
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              background: 'rgba(197, 155, 95, 0.2)',
              border: '1px solid rgba(197, 155, 95, 0.55)',
              color: '#e7d5b8',
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              padding: '4px 12px',
              borderRadius: 999,
              marginBottom: 12,
            }}
          >
            <Sparkles size={12} /> Editorial Perspectives
          </span>
          <h1>KindredVow Journal</h1>
          <p>
            Long-form essays on mature matchmaking, emotional readiness, financial transparency,
            and building lasting companionship.
          </p>
        </div>
      </section>

      <section className="pd-50">
        <div className="container">
          {/* Search & Category Filter Bar (No counts displayed) */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
              alignItems: 'center',
              marginBottom: 36,
            }}
          >
            <div style={{ position: 'relative', width: '100%', maxWidth: 480 }}>
              <Search
                size={17}
                color="#7a1e3a"
                style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }}
              />
              <input
                type="search"
                className="awm-input"
                aria-label="Search journal articles"
                placeholder="Search essays on trust, dating, finances..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ paddingLeft: 40, borderRadius: 999 }}
              />
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 8,
                justifyContent: 'center',
              }}
            >
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className="btn-awm"
                    style={{
                      padding: '7px 16px',
                      fontSize: 13,
                      background: active ? '#7a1e3a' : '#fff',
                      color: active ? '#fff' : '#333',
                      borderColor: active ? '#7a1e3a' : '#e7ddd6',
                    }}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Featured Spotlight */}
          {featuredPost && (
            <article
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
                border: '1px solid #e7ddd6',
                borderRadius: 16,
                overflow: 'hidden',
                background: '#fff',
                boxShadow: '0 18px 44px rgba(33, 20, 25, 0.08)',
                marginBottom: 40,
              }}
            >
              <img
                src={featuredPost.image}
                alt={featuredPost.title}
                style={{ width: '100%', height: '100%', minHeight: 300, objectFit: 'cover' }}
              />
              <div style={{ padding: 32, display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span
                    style={{
                      background: '#c59b5f',
                      color: '#160c10',
                      fontSize: 11,
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                      padding: '3px 10px',
                      borderRadius: 999,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                    }}
                  >
                    <Sparkles size={12} /> Featured Essay
                  </span>
                  <span style={{ fontSize: 12, color: '#7a1e3a', fontWeight: 700 }}>
                    {featuredPost.category}
                  </span>
                </div>

                <h2 style={{ fontSize: 30, margin: 0 }}>{featuredPost.title}</h2>
                <p style={{ color: '#5e5256', fontSize: 15.5, margin: 0 }}>{featuredPost.excerpt}</p>

                <div
                  style={{
                    background: '#f7f0ec',
                    borderLeft: '3px solid #c59b5f',
                    padding: '10px 14px',
                    borderRadius: 6,
                    fontSize: 13,
                    color: '#444',
                  }}
                >
                  <strong style={{ color: '#7a1e3a' }}>Key Insight: </strong>
                  {featuredPost.keyTakeaways[0]}
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: 12,
                    marginTop: 'auto',
                    paddingTop: 14,
                    borderTop: '1px solid #f0e8e3',
                  }}
                >
                  <div style={{ fontSize: 13, color: '#5e5256' }}>
                    <strong>{featuredPost.author.name}</strong> &bull; {featuredPost.readTime}
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button
                      type="button"
                      className="btn-awm"
                      aria-label={`Bookmark ${featuredPost.title}`}
                      style={{
                        padding: '8px 12px',
                        borderColor: '#e7ddd6',
                        color: savedIds.includes(featuredPost.id) ? '#7a1e3a' : '#5e5256',
                      }}
                      onClick={() => toggleSave(featuredPost.id, featuredPost.title)}
                    >
                      <Bookmark
                        size={16}
                        fill={savedIds.includes(featuredPost.id) ? '#7a1e3a' : 'none'}
                      />
                    </button>
                    <Link to={`/blog/${featuredPost.id}`} className="btn-awm btn-awm-primary">
                      Read Full Essay <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          )}

          {/* Articles Grid */}
          {gridPosts.length === 0 ? (
            <div className="center" style={{ padding: '44px 20px', color: '#5e5256' }}>
              <p>No journal essays match your current filter. Try clearing your search.</p>
            </div>
          ) : (
            <div className="grid-2" style={{ alignItems: 'stretch' }}>
              {gridPosts.map((post) => {
                const isSaved = savedIds.includes(post.id);
                return (
                  <article
                    key={post.id}
                    style={{
                      border: '1px solid #e7ddd6',
                      borderRadius: 14,
                      overflow: 'hidden',
                      display: 'flex',
                      flexDirection: 'column',
                      background: '#fff',
                      boxShadow: '0 8px 24px rgba(33, 20, 25, 0.05)',
                    }}
                  >
                    <Link to={`/blog/${post.id}`} style={{ display: 'block' }}>
                      <img
                        src={post.image}
                        alt={post.title}
                        style={{ width: '100%', height: 235, objectFit: 'cover', display: 'block' }}
                      />
                    </Link>
                    <div style={{ padding: 24, flex: 1, display: 'flex', flexDirection: 'column' }}>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginBottom: 8,
                        }}
                      >
                        <span
                          style={{
                            color: '#7a1e3a',
                            fontSize: 11,
                            fontWeight: 700,
                            textTransform: 'uppercase',
                            letterSpacing: '0.06em',
                          }}
                        >
                          {post.category}
                        </span>
                        <span style={{ fontSize: 12, color: '#777' }}>{post.readTime}</span>
                      </div>
                      <Link to={`/blog/${post.id}`}>
                        <h3 style={{ fontSize: 22, marginBottom: 10, color: '#1f171a' }}>
                          {post.title}
                        </h3>
                      </Link>
                      <p style={{ color: '#5e5256', fontSize: 14.5, flex: 1 }}>{post.excerpt}</p>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          marginTop: 14,
                          paddingTop: 14,
                          borderTop: '1px solid #f0e8e3',
                          fontSize: 13,
                          color: '#5e5256',
                        }}
                      >
                        <span>
                          <strong>{post.author.name}</strong> &bull; {post.date}
                        </span>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <button
                            type="button"
                            className="btn-awm"
                            aria-label={`Bookmark ${post.title}`}
                            style={{
                              padding: '7px 10px',
                              borderColor: '#e7ddd6',
                              color: isSaved ? '#7a1e3a' : '#5e5256',
                            }}
                            onClick={() => toggleSave(post.id, post.title)}
                          >
                            <Bookmark size={15} fill={isSaved ? '#7a1e3a' : 'none'} />
                          </button>
                          <Link
                            to={`/blog/${post.id}`}
                            className="btn-awm btn-awm-primary"
                            style={{ padding: '7px 16px', fontSize: 13 }}
                          >
                            Read Essay
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
};
