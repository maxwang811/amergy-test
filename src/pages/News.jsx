import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner.jsx';
import { allPosts, allCategories, formatPostDate } from '../lib/news.js';

export default function News() {
  const [category, setCategory] = useState('');

  const posts = useMemo(
    () => (category ? allPosts.filter((p) => p.category === category) : allPosts),
    [category]
  );

  return (
    <main className="blog-list-page">
      <PageBanner image="/images/hero/blog_list.jpg" title="News" />

      <section className="blog-news-list-content">
        <div className="container">
          <div className="row">
            <aside className="col-md-3">
              <div className="cat-part">
                <div className={`cat-item ${category === '' ? 'item-active' : ''}`}>
                  <a role="button" onClick={() => setCategory('')}>
                    All
                  </a>
                </div>
                {allCategories.map((c) => (
                  <div
                    key={c}
                    className={`cat-item ${category === c ? 'item-active' : ''}`}
                  >
                    <a role="button" onClick={() => setCategory(c)}>
                      {c}
                    </a>
                  </div>
                ))}
              </div>
            </aside>

            <div className="col-md-9">
              {posts.length === 0 && (
                <p className="empty-state">
                  No posts yet. Drop a Markdown file into{' '}
                  <code>src/content/news/</code> to publish.
                </p>
              )}

              {posts.map((p) => (
                <article className="post" key={p.slug}>
                  <h2 className="post-title">
                    <Link to={`/news-list/${p.slug}`}>{p.title}</Link>
                  </h2>
                  <div className="post-cat-time">
                    {p.category}, {formatPostDate(p.date)}
                  </div>
                  {p.image && (
                    <img className="post-thumb" src={p.image} alt={p.title} />
                  )}
                  <p className="post-des">{p.excerpt}</p>
                  <div className="read-more-part">
                    <Link to={`/news-list/${p.slug}`}>Continue Reading</Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
