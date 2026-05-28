import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { allPosts, allCategories, formatPostDate } from '../lib/news.js';
import { useScrollReveal } from '../lib/scroll/useScrollReveal.js';
import { useScrubHero } from '../lib/scroll/useScrubHero.js';
import { useSplitWords } from '../lib/scroll/useSplitWords.js';
import { useScramble } from '../lib/scroll/useScramble.js';
import { mergeRefs } from '../lib/scroll/mergeRefs.js';

function PostCard({ post }) {
  const ref = useScrollReveal({ variant: 'fadeUp', distance: 40 });
  return (
    <article className="post-card reveal" ref={ref}>
      <div className="post-card-meta">
        <span className="post-card-category">{post.category}</span>
        <span className="post-card-date">{formatPostDate(post.date)}</span>
      </div>

      <Link to={`/news-list/${post.slug}`} className="post-card-headline">
        <h2 className="post-card-title">{post.title}</h2>
      </Link>

      <div className="post-card-body">
        {post.image && (
          <Link to={`/news-list/${post.slug}`} className="post-card-thumb">
            <img src={post.image} alt={post.title} />
          </Link>
        )}
        <div className="post-card-copy">
          <p className="post-card-excerpt">{post.excerpt}</p>
          <Link to={`/news-list/${post.slug}`} className="post-card-more">
            Read More <span className="arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function News() {
  const [category, setCategory] = useState('');
  const [query, setQuery] = useState('');

  const splitRef = useSplitWords();
  const { heroRef, bgRef, contentRef, headlineRef } = useScrubHero({ variant: 'clipExit' });
  const attachHeadline = mergeRefs(splitRef, headlineRef);
  const heroMediaRef = useScrollReveal({ variant: 'clipReveal', delay: 0.15 });
  const heroEyebrowRef = useScramble({ duration: 0.8, delay: 0.2 });

  const posts = useMemo(() => {
    let list = allPosts;
    if (category) list = list.filter((p) => p.category === category);
    if (query) {
      const q = query.toLowerCase().trim();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q)
      );
    }
    return list;
  }, [category, query]);

  const recentPosts = useMemo(() => allPosts.slice(0, 5), []);
  const heroPost = allPosts[0];

  return (
    <main className="blog-list-page">
      <section
        className="news-hero news-hero--photo"
        ref={heroRef}
      >
        <div
          className="news-hero__bg"
          style={{ backgroundImage: "url('/images/hero/blog_list.jpg')" }}
          aria-hidden="true"
          ref={bgRef}
        />
        <div className="news-hero__overlay" aria-hidden="true" />
        <div className="news-hero__content" ref={contentRef}>
          <div className="container">
            <div className="news-hero-grid">
              <div className="news-hero-text">
                <span className="news-hero-eyebrow" ref={heroEyebrowRef}>
                  // Updates / Insights / {new Date().getFullYear()}
                </span>
                <h1 ref={attachHeadline}>News &amp; Insights</h1>
                <p>
                  Updates and stories from our community solar, financing, and
                  commercial &amp; industrial solar projects.
                </p>
              </div>
              {heroPost?.image && (
                <Link
                  to={`/news-list/${heroPost.slug}`}
                  className="news-hero-media"
                  aria-label={heroPost.title}
                  ref={heroMediaRef}
                >
                  <img src={heroPost.image} alt={heroPost.title} />
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="blog-news-list-content page-section page-section--no-border">
        <div className="container">
          <div className="news-layout">
            <aside className="news-sidebar">
              <div className="sidebar-widget">
                <h4>Search</h4>
                <div className="search-input">
                  <input
                    type="search"
                    value={query}
                    placeholder="// search archive"
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </div>
              </div>

              <div className="sidebar-widget">
                <h4>Categories</h4>
                <ul className="cat-list">
                  <li>
                    <button
                      type="button"
                      className={category === '' ? 'is-active' : ''}
                      onClick={() => setCategory('')}
                    >
                      <span className="cat-sign">{category === '' ? '−' : '+'}</span>
                      All Topics
                    </button>
                  </li>
                  {allCategories.map((c) => (
                    <li key={c}>
                      <button
                        type="button"
                        className={category === c ? 'is-active' : ''}
                        onClick={() => setCategory(c)}
                      >
                        <span className="cat-sign">{category === c ? '−' : '+'}</span>
                        {c}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="sidebar-widget">
                <h4>Recent</h4>
                <ul className="recent-list">
                  {recentPosts.map((p) => (
                    <li key={p.slug}>
                      <Link to={`/news-list/${p.slug}`}>
                        <span className="recent-title">{p.title}</span>
                        <span className="recent-date">
                          {formatPostDate(p.date)}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            <div className="news-main">
              {posts.length === 0 && (
                <p className="empty-state">
                  // No posts match your filter. Clear the search or pick a
                  different category.
                </p>
              )}

              {posts.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
