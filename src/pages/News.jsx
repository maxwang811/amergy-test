import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner.jsx';
import { allPosts, allCategories, formatPostDate } from '../lib/news.js';
import { useReveal } from '../lib/useReveal.js';

function PostCard({ post, delay = 0 }) {
  const ref = useReveal();
  const delayClass = delay ? ` reveal-delay-${Math.min(delay, 3)}` : '';
  return (
    <article className={`post-card reveal${delayClass}`} ref={ref}>
      {post.image && (
        <Link to={`/news-list/${post.slug}`} className="post-card-thumb">
          <img src={post.image} alt={post.title} />
        </Link>
      )}
      <div className="post-card-body">
        <div className="post-card-meta">
          <span className="post-card-category">{post.category}</span>
          <span className="post-card-date">{formatPostDate(post.date)}</span>
        </div>
        <h2 className="post-card-title">
          <Link to={`/news-list/${post.slug}`}>{post.title}</Link>
        </h2>
        <p className="post-card-excerpt">{post.excerpt}</p>
        <Link to={`/news-list/${post.slug}`} className="post-card-more">
          Continue reading <span className="arrow" aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}

export default function News() {
  const [category, setCategory] = useState('');
  const [query, setQuery] = useState('');
  const [newsletter, setNewsletter] = useState({ email: '', state: 'idle' });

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

  function onNewsletterSubmit(e) {
    e.preventDefault();
    if (!newsletter.email.trim()) return;
    setNewsletter({ email: '', state: 'subscribed' });
  }

  return (
    <main className="blog-list-page">
      <PageBanner
        image="/images/hero/blog_list.jpg"
        title="News & insights."
        eyebrow="From the field"
      >
        <p>
          Updates and stories from our community solar, financing, and
          commercial &amp; industrial solar projects.
        </p>
      </PageBanner>

      <section className="blog-news-list-content">
        <div className="container">
          <div className="news-layout">
            <div className="news-main">
              {posts.length === 0 && (
                <p className="empty-state">
                  No posts match your filter. Try clearing the search or
                  selecting a different category.
                </p>
              )}

              {posts.map((p, i) => (
                <PostCard key={p.slug} post={p} delay={i % 3} />
              ))}
            </div>

            <aside className="news-sidebar">
              <div className="sidebar-widget">
                <h4>Search</h4>
                <div className="search-input">
                  <input
                    type="search"
                    value={query}
                    placeholder="Search articles..."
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
                      All
                    </button>
                  </li>
                  {allCategories.map((c) => (
                    <li key={c}>
                      <button
                        type="button"
                        className={category === c ? 'is-active' : ''}
                        onClick={() => setCategory(c)}
                      >
                        {c}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="sidebar-widget">
                <h4>Recent posts</h4>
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

              <div className="sidebar-widget sidebar-newsletter">
                <h4>Stay updated</h4>
                <p>
                  Get the latest insights on commercial solar, financing, and
                  policy delivered to your inbox.
                </p>
                <form onSubmit={onNewsletterSubmit} className="newsletter-form">
                  <input
                    type="email"
                    placeholder="Your email address"
                    value={newsletter.email}
                    onChange={(e) =>
                      setNewsletter({ email: e.target.value, state: 'idle' })
                    }
                  />
                  <button type="submit" className="btn btn-primary btn-sm">
                    Subscribe
                  </button>
                </form>
                {newsletter.state === 'subscribed' && (
                  <div className="newsletter-success">
                    Thanks for subscribing.
                  </div>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
